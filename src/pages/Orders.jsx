import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaPlus, FaReceipt, FaTrash } from "react-icons/fa";
import PageHeader from "../components/PageHeader";
import OrderForm from "../components/OrderForm";
import EmptyState from "../components/EmptyState";
import { useRestaurant } from "../context/RestaurantContext";

const STATUS_TABS = ["Semua", "Pending", "Cooking", "Completed", "Cancelled"];

export default function Orders() {
  const { orders, updateOrderStatus, deleteOrder } = useRestaurant();
  const [searchParams, setSearchParams] = useSearchParams();

  const [showForm, setShowForm] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState("Semua");
  const [search, setSearch] = useState("");

  const isFormOpen = showForm || searchParams.get("action") === "new";

  const closeForm = () => {
    setShowForm(false);
    if (searchParams.has("action")) {
      setSearchParams({}, { replace: true });
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchStatus = statusFilter === "Semua" || o.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchQuery =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      (o.tableNumber || "").toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const statusBadge = (status) => {
    switch (status) {
      case "Completed":
        return "bg-hijau-muda/40 text-hijau-tua";
      case "Cooking":
        return "bg-hijau/15 text-hijau";
      case "Pending":
        return "bg-hijau-muda/50 text-hijau-tua";
      default:
        return "bg-hijau-tua/10 text-hijau-tua";
    }
  };

  const tabLabel = (tab) => {
    switch (tab) {
      case "Pending":
        return "Menunggu";
      case "Cooking":
        return "Dimasak";
      case "Completed":
        return "Selesai";
      case "Cancelled":
        return "Dibatalkan";
      default:
        return "Semua";
    }
  };

  return (
    <div>
      <PageHeader
        title="Pesanan & Kasir POS"
        subtitle="Kelola transaksi masuk, pantau progres memasak di dapur, dan cetak struk pesanan."
        breadcrumb={["Dashboard", "Pesanan & Kasir"]}
      >
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-hijau px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-hijau-tua transition cursor-pointer"
        >
          <FaPlus className="text-xs" />
          Transaksi Kasir Baru
        </button>
      </PageHeader>

      {/* Filter Bar */}
      <div className="mb-5 flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-xs border border-hijau-muda/40 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_TABS.map((tab) => {
            const count =
              tab === "Semua"
                ? orders.length
                : orders.filter((o) => o.status === tab).length;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  statusFilter === tab
                    ? "bg-hijau text-white"
                    : "bg-hijau-muda/25 text-hijau-tua/70 hover:bg-hijau-muda/45"
                }`}
              >
                {tabLabel(tab)} ({count})
              </button>
            );
          })}
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari ID pesanan, pelanggan, atau meja..."
          className="w-full lg:w-72 rounded-xl border border-hijau-muda/60 bg-krem px-3.5 py-2 text-sm outline-none focus:border-hijau focus:bg-white"
        />
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto rounded-2xl bg-white shadow-xs border border-hijau-muda/40">
        {filteredOrders.length === 0 ? (
          <EmptyState text="Belum ada transaksi pesanan pada filter ini." />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-krem border-b border-hijau-muda/40 text-xs uppercase text-hijau-tua/60">
              <tr>
                <th className="px-5 py-3.5 font-semibold">ID & Waktu</th>
                <th className="px-5 py-3.5 font-semibold">Pelanggan</th>
                <th className="px-5 py-3.5 font-semibold">Layanan</th>
                <th className="px-5 py-3.5 font-semibold">Pembayaran</th>
                <th className="px-5 py-3.5 font-semibold">Total Tagihan</th>
                <th className="px-5 py-3.5 font-semibold">Status Dapur</th>
                <th className="px-5 py-3.5 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hijau-muda/40">
              {filteredOrders.map((o) => (
                <tr key={o.id} className="hover:bg-krem/70 transition">
                  <td className="px-5 py-4">
                    <span className="font-bold text-hijau-tua">{o.id}</span>
                    <span className="block text-xs text-hijau-tua/45">
                      {o.orderDate}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="font-semibold text-hijau-tua">
                      {o.customerName}
                    </span>
                    <span className="block text-xs text-hijau-tua/45 truncate max-w-52">
                      {(o.items || []).map((i) => `${i.qty}x ${i.title}`).join(", ")}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs font-medium text-hijau-tua/80">
                    {o.orderType}
                    {o.tableNumber && o.tableNumber !== "-" && (
                      <span className="ml-1.5 rounded-md bg-hijau-muda/25 px-2 py-0.5 text-hijau-tua/70">
                        {o.tableNumber}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-xs font-semibold text-hijau-tua/70">
                    {o.paymentMethod || "QRIS"}
                  </td>
                  <td className="px-5 py-4 font-extrabold text-hijau-tua">
                    Rp {Number(o.totalPrice).toLocaleString("id-ID")}
                  </td>
                  <td className="px-5 py-4">
                    <select
                      value={o.status}
                      onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                      className={`rounded-full px-3 py-1 text-xs font-bold outline-none cursor-pointer ${statusBadge(
                        o.status
                      )}`}
                    >
                      <option value="Pending">Menunggu</option>
                      <option value="Cooking">Dimasak</option>
                      <option value="Completed">Selesai</option>
                      <option value="Cancelled">Dibatalkan</option>
                    </select>
                  </td>
                  <td className="px-5 py-4 text-right space-x-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(o)}
                      className="inline-flex items-center gap-1 rounded-lg bg-hijau-muda/20 px-2.5 py-1.5 text-xs font-semibold text-hijau hover:bg-hijau-muda/40 cursor-pointer"
                      title="Lihat Struk"
                    >
                      <FaReceipt /> Struk
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Hapus riwayat pesanan ${o.id}?`)) {
                          deleteOrder(o.id);
                        }
                      }}
                      className="inline-flex items-center rounded-lg bg-hijau-tua/5 p-2 text-xs text-hijau-tua/60 hover:bg-hijau-tua/15 cursor-pointer"
                      title="Hapus"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* POS Modal */}
      {isFormOpen && <OrderForm onClose={closeForm} />}

      {/* Receipt Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-hijau-tua/45 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="text-center border-b border-dashed border-hijau-muda/60 pb-4">
              <h3 className="font-poppins-extrabold text-2xl text-hijau-tua">
                Sedap<span className="text-hijau">.</span>
              </h3>
              <p className="text-xs text-hijau-tua/45">
                Struk Transaksi Restoran • {selectedOrder.id}
              </p>
            </div>

            <div className="my-4 space-y-1.5 text-xs text-hijau-tua/70 border-b border-dashed border-hijau-muda/60 pb-4">
              <div className="flex justify-between">
                <span>Waktu:</span>
                <span className="font-semibold text-hijau-tua">
                  {selectedOrder.orderDate}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Pelanggan:</span>
                <span className="font-semibold text-hijau-tua">
                  {selectedOrder.customerName}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Layanan:</span>
                <span className="font-semibold text-hijau-tua">
                  {selectedOrder.orderType}{" "}
                  {selectedOrder.tableNumber !== "-"
                    ? `(${selectedOrder.tableNumber})`
                    : ""}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Pembayaran:</span>
                <span className="font-semibold text-hijau-tua">
                  {selectedOrder.paymentMethod || "QRIS"}
                </span>
              </div>
            </div>

            <div className="space-y-2.5 text-xs mb-4">
              {(selectedOrder.items || []).map((item, idx) => (
                <div key={idx} className="flex justify-between">
                  <div>
                    <span className="font-semibold text-hijau-tua">
                      {item.qty}x {item.title}
                    </span>
                    <span className="block text-[11px] text-hijau-tua/45">
                      @ Rp {Number(item.price).toLocaleString("id-ID")}
                    </span>
                  </div>
                  <span className="font-bold text-hijau-tua">
                    Rp {(Number(item.price) * Number(item.qty)).toLocaleString("id-ID")}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-hijau-muda/60 pt-3 mb-5">
              <span className="text-sm font-bold text-hijau-tua/80">Total Bayar</span>
              <span className="text-lg font-extrabold text-hijau">
                Rp {Number(selectedOrder.totalPrice).toLocaleString("id-ID")}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 rounded-xl border border-hijau-muda/60 py-2.5 text-xs font-semibold text-hijau-tua/80 hover:bg-krem cursor-pointer"
              >
                Cetak Struk
              </button>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="flex-1 rounded-xl bg-hijau py-2.5 text-xs font-bold text-white hover:bg-hijau-tua cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
