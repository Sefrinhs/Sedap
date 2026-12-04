import { useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaCheck } from "react-icons/fa";
import PageHeader from "../components/PageHeader";
import AlertBox from "../components/AlertBox";
import EmptyState from "../components/EmptyState";
import { useRestaurant } from "../context/RestaurantContext";

const CATEGORIES = ["Semua", "Stok Bahan", "SOP Dapur", "Reservasi", "Operasional"];
const PRIORITIES = ["Penting", "Normal", "Selesai"];

export default function Notes() {
  const { notes, addNote, updateNote, deleteNote } = useRestaurant();

  const [categoryFilter, setCategoryFilter] = useState("Semua");
  const [editingId, setEditingId] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [form, setForm] = useState({
    title: "",
    content: "",
    category: "Stok Bahan",
    priority: "Normal"
  });

  const showToast = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;

    if (editingId) {
      updateNote(editingId, form);
      setEditingId(null);
      showToast("Catatan operasional berhasil diperbarui.");
    } else {
      addNote(form);
      showToast("Catatan operasional baru ditambahkan.");
    }

    setForm({
      title: "",
      content: "",
      category: "Stok Bahan",
      priority: "Normal"
    });
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setForm({
      title: note.title,
      content: note.content,
      category: note.category,
      priority: note.priority
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredNotes = notes.filter(
    (n) => categoryFilter === "Semua" || n.category === categoryFilter
  );

  const priorityBadge = (priority) => {
    switch (priority) {
      case "Penting":
        return "bg-hijau-tua/10 text-hijau-tua";
      case "Selesai":
        return "bg-hijau-muda/40 text-hijau-tua";
      default:
        return "bg-hijau/15 text-hijau";
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Catatan Dapur & Operasional"
        subtitle="Kelola memo shift kasir, permintaan restock bahan baku, dan jadwal reservasi VIP."
        breadcrumb={["Dashboard", "Catatan Dapur"]}
      />

      {successMsg && <AlertBox type="success">{successMsg}</AlertBox>}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left: Form */}
        <div className="rounded-2xl bg-white p-6 shadow-xs border border-hijau-muda/40 h-fit">
          <h2 className="text-base font-bold text-hijau-tua mb-1">
            {editingId ? "Edit Catatan" : "Buat Memo Baru"}
          </h2>
          <p className="text-xs text-hijau-tua/60 mb-4">
            Catatan tersimpan otomatis untuk koordinasi antar-shift
          </p>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                Judul Memo *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Contoh: Restock beras & minyak goreng"
                className="w-full rounded-xl border border-hijau-muda/60 bg-krem px-3.5 py-2.5 text-sm outline-none focus:border-hijau focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                  Kategori
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-xl border border-hijau-muda/60 bg-krem px-3 py-2 text-sm outline-none focus:border-hijau focus:bg-white"
                >
                  {CATEGORIES.filter((c) => c !== "Semua").map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                  Prioritas
                </label>
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  className="w-full rounded-xl border border-hijau-muda/60 bg-krem px-3 py-2 text-sm outline-none focus:border-hijau focus:bg-white"
                >
                  {PRIORITIES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-hijau-tua/80 mb-1">
                Detail Catatan *
              </label>
              <textarea
                rows={4}
                required
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                placeholder="Tulis instruksi atau rincian operasional..."
                className="w-full rounded-xl border border-hijau-muda/60 bg-krem px-3.5 py-2.5 text-sm outline-none focus:border-hijau focus:bg-white resize-none"
              />
            </div>

            <div className="flex gap-2 pt-1">
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm({
                      title: "",
                      content: "",
                      category: "Stok Bahan",
                      priority: "Normal"
                    });
                  }}
                  className="flex-1 rounded-xl border border-hijau-muda/60 py-2.5 text-xs font-semibold text-hijau-tua/70 hover:bg-krem cursor-pointer"
                >
                  Batal
                </button>
              )}
              <button
                type="submit"
                className="flex-2 inline-flex items-center justify-center gap-2 rounded-xl bg-hijau py-2.5 px-4 text-xs font-bold text-white shadow-xs hover:bg-hijau-tua transition cursor-pointer"
              >
                <FaPlus className="text-[10px]" />
                {editingId ? "Simpan Perubahan" : "Simpan Memo"}
              </button>
            </div>
          </form>
        </div>

        {/* Right: Notes List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-wrap gap-2 bg-white p-3.5 rounded-2xl shadow-xs border border-hijau-muda/40">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  categoryFilter === cat
                    ? "bg-hijau text-white"
                    : "bg-hijau-muda/25 text-hijau-tua/70 hover:bg-hijau-muda/45"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredNotes.length === 0 ? (
            <div className="rounded-2xl bg-white p-8 shadow-xs border border-hijau-muda/40">
              <EmptyState text="Belum ada catatan operasional pada kategori ini." />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {filteredNotes.map((note) => (
                <div
                  key={note.id}
                  className="flex flex-col justify-between rounded-2xl bg-white p-5 shadow-xs border border-hijau-muda/40 hover:shadow-md transition"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="rounded-lg bg-hijau-muda/25 px-2.5 py-1 text-[11px] font-semibold text-hijau-tua/70">
                        {note.category}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${priorityBadge(
                          note.priority
                        )}`}
                      >
                        {note.priority}
                      </span>
                    </div>

                    <h3
                      className={`text-sm font-bold text-hijau-tua ${
                        note.priority === "Selesai" ? "line-through text-hijau-tua/45" : ""
                      }`}
                    >
                      {note.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-hijau-tua/70">
                      {note.content}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-hijau-muda/40 flex items-center justify-between">
                    <span className="text-[11px] text-hijau-tua/45">
                      {note.createdAt}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {note.priority !== "Selesai" && (
                        <button
                          type="button"
                          onClick={() =>
                            updateNote(note.id, { priority: "Selesai" })
                          }
                          title="Tandai Selesai"
                          className="rounded-lg bg-hijau-muda/20 p-1.5 text-hijau hover:bg-hijau-muda/40 transition cursor-pointer"
                        >
                          <FaCheck className="text-xs" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => startEdit(note)}
                        title="Edit Memo"
                        className="rounded-lg bg-hijau-muda/25 p-1.5 text-hijau-tua/70 hover:bg-hijau/10 hover:text-hijau transition cursor-pointer"
                      >
                        <FaEdit className="text-xs" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Hapus catatan "${note.title}"?`)) {
                            deleteNote(note.id);
                          }
                        }}
                        title="Hapus Memo"
                        className="rounded-lg bg-hijau-muda/25 p-1.5 text-hijau-tua/70 hover:bg-hijau-tua/5 hover:text-hijau-tua transition cursor-pointer"
                      >
                        <FaTrash className="text-xs" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
