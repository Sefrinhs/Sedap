import { useState } from "react";

export default function CustomerForm({ initialData = null, onSave, onClose }) {
  const [form, setForm] = useState({
    name: initialData?.name || "",
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    loyalty: initialData?.loyalty || "Bronze"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-hijau-tua/45 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-hijau-muda/40">
        <div className="flex items-center justify-between border-b border-hijau-muda/40 pb-4 mb-5">
          <div>
            <h2 className="text-lg font-bold text-hijau-tua">
              {initialData ? "Edit Member Pelanggan" : "Registrasi Member Baru"}
            </h2>
            <p className="text-xs text-hijau-tua/60">
              Simpan kontak pelanggan untuk program loyalti Restoran Sedap.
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
              Nama Lengkap *
            </label>
            <input
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Contoh: Rina Wulandari"
              className="w-full rounded-xl border border-hijau-muda/60 px-3.5 py-2.5 text-sm outline-none focus:border-hijau focus:ring-2 focus:ring-hijau-muda/50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
              Alamat Email *
            </label>
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="rina.wulandari@gmail.com"
              className="w-full rounded-xl border border-hijau-muda/60 px-3.5 py-2.5 text-sm outline-none focus:border-hijau focus:ring-2 focus:ring-hijau-muda/50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
              Nomor WhatsApp / Telepon *
            </label>
            <input
              name="phone"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="0812-3456-7890"
              className="w-full rounded-xl border border-hijau-muda/60 px-3.5 py-2.5 text-sm outline-none focus:border-hijau focus:ring-2 focus:ring-hijau-muda/50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
              Tier Member Loyalty
            </label>
            <select
              name="loyalty"
              value={form.loyalty}
              onChange={handleChange}
              className="w-full rounded-xl border border-hijau-muda/60 px-3.5 py-2.5 text-sm outline-none focus:border-hijau"
            >
              <option value="Bronze">Bronze Member</option>
              <option value="Silver">Silver Member</option>
              <option value="Gold">Gold VIP Member</option>
            </select>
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
              {initialData ? "Simpan Perubahan" : "Daftarkan Member"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
