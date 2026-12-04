import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaClock,
  FaStar,
  FaEdit,
  FaPlus,
  FaUtensils
} from "react-icons/fa";
import PageHeader from "../components/PageHeader";
import MenuForm from "../components/MenuForm";
import { useRestaurant } from "../context/RestaurantContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { menus, orders, updateMenu } = useRestaurant();
  const [editing, setEditing] = useState(false);

  const menu = menus.find((m) => m.id === id);

  if (!menu) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center shadow-xs border border-hijau-muda/40 mt-4">
        <h2 className="text-xl font-bold text-hijau-tua">Menu Tidak Ditemukan</h2>
        <p className="mt-2 text-sm text-hijau-tua/60">
          Menu dengan kode <span className="font-mono">{id}</span> tidak tersedia di katalog.
        </p>
        <Link
          to="/products"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-hijau px-4 py-2.5 text-sm font-semibold text-white"
        >
          <FaArrowLeft /> Kembali ke Katalog
        </Link>
      </div>
    );
  }

  // Hitung total terjual dari histori pesanan
  const soldQty = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((acc, o) => {
      const match = (o.items || []).find(
        (i) => i.menuId === menu.id || i.title === menu.title
      );
      return acc + (match ? Number(match.qty) : 0);
    }, 0);

  const available = menu.isAvailable && menu.stock > 0;

  const handleQuickRestock = (delta) => {
    const nextStock = Math.max(0, Number(menu.stock) + delta);
    updateMenu(menu.id, { stock: nextStock, isAvailable: nextStock > 0 });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={menu.title}
        subtitle={`Kode Menu: ${menu.id} • ${menu.station}`}
        breadcrumb={["Dashboard", "Katalog Menu", menu.title]}
      >
        <Link
          to="/products"
          className="inline-flex items-center gap-2 rounded-xl border border-hijau-muda/60 bg-white px-4 py-2.5 text-sm font-medium text-hijau-tua/80 hover:bg-krem"
        >
          <FaArrowLeft className="text-xs" /> Katalog
        </Link>
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-hijau px-4 py-2.5 text-sm font-semibold text-white hover:bg-hijau-tua cursor-pointer"
        >
          <FaEdit className="text-xs" /> Edit Menu
        </button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 bg-white rounded-2xl p-6 shadow-xs border border-hijau-muda/40">
        <div className="lg:col-span-2">
          <img
            src={menu.image}
            alt={menu.title}
            onError={(e) => {
              e.currentTarget.src =
                "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80";
            }}
            className="h-72 w-full rounded-2xl object-cover shadow-xs"
          />
        </div>

        <div className="lg:col-span-3 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="rounded-full bg-hijau-muda/20 px-3 py-1 text-xs font-bold text-hijau">
                {menu.category}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  available
                    ? "bg-hijau-muda/40 text-hijau-tua"
                    : "bg-hijau-tua/10 text-hijau-tua"
                }`}
              >
                {available ? "Tersedia Dihidangkan" : "Stok Habis"}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-hijau-muda/20 px-3 py-1 text-xs font-bold text-hijau">
                <FaStar /> {menu.rating} / 5.0
              </span>
            </div>

            <p className="text-3xl font-extrabold text-hijau-tua">
              Rp {Number(menu.price).toLocaleString("id-ID")}
              <span className="text-sm font-normal text-hijau-tua/45"> / porsi</span>
            </p>

            <p className="mt-4 text-sm leading-relaxed text-hijau-tua/70">
              {menu.description}
            </p>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-krem p-3.5 border border-hijau-muda/40">
                <p className="text-xs text-hijau-tua/45">Stok Porsi Saat Ini</p>
                <p className="text-lg font-bold text-hijau-tua mt-0.5">
                  {menu.stock} Porsi
                </p>
              </div>
              <div className="rounded-xl bg-krem p-3.5 border border-hijau-muda/40">
                <p className="text-xs text-hijau-tua/45">Waktu Penyajian</p>
                <p className="text-lg font-bold text-hijau-tua mt-0.5 inline-flex items-center gap-1.5">
                  <FaClock className="text-hijau text-sm" /> {menu.prepTime}
                </p>
              </div>
              <div className="rounded-xl bg-krem p-3.5 border border-hijau-muda/40">
                <p className="text-xs text-hijau-tua/45">Terjual</p>
                <p className="text-lg font-bold text-hijau mt-0.5 inline-flex items-center gap-1.5">
                  <FaUtensils className="text-sm" /> {soldQty} Porsi
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-hijau-muda/40">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-hijau-tua/60">
                Sesuaikan Stok Cepat:
              </span>
              <button
                type="button"
                onClick={() => handleQuickRestock(-5)}
                className="rounded-lg border border-hijau-muda/60 px-2.5 py-1 text-xs font-bold text-hijau-tua/80 hover:bg-hijau-muda/25 cursor-pointer"
              >
                -5
              </button>
              <button
                type="button"
                onClick={() => handleQuickRestock(10)}
                className="rounded-lg bg-hijau-muda/20 px-2.5 py-1 text-xs font-bold text-hijau hover:bg-hijau-muda/40 cursor-pointer"
              >
                +10 Porsi
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate("/orders?action=new")}
              className="inline-flex items-center gap-2 rounded-xl bg-hijau-tua px-4 py-2.5 text-xs font-semibold text-white hover:bg-hijau-tua/90 transition cursor-pointer"
            >
              <FaPlus /> Buat Pesanan di Kasir
            </button>
          </div>
        </div>
      </div>

      {editing && (
        <MenuForm
          initialData={menu}
          onSave={(updates) => {
            updateMenu(menu.id, updates);
            setEditing(false);
          }}
          onClose={() => setEditing(false)}
        />
      )}
    </div>
  );
}
