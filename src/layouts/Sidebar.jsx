import { BiFoodMenu } from "react-icons/bi";
import { MdDashboard, MdOutlineStickyNote2 } from "react-icons/md";
import { AiOutlineUser, AiOutlineUnorderedList, AiOutlinePlus, AiOutlineClose } from "react-icons/ai";
import { NavLink, useNavigate } from "react-router-dom";
import { useRestaurant } from "../context/RestaurantContext";

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { orders, notes, menus } = useRestaurant();

  const activeOrdersCount = orders.filter(
    (o) => o.status === "Pending" || o.status === "Cooking"
  ).length;
  const urgentNotesCount = notes.filter((n) => n.priority === "Penting").length;
  const outOfStockCount = menus.filter((m) => !m.isAvailable || m.stock <= 0).length;

  const menuClass = ({ isActive }) =>
    `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-hijau-muda/20 text-hijau font-bold shadow-xs border border-hijau-muda"
        : "text-hijau-tua/70 hover:bg-krem hover:text-hijau"
    }`;

  const handleQuickAddMenu = () => {
    onClose?.();
    navigate("/products?action=add");
  };

  return (
    <>
      {/* Backdrop Mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-hijau-tua/40 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        id="sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white px-6 py-7 shadow-lg transition-transform duration-300 lg:static lg:translate-x-0 lg:shadow-xs lg:border-r lg:border-hijau-muda/40 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo & Close Mobile */}
        <div className="flex items-start justify-between">
          <div id="sidebar-logo" className="flex flex-col">
            <span
              id="logo-title"
              className="font-poppins-extrabold text-4xl tracking-tight text-hijau-tua"
            >
              Sedap<b className="text-hijau">.</b>
            </span>
            <span className="mt-0.5 text-xs font-medium text-hijau-tua/45">
              Restaurant & POS Admin
            </span>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-hijau-tua/45 hover:bg-hijau-muda/25 hover:text-hijau-tua/70 lg:hidden"
            aria-label="Tutup menu"
          >
            <AiOutlineClose className="text-lg" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav id="sidebar-menu" className="mt-8 flex-1">
          <p className="px-4 mb-2 text-[11px] font-semibold uppercase tracking-wider text-hijau-tua/45">
            Menu Utama
          </p>
          <ul className="space-y-1.5">
            <li>
              <NavLink to="/" end onClick={onClose} className={menuClass}>
                <span className="flex items-center gap-3.5">
                  <MdDashboard className="text-xl" />
                  Dashboard
                </span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/orders" onClick={onClose} className={menuClass}>
                <span className="flex items-center gap-3.5">
                  <AiOutlineUnorderedList className="text-xl" />
                  Pesanan & Kasir
                </span>
                {activeOrdersCount > 0 && (
                  <span className="rounded-full bg-hijau-muda/50 px-2.5 py-0.5 text-xs font-bold text-hijau-tua">
                    {activeOrdersCount}
                  </span>
                )}
              </NavLink>
            </li>

            <li>
              <NavLink to="/products" onClick={onClose} className={menuClass}>
                <span className="flex items-center gap-3.5">
                  <BiFoodMenu className="text-xl" />
                  Katalog Menu
                </span>
                {outOfStockCount > 0 && (
                  <span
                    title={`${outOfStockCount} menu habis`}
                    className="rounded-full bg-hijau-tua/10 px-2 py-0.5 text-[11px] font-semibold text-hijau-tua"
                  >
                    {outOfStockCount} habis
                  </span>
                )}
              </NavLink>
            </li>

            <li>
              <NavLink to="/customers" onClick={onClose} className={menuClass}>
                <span className="flex items-center gap-3.5">
                  <AiOutlineUser className="text-xl" />
                  Pelanggan
                </span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/notes" onClick={onClose} className={menuClass}>
                <span className="flex items-center gap-3.5">
                  <MdOutlineStickyNote2 className="text-xl" />
                  Catatan Dapur
                </span>
                {urgentNotesCount > 0 && (
                  <span className="rounded-full bg-hijau-muda/40 px-2.5 py-0.5 text-xs font-bold text-hijau-tua">
                    {urgentNotesCount}
                  </span>
                )}
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Bottom CTA Card */}
        <div id="sidebar-footer" className="mt-6 pt-4 border-t border-hijau-muda/40">
          <div className="relative overflow-hidden rounded-2xl bg-hijau-tua p-4 text-white shadow-md mb-5">
            <p className="text-xs leading-relaxed font-medium text-krem">
              Kelola menu baru, harga, dan ketersediaan porsi dapur dengan cepat.
            </p>
            <button
              type="button"
              onClick={handleQuickAddMenu}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-krem px-3 py-2 text-xs font-bold text-hijau-tua shadow-xs hover:bg-hijau-muda transition cursor-pointer"
            >
              <AiOutlinePlus className="text-sm" />
              Tambah Menu Baru
            </button>
          </div>

          <div className="px-1">
            <p className="text-xs font-bold text-hijau-tua/60">
              Sedap Restaurant Management
            </p>
            <p className="text-[11px] text-hijau-tua/45 mt-0.5">
              &copy; {new Date().getFullYear()} Sedap Culinary Group
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
