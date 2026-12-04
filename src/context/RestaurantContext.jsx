import { createContext, useContext, useEffect, useState } from "react";
import initialMenus from "../data/menus";
import initialOrders from "../data/orders";
import initialCustomers from "../data/customers";
import initialNotes from "../data/notes";

const RestaurantContext = createContext(null);

const STORAGE_KEYS = {
  menus: "sedap_menus_v1",
  orders: "sedap_orders_v1",
  customers: "sedap_customers_v1",
  notes: "sedap_notes_v1"
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function formatNow() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const hh = String(now.getHours()).padStart(2, "0");
  const min = String(now.getMinutes()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

export function RestaurantProvider({ children }) {
  const [menus, setMenus] = useState(() => loadFromStorage(STORAGE_KEYS.menus, initialMenus));
  const [orders, setOrders] = useState(() => loadFromStorage(STORAGE_KEYS.orders, initialOrders));
  const [customers, setCustomers] = useState(() => loadFromStorage(STORAGE_KEYS.customers, initialCustomers));
  const [notes, setNotes] = useState(() => loadFromStorage(STORAGE_KEYS.notes, initialNotes));
  const [globalSearch, setGlobalSearch] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.menus, JSON.stringify(menus));
  }, [menus]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customers, JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
  }, [notes]);

  // --- MENU ACTIONS ---
  const addMenu = (menuData) => {
    const nextNum = menus.length + 1;
    const newMenu = {
      id: `MNU-${String(Date.now()).slice(-4)}${nextNum}`,
      title: menuData.title.trim(),
      category: menuData.category || "Makanan Utama",
      price: Number(menuData.price) || 0,
      stock: Number(menuData.stock) || 0,
      isAvailable: Number(menuData.stock) > 0 && menuData.isAvailable !== false,
      prepTime: menuData.prepTime || "10 mnt",
      rating: Number(menuData.rating) || 4.8,
      station: menuData.station || "Dapur Utama",
      description: menuData.description || "Menu spesial olahan segar khas Restoran Sedap.",
      image:
        menuData.image?.trim() ||
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
    };
    setMenus((prev) => [newMenu, ...prev]);
    return newMenu;
  };

  const updateMenu = (id, updates) => {
    setMenus((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const updatedStock = updates.stock !== undefined ? Number(updates.stock) : item.stock;
        return {
          ...item,
          ...updates,
          price: updates.price !== undefined ? Number(updates.price) : item.price,
          stock: updatedStock,
          isAvailable: updates.isAvailable !== undefined ? updates.isAvailable : updatedStock > 0
        };
      })
    );
  };

  const deleteMenu = (id) => {
    setMenus((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleMenuAvailability = (id) => {
    setMenus((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isAvailable: !item.isAvailable } : item))
    );
  };

  // --- ORDER / POS ACTIONS ---
  const addOrder = (orderData) => {
    const totalPrice = orderData.items.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.qty),
      0
    );
    const maxOrderNum = orders.reduce((max, o) => {
      const num = parseInt(o.id.replace("ORD-", ""), 10);
      return Number.isNaN(num) ? max : Math.max(max, num);
    }, 1000);

    const newOrder = {
      id: `ORD-${maxOrderNum + 1}`,
      customerName: orderData.customerName.trim() || "Pelanggan Umum",
      orderType: orderData.orderType || "Dine-In",
      tableNumber: orderData.orderType === "Dine-In" ? orderData.tableNumber || "Meja 01" : "-",
      paymentMethod: orderData.paymentMethod || "QRIS",
      status: orderData.status || "Pending",
      orderDate: formatNow(),
      items: orderData.items,
      totalPrice
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Kurangi stok menu secara otomatis jika tidak dibatalkan
    if (newOrder.status !== "Cancelled") {
      setMenus((prev) =>
        prev.map((menu) => {
          const ordered = newOrder.items.find((i) => i.menuId === menu.id);
          if (!ordered) return menu;
          const nextStock = Math.max(0, menu.stock - Number(ordered.qty));
          return {
            ...menu,
            stock: nextStock,
            isAvailable: nextStock > 0 ? menu.isAvailable : false
          };
        })
      );
    }

    // Update riwayat belanja pelanggan jika namanya terdaftar
    setCustomers((prev) =>
      prev.map((cust) => {
        if (cust.name.toLowerCase() !== newOrder.customerName.toLowerCase()) return cust;
        const nextSpent = cust.totalSpent + totalPrice;
        const nextOrders = cust.totalOrders + 1;
        const nextLoyalty =
          nextSpent >= 1200000 ? "Gold" : nextSpent >= 500000 ? "Silver" : cust.loyalty;
        return {
          ...cust,
          totalOrders: nextOrders,
          totalSpent: nextSpent,
          loyalty: nextLoyalty
        };
      })
    );

    return newOrder;
  };

  const updateOrderStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const deleteOrder = (id) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  // --- CUSTOMER ACTIONS ---
  const addCustomer = (customerData) => {
    const maxCustNum = customers.reduce((max, c) => {
      const num = parseInt(c.id.replace("CUST-", ""), 10);
      return Number.isNaN(num) ? max : Math.max(max, num);
    }, 1000);

    const newCustomer = {
      id: `CUST-${maxCustNum + 1}`,
      name: customerData.name.trim(),
      email: customerData.email.trim(),
      phone: customerData.phone.trim(),
      loyalty: customerData.loyalty || "Bronze",
      totalOrders: Number(customerData.totalOrders) || 0,
      totalSpent: Number(customerData.totalSpent) || 0,
      joinDate: new Date().toISOString().slice(0, 10)
    };
    setCustomers((prev) => [newCustomer, ...prev]);
    return newCustomer;
  };

  const updateCustomer = (id, updates) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const deleteCustomer = (id) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
  };

  // --- OPERATIONAL NOTES ACTIONS ---
  const addNote = (noteData) => {
    const newNote = {
      id: `NTE-${String(Date.now()).slice(-4)}`,
      title: noteData.title.trim(),
      content: noteData.content.trim(),
      category: noteData.category || "Operasional",
      priority: noteData.priority || "Normal",
      createdAt: formatNow()
    };
    setNotes((prev) => [newNote, ...prev]);
    return newNote;
  };

  const updateNote = (id, updates) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...updates } : n)));
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const resetDemoData = () => {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    setMenus(initialMenus);
    setOrders(initialOrders);
    setCustomers(initialCustomers);
    setNotes(initialNotes);
    setGlobalSearch("");
  };

  return (
    <RestaurantContext.Provider
      value={{
        menus,
        orders,
        customers,
        notes,
        globalSearch,
        setGlobalSearch,
        addMenu,
        updateMenu,
        deleteMenu,
        toggleMenuAvailability,
        addOrder,
        updateOrderStatus,
        deleteOrder,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        addNote,
        updateNote,
        deleteNote,
        resetDemoData
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useRestaurant() {
  const ctx = useContext(RestaurantContext);
  if (!ctx) {
    throw new Error("useRestaurant harus digunakan di dalam RestaurantProvider");
  }
  return ctx;
}
