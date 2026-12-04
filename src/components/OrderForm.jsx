import { useState } from "react";
import { FaPlus, FaMinus, FaTrash, FaShoppingBag } from "react-icons/fa";
import { useRestaurant } from "../context/RestaurantContext";

export default function OrderForm({ onClose }) {
  const { menus, customers, addOrder } = useRestaurant();

  const [customerName, setCustomerName] = useState("");
  const [orderType, setOrderType] = useState("Dine-In");
  const [tableNumber, setTableNumber] = useState("Meja 01");
  const [paymentMethod, setPaymentMethod] = useState("QRIS");
  const [menuSearch, setMenuSearch] = useState("");
  const [cart, setCart] = useState([]);

  const availableMenus = menus.filter((m) => {
    const ok = m.isAvailable && m.stock > 0;
    const q = menuSearch.trim().toLowerCase();
    return ok && (!q || m.title.toLowerCase().includes(q) || m.category.toLowerCase().includes(q));
  });

  const addToCart = (menu) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.menuId === menu.id);
      if (existing) {
        if (existing.qty >= menu.stock) return prev;
        return prev.map((i) =>
          i.menuId === menu.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        { menuId: menu.id, title: menu.title, price: menu.price, qty: 1, maxStock: menu.stock }
      ];
    });
  };

  const updateQty = (menuId, delta) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.menuId !== menuId) return i;
          const nextQty = Math.min(i.maxStock, i.qty + delta);
          return { ...i, qty: nextQty };
        })
        .filter((i) => i.qty > 0)
    );
  };

  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    addOrder({
      customerName: customerName.trim() || "Pelanggan Umum",
      orderType,
      tableNumber: orderType === "Dine-In" ? tableNumber : "-",
      paymentMethod,
      status: "Pending",
      items: cart.map(({ menuId, title, price, qty }) => ({
        menuId,
        title,
        price,
        qty
      }))
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-hijau-tua/45 p-4 backdrop-blur-xs">
      <div className="flex flex-col lg:flex-row w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl border border-hijau-muda/40">
        {/* Left: Menu Picker */}
        <div className="flex-1 flex flex-col p-5 border-b lg:border-b-0 lg:border-r border-hijau-muda/40 overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-lg font-bold text-hijau-tua">
                Kasir POS — Pilih Menu
              </h2>
              <p className="text-xs text-hijau-tua/60">
                Klik hidangan untuk menambahkan ke daftar pesanan
              </p>
            </div>
          </div>

          <input
            type="text"
            value={menuSearch}
            onChange={(e) => setMenuSearch(e.target.value)}
            placeholder="Cari menu makanan atau minuman..."
            className="mb-3 w-full rounded-xl border border-hijau-muda/60 bg-krem px-3.5 py-2 text-sm outline-none focus:border-hijau focus:bg-white"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 overflow-y-auto pr-1 flex-1">
            {availableMenus.map((m) => {
              const inCart = cart.find((c) => c.menuId === m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => addToCart(m)}
                  className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                    inCart
                      ? "border-hijau bg-hijau-muda/12"
                      : "border-hijau-muda/40 hover:border-hijau-muda hover:bg-krem"
                  }`}
                >
                  <img
                    src={m.image}
                    alt={m.title}
                    className="h-12 w-12 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-hijau-tua">
                      {m.title}
                    </p>
                    <p className="text-xs font-semibold text-hijau mt-0.5">
                      Rp {m.price.toLocaleString("id-ID")}
                    </p>
                    <p className="text-[10px] text-hijau-tua/45">Stok: {m.stock}</p>
                  </div>
                  {inCart && (
                    <span className="rounded-full bg-hijau px-2 py-0.5 text-xs font-bold text-white">
                      {inCart.qty}x
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Order Cart & Customer Details */}
        <form
          onSubmit={handleSubmit}
          className="w-full lg:w-96 flex flex-col justify-between bg-krem/70 p-5 overflow-y-auto"
        >
          <div className="space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-hijau-tua flex items-center gap-2">
                <FaShoppingBag className="text-hijau" /> Detail Transaksi
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-hijau-tua/45 hover:bg-hijau-muda/45 hover:text-hijau-tua/80 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                Nama Pelanggan
              </label>
              <input
                list="customer-suggestions"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ketik atau pilih member..."
                className="w-full rounded-xl border border-hijau-muda/60 bg-white px-3 py-2 text-sm outline-none focus:border-hijau"
              />
              <datalist id="customer-suggestions">
                {customers.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.loyalty} Member
                  </option>
                ))}
              </datalist>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                  Tipe Layanan
                </label>
                <select
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value)}
                  className="w-full rounded-xl border border-hijau-muda/60 bg-white px-3 py-2 text-sm outline-none focus:border-hijau"
                >
                  <option value="Dine-In">Dine-In</option>
                  <option value="Takeaway">Takeaway</option>
                  <option value="Delivery">Delivery</option>
                </select>
              </div>

              {orderType === "Dine-In" ? (
                <div>
                  <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                    Nomor Meja
                  </label>
                  <select
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="w-full rounded-xl border border-hijau-muda/60 bg-white px-3 py-2 text-sm outline-none focus:border-hijau"
                  >
                    {Array.from({ length: 12 }, (_, i) => {
                      const label = `Meja ${String(i + 1).padStart(2, "0")}`;
                      return (
                        <option key={label} value={label}>
                          {label}
                        </option>
                      );
                    })}
                  </select>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                    Pembayaran
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full rounded-xl border border-hijau-muda/60 bg-white px-3 py-2 text-sm outline-none focus:border-hijau"
                  >
                    <option value="QRIS">QRIS</option>
                    <option value="Tunai">Tunai</option>
                    <option value="Debit">Kartu Debit</option>
                    <option value="Transfer / E-Wallet">E-Wallet</option>
                  </select>
                </div>
              )}
            </div>

            {orderType === "Dine-In" && (
              <div>
                <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                  Metode Pembayaran
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full rounded-xl border border-hijau-muda/60 bg-white px-3 py-2 text-sm outline-none focus:border-hijau"
                >
                  <option value="QRIS">QRIS</option>
                  <option value="Tunai">Tunai</option>
                  <option value="Debit">Kartu Debit</option>
                  <option value="Transfer / E-Wallet">E-Wallet</option>
                </select>
              </div>
            )}

            {/* Cart Items */}
            <div className="pt-2">
              <p className="text-xs font-bold uppercase text-hijau-tua/45 mb-2">
                Rincian Pesanan ({cart.length} item)
              </p>
              {cart.length === 0 ? (
                <div className="rounded-xl border border-dashed border-hijau-muda/60 bg-white p-4 text-center text-xs text-hijau-tua/45">
                  Belum ada menu dipilih. Klik menu di sebelah kiri.
                </div>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div
                      key={item.menuId}
                      className="flex items-center justify-between rounded-xl bg-white p-2.5 border border-hijau-muda/40 text-xs"
                    >
                      <div className="min-w-0 flex-1 pr-2">
                        <p className="truncate font-semibold text-hijau-tua">
                          {item.title}
                        </p>
                        <p className="text-hijau-tua/45">
                          Rp {(item.price * item.qty).toLocaleString("id-ID")}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateQty(item.menuId, -1)}
                          className="rounded-md bg-hijau-muda/25 p-1 text-hijau-tua/70 hover:bg-hijau-muda/45 cursor-pointer"
                        >
                          <FaMinus className="text-[10px]" />
                        </button>
                        <span className="w-5 text-center font-bold">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.menuId, 1)}
                          className="rounded-md bg-hijau-muda/40 p-1 text-hijau hover:bg-hijau-muda/60 cursor-pointer"
                        >
                          <FaPlus className="text-[10px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateQty(item.menuId, -item.qty)}
                          className="ml-1 text-hijau-tua/50 hover:text-hijau-tua cursor-pointer"
                        >
                          <FaTrash className="text-[11px]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-hijau-muda/60 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-hijau-tua/70">
                Total Tagihan
              </span>
              <span className="text-xl font-extrabold text-hijau">
                Rp {totalPrice.toLocaleString("id-ID")}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-xl border border-hijau-muda/60 bg-white py-2.5 text-sm font-medium text-hijau-tua/70 hover:bg-hijau-muda/25 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={cart.length === 0}
                className="flex-2 rounded-xl bg-hijau py-2.5 px-4 text-sm font-bold text-white shadow-xs hover:bg-hijau-tua disabled:opacity-40 transition cursor-pointer"
              >
                Proses Pesanan
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
