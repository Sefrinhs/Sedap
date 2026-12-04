import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  FaPlus,
  FaSearch,
  FaStar,
  FaClock,
  FaEdit,
  FaTrash
} from "react-icons/fa";
import PageHeader from "../components/PageHeader";
import MenuForm from "../components/MenuForm";
import EmptyState from "../components/EmptyState";
import { useRestaurant } from "../context/RestaurantContext";

const CATEGORIES = ["Semua", "Makanan Utama", "Minuman", "Cemilan", "Dessert"];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    menus,
    addMenu,
    updateMenu,
    deleteMenu,
    toggleMenuAvailability
  } = useRestaurant();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMenu, setEditingMenu] = useState(null);

  const isAddAction = searchParams.get("action") === "add";
  const isModalOpen = modalOpen || isAddAction;

  const closeModal = () => {
    setModalOpen(false);
    setEditingMenu(null);
    if (isAddAction) {
      setSearchParams({}, { replace: true });
    }
  };

  const filteredMenus = menus.filter((item) => {
    const matchCategory =
      selectedCategory === "Semua" || item.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.station.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  const handleSave = (data) => {
    if (editingMenu) {
      updateMenu(editingMenu.id, data);
    } else {
      addMenu(data);
    }
    closeModal();
  };

  const handleDelete = (item) => {
    if (window.confirm(`Hapus menu "${item.title}" dari katalog restoran?`)) {
      deleteMenu(item.id);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Katalog Menu Kuliner"
        subtitle="Kelola daftar hidangan, harga jual, kategori dapur, dan stok porsi harian."
        breadcrumb={["Dashboard", "Katalog Menu"]}
      >
        <button
          type="button"
          onClick={() => {
            setEditingMenu(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-hijau px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-hijau-tua transition cursor-pointer"
        >
          <FaPlus className="text-xs" />
          Tambah Menu
        </button>
      </PageHeader>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-white p-4 rounded-2xl shadow-xs border border-hijau-muda/40">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "bg-hijau text-white shadow-xs"
                    : "bg-hijau-muda/25 text-hijau-tua/70 hover:bg-hijau-muda/45"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama menu atau dapur..."
            className="w-full rounded-xl border border-hijau-muda/60 bg-krem py-2 pl-3.5 pr-9 text-sm outline-none focus:border-hijau focus:bg-white"
          />
          <FaSearch className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-hijau-tua/45" />
        </div>
      </div>

      {/* Menu Cards Grid */}
      {filteredMenus.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 shadow-xs border border-hijau-muda/40">
          <EmptyState text="Tidak ada menu yang sesuai dengan pencarian atau filter kategori." />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredMenus.map((item) => {
            const available = item.isAvailable && item.stock > 0;
            return (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-xs border border-hijau-muda/40 transition hover:shadow-md"
              >
                <div className="relative h-44 w-full overflow-hidden bg-hijau-muda/25">
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80";
                    }}
                    className={`h-full w-full object-cover transition duration-300 group-hover:scale-105 ${
                      !available ? "grayscale opacity-75" : ""
                    }`}
                  />
                  <span className="absolute left-3 top-3 rounded-lg bg-hijau-tua/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                    {item.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleMenuAvailability(item.id)}
                    title="Klik untuk ubah status ketersediaan"
                    className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-xs cursor-pointer ${
                      available
                        ? "bg-hijau text-white"
                        : "bg-hijau-tua text-white"
                    }`}
                  >
                    {available ? `Tersedia (${item.stock})` : "Habis"}
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between text-xs text-hijau-tua/45 mb-1">
                    <span>{item.station}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-hijau">
                      <FaStar /> {item.rating}
                    </span>
                  </div>

                  <Link
                    to={`/products/${item.id}`}
                    className="text-base font-bold text-hijau-tua hover:text-hijau transition line-clamp-1"
                  >
                    {item.title}
                  </Link>

                  <p className="mt-1 text-xs text-hijau-tua/60 line-clamp-2 flex-1">
                    {item.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-hijau-muda/40 flex items-center justify-between">
                    <div>
                      <p className="text-base font-extrabold text-hijau">
                        Rp {Number(item.price).toLocaleString("id-ID")}
                      </p>
                      <p className="inline-flex items-center gap-1 text-[11px] text-hijau-tua/45">
                        <FaClock className="text-[10px]" /> {item.prepTime}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingMenu(item);
                          setModalOpen(true);
                        }}
                        className="rounded-lg bg-hijau-muda/25 p-2 text-hijau-tua/70 hover:bg-hijau-muda/20 hover:text-hijau transition cursor-pointer"
                        title="Edit Menu"
                      >
                        <FaEdit className="text-xs" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="rounded-lg bg-hijau-muda/25 p-2 text-hijau-tua/70 hover:bg-hijau-tua/5 hover:text-hijau-tua transition cursor-pointer"
                        title="Hapus Menu"
                      >
                        <FaTrash className="text-xs" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {isModalOpen && (
        <MenuForm
          initialData={isAddAction ? null : editingMenu}
          onSave={handleSave}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
