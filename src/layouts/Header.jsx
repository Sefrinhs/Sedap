import { useState, useRef, useEffect } from "react";
import { FaBell, FaSearch, FaPlus } from "react-icons/fa";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { SlSettings } from "react-icons/sl";
import { useNavigate } from "react-router-dom";
import { useRestaurant } from "../context/RestaurantContext";

export default function Header({ onOpenSidebar }) {
  const navigate = useNavigate();
  const {
    menus,
    orders,
    customers,
    notes,
    globalSearch,
    setGlobalSearch,
    resetDemoData
  } = useRestaurant();

  const [showNotif, setShowNotif] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const searchRef = useRef(null);
  const notifRef = useRef(null);
  const settingsRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearchDropdown(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotif(false);
      }
      if (settingsRef.current && !settingsRef.current.contains(e.target)) {
        setShowSettings(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Build real operational notifications
  const notifications = [
    ...orders
      .filter((o) => o.status === "Pending" || o.status === "Cooking")
      .map((o) => ({
        id: `notif-${o.id}`,
        title: `${o.id} • ${o.customerName}`,
        desc: `Status: ${o.status === "Cooking" ? "Sedang Dimasak" : "Menunggu Konfirmasi"} (${o.tableNumber !== "-" ? o.tableNumber : o.orderType})`,
        badge: "Pesanan",
        color: "bg-hijau-muda/50 text-hijau-tua",
        to: "/orders"
      })),
    ...menus
      .filter((m) => !m.isAvailable || m.stock <= 0)
      .map((m) => ({
        id: `notif-${m.id}`,
        title: `Stok Habis: ${m.title}`,
        desc: `${m.station} perlu restock porsi segera.`,
        badge: "Stok",
        color: "bg-hijau-tua/10 text-hijau-tua",
        to: `/products/${m.id}`
      })),
    ...notes
      .filter((n) => n.priority === "Penting")
      .map((n) => ({
        id: `notif-${n.id}`,
        title: n.title,
        desc: `Catatan ${n.category}`,
        badge: "Penting",
        color: "bg-hijau-muda/40 text-hijau-tua",
        to: "/notes"
      }))
  ];

  // Quick search results across entities
  const q = globalSearch.trim().toLowerCase();
  const matchedMenus = q
    ? menus.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q)
      ).slice(0, 3)
    : [];
  const matchedOrders = q
    ? orders.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q)
      ).slice(0, 3)
    : [];
  const matchedCustomers = q
    ? customers.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.phone.toLowerCase().includes(q)
      ).slice(0, 3)
    : [];

  const hasResults =
    matchedMenus.length > 0 ||
    matchedOrders.length > 0 ||
    matchedCustomers.length > 0;

  const handleResetDemo = () => {
    if (
      window.confirm(
        "Kembalikan semua data Menu, Pesanan, Pelanggan, dan Catatan ke data awal demo?"
      )
    ) {
      resetDemoData();
      setShowSettings(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-latar/90 backdrop-blur-md px-4 py-3.5 sm:px-6 lg:px-8 border-b border-hijau-muda/42">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Hamburger + Global Search */}
        <div className="flex items-center gap-3 flex-1 max-w-xl" ref={searchRef}>
          <button
            type="button"
            onClick={onOpenSidebar}
            className="rounded-xl bg-white p-2.5 text-hijau-tua/70 shadow-xs border border-hijau-muda/60 hover:text-hijau lg:hidden"
            aria-label="Buka navigasi"
          >
            <HiOutlineMenuAlt2 className="text-xl" />
          </button>

          <div className="relative w-full">
            <input
              type="text"
              value={globalSearch}
              onFocus={() => setShowSearchDropdown(true)}
              onChange={(e) => {
                setGlobalSearch(e.target.value);
                setShowSearchDropdown(true);
              }}
              placeholder="Cari menu, ID pesanan, atau nama pelanggan..."
              className="w-full rounded-xl border border-hijau-muda/60 bg-white py-2.5 pl-4 pr-10 text-sm text-hijau-tua/80 shadow-xs outline-none transition focus:border-hijau focus:ring-2 focus:ring-hijau-muda/50"
            />
            <FaSearch className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-hijau-tua/45 text-sm" />

            {/* Instant Global Search Results */}
            {showSearchDropdown && q.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 rounded-2xl border border-hijau-muda/40 bg-white p-3 shadow-xl z-50">
                {!hasResults ? (
                  <p className="py-4 text-center text-xs text-hijau-tua/45">
                    Tidak ditemukan hasil untuk &ldquo;{globalSearch}&rdquo;
                  </p>
                ) : (
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {matchedMenus.length > 0 && (
                      <div>
                        <p className="px-2 text-[11px] font-bold uppercase text-hijau-tua/45 mb-1">
                          Menu Restoran
                        </p>
                        {matchedMenus.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => {
                              setShowSearchDropdown(false);
                              navigate(`/products/${m.id}`);
                            }}
                            className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-sm hover:bg-hijau-muda/20 transition cursor-pointer"
                          >
                            <span className="font-medium text-hijau-tua">{m.title}</span>
                            <span className="text-xs font-semibold text-hijau">
                              Rp {m.price.toLocaleString("id-ID")}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {matchedOrders.length > 0 && (
                      <div>
                        <p className="px-2 text-[11px] font-bold uppercase text-hijau-tua/45 mb-1">
                          Pesanan
                        </p>
                        {matchedOrders.map((o) => (
                          <button
                            key={o.id}
                            type="button"
                            onClick={() => {
                              setShowSearchDropdown(false);
                              navigate("/orders");
                            }}
                            className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-sm hover:bg-hijau-muda/20 transition cursor-pointer"
                          >
                            <span className="font-medium text-hijau-tua">
                              {o.id} — {o.customerName}
                            </span>
                            <span className="text-xs text-hijau-tua/60">{o.status}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {matchedCustomers.length > 0 && (
                      <div>
                        <p className="px-2 text-[11px] font-bold uppercase text-hijau-tua/45 mb-1">
                          Pelanggan
                        </p>
                        {matchedCustomers.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              setShowSearchDropdown(false);
                              navigate("/customers");
                            }}
                            className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-sm hover:bg-hijau-muda/20 transition cursor-pointer"
                          >
                            <span className="font-medium text-hijau-tua">{c.name}</span>
                            <span className="text-xs font-semibold text-hijau">
                              {c.loyalty}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Quick POS Button, Notifications, Settings, Profile */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => navigate("/orders?action=new")}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-hijau px-3.5 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-hijau-tua transition cursor-pointer"
          >
            <FaPlus className="text-[11px]" />
            Transaksi Baru
          </button>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setShowNotif((prev) => !prev)}
              className="relative rounded-xl bg-white p-2.5 text-hijau-tua/70 shadow-xs border border-hijau-muda/60 hover:text-hijau transition cursor-pointer"
              aria-label="Notifikasi"
            >
              <FaBell className="text-base" />
              {notifications.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-hijau-tua px-1 text-[10px] font-bold text-white">
                  {notifications.length}
                </span>
              )}
            </button>

            {showNotif && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-hijau-muda/40 bg-white p-4 shadow-xl z-50">
                <div className="flex items-center justify-between border-b border-hijau-muda/40 pb-2.5 mb-2.5">
                  <h4 className="text-sm font-bold text-hijau-tua">
                    Info Operasional
                  </h4>
                  <span className="rounded-full bg-hijau-muda/25 px-2 py-0.5 text-[11px] font-semibold text-hijau-tua/70">
                    {notifications.length} aktif
                  </span>
                </div>

                {notifications.length === 0 ? (
                  <p className="py-4 text-center text-xs text-hijau-tua/45">
                    Semua pesanan & stok aman terkendali!
                  </p>
                ) : (
                  <div className="space-y-2 max-h-72 overflow-y-auto">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          setShowNotif(false);
                          navigate(n.to);
                        }}
                        className="w-full rounded-xl p-2.5 text-left hover:bg-krem transition cursor-pointer border border-hijau-muda/40"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-hijau-tua truncate">
                            {n.title}
                          </span>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${n.color}`}
                          >
                            {n.badge}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-hijau-tua/60 line-clamp-2">
                          {n.desc}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Settings / Demo Reset Dropdown */}
          <div className="relative" ref={settingsRef}>
            <button
              type="button"
              onClick={() => setShowSettings((prev) => !prev)}
              className="rounded-xl bg-white p-2.5 text-hijau-tua/70 shadow-xs border border-hijau-muda/60 hover:text-hijau transition cursor-pointer"
              aria-label="Pengaturan"
            >
              <SlSettings className="text-base" />
            </button>

            {showSettings && (
              <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-hijau-muda/40 bg-white p-3 shadow-xl z-50">
                <p className="px-2 py-1 text-[11px] font-semibold uppercase text-hijau-tua/45">
                  Pengaturan Sistem
                </p>
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="mt-1 flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold text-hijau-tua hover:bg-hijau-tua/5 transition cursor-pointer"
                >
                  <span>Reset Data Demo Awal</span>
                </button>
              </div>
            )}
          </div>

          {/* Admin Profile */}
          <div className="hidden md:flex items-center gap-3 border-l border-hijau-muda/60 pl-3.5">
            <div className="text-right">
              <p className="text-xs font-bold text-hijau-tua leading-tight">
                Admin Kasir
              </p>
              <p className="text-[11px] text-hijau font-medium">
                Shift Aktif • Cabang Utama
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-hijau text-xs font-bold text-white shadow-xs">
              SD
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
