import { useState } from "react";

const CATEGORIES = ["Makanan Utama", "Minuman", "Cemilan", "Dessert"];
const STATIONS = [
  "Dapur Wok Utama",
  "Panggangan Arang",
  "Dapur Kuah",
  "Bar Minuman & Kopi",
  "Pojok Kukus & Snack"
];

export default function MenuForm({ initialData = null, onSave, onClose }) {
  const [form, setForm] = useState({
    title: initialData?.title || "",
    category: initialData?.category || "Makanan Utama",
    price: initialData?.price || "",
    stock: initialData?.stock ?? 25,
    prepTime: initialData?.prepTime || "10 mnt",
    station: initialData?.station || "Dapur Wok Utama",
    image: initialData?.image || "",
    description: initialData?.description || ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || Number(form.price) <= 0) return;
    onSave({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-hijau-tua/45 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-hijau-muda/40 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-hijau-muda/40 pb-4 mb-5">
          <div>
            <h2 className="text-lg font-bold text-hijau-tua">
              {initialData ? "Edit Menu Restoran" : "Tambah Menu Kuliner Baru"}
            </h2>
            <p className="text-xs text-hijau-tua/60">
              Lengkapi informasi harga, kategori dapur, dan porsi tersedia.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-hijau-tua/45 hover:bg-hijau-muda/25 hover:text-hijau-tua/70 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
              Nama Hidangan / Minuman *
            </label>
            <input
              name="title"
              required
              value={form.title}
              onChange={handleChange}
              placeholder="Contoh: Gurame Bakar Kecap"
              className="w-full rounded-xl border border-hijau-muda/60 px-3.5 py-2.5 text-sm outline-none focus:border-hijau focus:ring-2 focus:ring-hijau-muda/50"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                Kategori *
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-hijau-muda/60 px-3.5 py-2.5 text-sm outline-none focus:border-hijau"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                Stasiun Dapur
              </label>
              <select
                name="station"
                value={form.station}
                onChange={handleChange}
                className="w-full rounded-xl border border-hijau-muda/60 px-3.5 py-2.5 text-sm outline-none focus:border-hijau"
              >
                {STATIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                Harga Jual (Rp) *
              </label>
              <input
                name="price"
                type="number"
                min="1000"
                step="500"
                required
                value={form.price}
                onChange={handleChange}
                placeholder="25000"
                className="w-full rounded-xl border border-hijau-muda/60 px-3.5 py-2.5 text-sm outline-none focus:border-hijau"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                Stok Porsi Harian *
              </label>
              <input
                name="stock"
                type="number"
                min="0"
                required
                value={form.stock}
                onChange={handleChange}
                className="w-full rounded-xl border border-hijau-muda/60 px-3.5 py-2.5 text-sm outline-none focus:border-hijau"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                Estimasi Sajian
              </label>
              <input
                name="prepTime"
                value={form.prepTime}
                onChange={handleChange}
                placeholder="12 mnt"
                className="w-full rounded-xl border border-hijau-muda/60 px-3.5 py-2.5 text-sm outline-none focus:border-hijau"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
              URL Foto Menu (Opsional)
            </label>
            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://images.unsplash.com/..."
              className="w-full rounded-xl border border-hijau-muda/60 px-3.5 py-2.5 text-sm outline-none focus:border-hijau"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
              Deskripsi Singkat Menu
            </label>
            <textarea
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
              placeholder="Jelaskan komposisi atau cita rasa khas menu ini..."
              className="w-full rounded-xl border border-hijau-muda/60 px-3.5 py-2.5 text-sm outline-none focus:border-hijau resize-none"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-hijau-muda/40">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-hijau-muda/60 px-4 py-2.5 text-sm font-medium text-hijau-tua/70 hover:bg-krem cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-xl bg-hijau px-5 py-2.5 text-sm font-semibold text-white hover:bg-hijau-tua transition cursor-pointer"
            >
              {initialData ? "Simpan Perubahan" : "Tambahkan Menu"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
