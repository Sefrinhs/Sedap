import { useState } from "react";
import { FaPlus, FaSearch, FaEdit, FaTrash, FaCrown } from "react-icons/fa";
import PageHeader from "../components/PageHeader";
import CustomerForm from "../components/CustomerForm";
import EmptyState from "../components/EmptyState";
import { useRestaurant } from "../context/RestaurantContext";

const TIERS = ["Semua", "Gold", "Silver", "Bronze"];

export default function Customers() {
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useRestaurant();

  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [tierFilter, setTierFilter] = useState("Semua");
  const [search, setSearch] = useState("");

  const filteredCustomers = customers.filter((c) => {
    const matchTier = tierFilter === "Semua" || c.loyalty === tierFilter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q);
    return matchTier && matchSearch;
  });

  const goldCount = customers.filter((c) => c.loyalty === "Gold").length;
  const silverCount = customers.filter((c) => c.loyalty === "Silver").length;
  const bronzeCount = customers.filter((c) => c.loyalty === "Bronze").length;

  const badgeStyle = (loyalty) => {
    switch (loyalty) {
      case "Gold":
        return "bg-hijau-muda/50 text-hijau-tua border border-hijau-muda";
      case "Silver":
        return "bg-hijau-muda/30 text-hijau-tua/80 border border-hijau-muda";
      default:
        return "bg-hijau-muda/20 text-hijau-tua border border-hijau-muda";
    }
  };

  const handleSave = (data) => {
    if (editingCustomer) {
      updateCustomer(editingCustomer.id, data);
    } else {
      addCustomer(data);
    }
    setShowForm(false);
    setEditingCustomer(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Member & Loyalitas Pelanggan"
        subtitle="Kelola data member restoran, riwayat belanja, dan tingkatan loyalitas otomatis."
        breadcrumb={["Dashboard", "Pelanggan"]}
      >
        <button
          type="button"
          onClick={() => {
            setEditingCustomer(null);
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-hijau px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-hijau-tua transition cursor-pointer"
        >
          <FaPlus className="text-xs" />
          Registrasi Member
        </button>
      </PageHeader>

      {/* Tier Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-hijau-muda/20 p-4 border border-hijau-muda flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-hijau-tua">Gold VIP Member</p>
            <p className="text-2xl font-extrabold text-hijau-tua mt-0.5">
              {goldCount} Orang
            </p>
            <p className="text-[11px] text-hijau-tua/80 mt-0.5">
              Belanja &ge; Rp 1.200.000
            </p>
          </div>
          <FaCrown className="text-3xl text-hijau" />
        </div>

        <div className="rounded-2xl bg-white p-4 border border-hijau-muda/40 flex items-center justify-between shadow-xs">
          <div>
            <p className="text-xs font-semibold text-hijau-tua/80">Silver Member</p>
            <p className="text-2xl font-extrabold text-hijau-tua mt-0.5">
              {silverCount} Orang
            </p>
            <p className="text-[11px] text-hijau-tua/45 mt-0.5">
              Belanja &ge; Rp 500.000
            </p>
          </div>
          <FaCrown className="text-3xl text-hijau-muda" />
        </div>

        <div className="rounded-2xl bg-white p-4 border border-hijau-muda/40 flex items-center justify-between shadow-xs">
          <div>
            <p className="text-xs font-semibold text-hijau">Bronze Member</p>
            <p className="text-2xl font-extrabold text-hijau-tua mt-0.5">
              {bronzeCount} Orang
            </p>
            <p className="text-[11px] text-hijau-tua/45 mt-0.5">
              Member reguler terdaftar
            </p>
          </div>
          <FaCrown className="text-3xl text-hijau-muda" />
        </div>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-white p-4 shadow-xs border border-hijau-muda/40">
        <div className="flex flex-wrap gap-2">
          {TIERS.map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                tierFilter === tier
                  ? "bg-hijau text-white shadow-xs"
                  : "bg-hijau-muda/25 text-hijau-tua/70 hover:bg-hijau-muda/45"
              }`}
            >
              {tier}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama, telepon, email..."
            className="w-full rounded-xl border border-hijau-muda/60 bg-krem py-2 pl-3.5 pr-9 text-sm outline-none focus:border-hijau focus:bg-white"
          />
          <FaSearch className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-hijau-tua/45" />
        </div>
      </div>

      {/* Customers Table */}
      <div className="rounded-2xl bg-white shadow-xs border border-hijau-muda/40 overflow-hidden">
        {filteredCustomers.length === 0 ? (
          <EmptyState text="Tidak ditemukan data member pelanggan." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-krem border-b border-hijau-muda/40 text-xs font-semibold uppercase text-hijau-tua/60">
                <tr>
                  <th className="px-5 py-3.5">ID Member</th>
                  <th className="px-5 py-3.5">Nama & Kontak</th>
                  <th className="px-5 py-3.5">Telepon</th>
                  <th className="px-5 py-3.5">Kunjungan</th>
                  <th className="px-5 py-3.5">Total Belanja</th>
                  <th className="px-5 py-3.5">Tier Loyalty</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hijau-muda/40">
                {filteredCustomers.map((c) => (
                  <tr key={c.id} className="hover:bg-krem/70 transition">
                    <td className="px-5 py-4 font-bold text-hijau-tua">{c.id}</td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-hijau-tua">{c.name}</p>
                      <p className="text-xs text-hijau-tua/45">{c.email}</p>
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-hijau-tua/70">
                      {c.phone}
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold text-hijau-tua/80">
                      {c.totalOrders || 0} transaksi
                    </td>
                    <td className="px-5 py-4 font-bold text-hijau-tua">
                      Rp {Number(c.totalSpent || 0).toLocaleString("id-ID")}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${badgeStyle(
                          c.loyalty
                        )}`}
                      >
                        {c.loyalty}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right space-x-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCustomer(c);
                          setShowForm(true);
                        }}
                        className="rounded-lg bg-hijau-muda/25 p-2 text-hijau-tua/70 hover:bg-hijau-muda/20 hover:text-hijau transition cursor-pointer"
                        title="Edit Member"
                      >
                        <FaEdit className="text-xs" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Hapus member "${c.name}"?`)) {
                            deleteCustomer(c.id);
                          }
                        }}
                        className="rounded-lg bg-hijau-muda/25 p-2 text-hijau-tua/70 hover:bg-hijau-tua/5 hover:text-hijau-tua transition cursor-pointer"
                        title="Hapus Member"
                      >
                        <FaTrash className="text-xs" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <CustomerForm
          initialData={editingCustomer}
          onSave={handleSave}
          onClose={() => {
            setShowForm(false);
            setEditingCustomer(null);
          }}
        />
      )}
    </div>
  );
}
