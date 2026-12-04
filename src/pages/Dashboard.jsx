import {
  FaShoppingCart,
  FaUtensils,
  FaCheckCircle,
  FaWallet,
  FaFire,
  FaArrowRight,
  FaPlus
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { useRestaurant } from "../context/RestaurantContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const { orders, menus, customers, notes, updateOrderStatus } = useRestaurant();

  const validOrders = orders.filter((o) => o.status !== "Cancelled");
  const totalRevenue = validOrders.reduce((sum, o) => sum + Number(o.totalPrice || 0), 0);
  const completedOrders = orders.filter((o) => o.status === "Completed").length;
  const activeKitchenOrders = orders.filter(
    (o) => o.status === "Pending" || o.status === "Cooking"
  );
  const availableMenus = menus.filter((m) => m.isAvailable && m.stock > 0).length;
  const avgOrderValue = validOrders.length
    ? Math.round(totalRevenue / validOrders.length)
    : 0;

  // Hitung Menu Terlaris berdasarkan item di pesanan aktif/selesai
  const menuSalesMap = {};
  validOrders.forEach((order) => {
    (order.items || []).forEach((item) => {
      if (!menuSalesMap[item.title]) {
        menuSalesMap[item.title] = { title: item.title, qty: 0, revenue: 0 };
      }
      menuSalesMap[item.title].qty += Number(item.qty);
      menuSalesMap[item.title].revenue += Number(item.qty) * Number(item.price);
    });
  });

  const topMenus = Object.values(menuSalesMap)
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 5);
  const maxQty = topMenus[0]?.qty || 1;

  // Hitung distribusi tipe layanan
  const typeCounts = {
    "Dine-In": validOrders.filter((o) => o.orderType === "Dine-In").length,
    Takeaway: validOrders.filter((o) => o.orderType === "Takeaway").length,
    Delivery: validOrders.filter((o) => o.orderType === "Delivery").length
  };
  const totalValid = validOrders.length || 1;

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

  const statusLabel = (status) => {
    switch (status) {
      case "Completed":
        return "Selesai";
      case "Cooking":
        return "Dimasak";
      case "Pending":
        return "Menunggu";
      default:
        return "Dibatalkan";
    }
  };

  return (
    <div id="dashboard-container" className="space-y-6">
      <PageHeader
        title="Ringkasan Operasional"
        subtitle="Pantau pendapatan, antrean dapur, dan performa menu restoran secara real-time."
        breadcrumb={["Dashboard", "Overview"]}
      >
        <button
          type="button"
          onClick={() => navigate("/orders?action=new")}
          className="inline-flex items-center gap-2 rounded-xl bg-hijau px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-hijau-tua transition cursor-pointer"
        >
          <FaPlus className="text-xs" />
          Buat Pesanan Kasir
        </button>
      </PageHeader>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xs border border-hijau-muda/40">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-hijau-muda/40 text-hijau text-xl">
            <FaWallet />
          </div>
          <div>
            <p className="text-xs font-medium text-hijau-tua/60">Total Pendapatan</p>
            <p className="text-xl font-extrabold text-hijau-tua mt-0.5">
              Rp {totalRevenue.toLocaleString("id-ID")}
            </p>
            <p className="text-[11px] text-hijau font-medium mt-0.5">
              Rata-rata Rp {avgOrderValue.toLocaleString("id-ID")} / pesanan
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xs border border-hijau-muda/40">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-hijau/15 text-hijau text-xl">
            <FaShoppingCart />
          </div>
          <div>
            <p className="text-xs font-medium text-hijau-tua/60">Total Transaksi</p>
            <p className="text-xl font-extrabold text-hijau-tua mt-0.5">
              {orders.length} Pesanan
            </p>
            <p className="text-[11px] text-hijau font-medium mt-0.5">
              {completedOrders} pesanan selesai disajikan
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xs border border-hijau-muda/40">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-hijau-muda/50 text-hijau text-xl">
            <FaFire />
          </div>
          <div>
            <p className="text-xs font-medium text-hijau-tua/60">Antrean Dapur Aktif</p>
            <p className="text-xl font-extrabold text-hijau-tua mt-0.5">
              {activeKitchenOrders.length} Antrean
            </p>
            <p className="text-[11px] text-hijau font-medium mt-0.5">
              Perlu diproses & disajikan
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xs border border-hijau-muda/40">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-hijau/15 text-hijau text-xl">
            <FaUtensils />
          </div>
          <div>
            <p className="text-xs font-medium text-hijau-tua/60">Kesiapan Menu & Member</p>
            <p className="text-xl font-extrabold text-hijau-tua mt-0.5">
              {availableMenus}/{menus.length} Menu
            </p>
            <p className="text-[11px] text-hijau font-medium mt-0.5">
              {customers.length} pelanggan terdaftar
            </p>
          </div>
        </div>
      </div>

      {/* Analytics Row: Top Selling Menus + Order Channels & Urgent Notes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Top Selling Menus */}
        <div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-xs border border-hijau-muda/40">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-hijau-tua">
                Menu Paling Laris
              </h2>
              <p className="text-xs text-hijau-tua/60">
                Berdasarkan akumulasi porsi terjual pada transaksi restoran
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-hijau hover:underline"
            >
              Lihat Katalog <FaArrowRight className="text-[10px]" />
            </Link>
          </div>

          {topMenus.length === 0 ? (
            <p className="py-8 text-center text-sm text-hijau-tua/45">
              Belum ada data penjualan menu.
            </p>
          ) : (
            <div className="space-y-4">
              {topMenus.map((item, idx) => {
                const widthPct = Math.max(12, Math.round((item.qty / maxQty) * 100));
                return (
                  <div key={item.title} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-hijau-tua flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-hijau-muda/20 text-[11px] font-bold text-hijau">
                          {idx + 1}
                        </span>
                        {item.title}
                      </span>
                      <span className="text-xs font-semibold text-hijau-tua/70">
                        {item.qty} porsi •{" "}
                        <span className="text-hijau">
                          Rp {item.revenue.toLocaleString("id-ID")}
                        </span>
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-hijau-muda/25 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-hijau transition-all duration-500"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Service Distribution & Kitchen Memo */}
        <div className="rounded-2xl bg-white p-6 shadow-xs border border-hijau-muda/40 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-hijau-tua mb-1">
              Distribusi Layanan
            </h2>
            <p className="text-xs text-hijau-tua/60 mb-5">
              Proporsi pesanan makan di tempat, bungkus, & pesan antar
            </p>

            <div className="space-y-3.5">
              {[
                { label: "Dine-In (Makan di Tempat)", key: "Dine-In", bar: "bg-hijau" },
                { label: "Takeaway (Bungkus)", key: "Takeaway", bar: "bg-hijau-tua" },
                { label: "Delivery (Pesan Antar)", key: "Delivery", bar: "bg-hijau-muda" }
              ].map((ch) => {
                const count = typeCounts[ch.key] || 0;
                const pct = Math.round((count / totalValid) * 100);
                return (
                  <div key={ch.key}>
                    <div className="flex justify-between text-xs font-medium text-hijau-tua/80 mb-1">
                      <span>{ch.label}</span>
                      <span className="font-bold">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-hijau-muda/25 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${ch.bar}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Highlighted Note */}
          <div className="mt-6 pt-5 border-t border-hijau-muda/40">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-hijau-tua/45">
                Memo Dapur Terbaru
              </span>
              <Link to="/notes" className="text-xs font-semibold text-hijau hover:underline">
                Kelola
              </Link>
            </div>
            {notes[0] ? (
              <div className="rounded-xl bg-hijau-muda/14 border border-hijau-muda p-3">
                <p className="text-xs font-bold text-hijau-tua">{notes[0].title}</p>
                <p className="mt-1 text-xs text-hijau-tua/70 line-clamp-2">
                  {notes[0].content}
                </p>
              </div>
            ) : (
              <p className="text-xs text-hijau-tua/45">Tidak ada memo aktif.</p>
            )}
          </div>
        </div>
      </div>

      {/* Live Recent Orders Table */}
      <div className="rounded-2xl bg-white shadow-xs border border-hijau-muda/40 overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-6 py-4 border-b border-hijau-muda/40">
          <div>
            <h2 className="text-base font-bold text-hijau-tua">
              Antrean & Transaksi Terbaru
            </h2>
            <p className="text-xs text-hijau-tua/60">
              Ubah status pesanan secara langsung saat makanan dimasak atau selesai disajikan
            </p>
          </div>
          <Link
            to="/orders"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-hijau hover:underline"
          >
            Semua Pesanan ({orders.length}) <FaArrowRight className="text-[10px]" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-krem text-xs font-semibold uppercase text-hijau-tua/60">
              <tr>
                <th className="px-6 py-3.5">ID Pesanan</th>
                <th className="px-6 py-3.5">Pelanggan</th>
                <th className="px-6 py-3.5">Layanan</th>
                <th className="px-6 py-3.5">Ringkasan Menu</th>
                <th className="px-6 py-3.5">Total</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Aksi Cepat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hijau-muda/40">
              {orders.slice(0, 5).map((o) => (
                <tr key={o.id} className="hover:bg-krem/70 transition">
                  <td className="px-6 py-4 font-bold text-hijau-tua">{o.id}</td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-hijau-tua">{o.customerName}</div>
                    <div className="text-xs text-hijau-tua/45">{o.orderDate}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-hijau-tua/80">{o.orderType}</span>
                    {o.tableNumber && o.tableNumber !== "-" && (
                      <span className="ml-1.5 rounded-md bg-hijau-muda/25 px-2 py-0.5 text-xs text-hijau-tua/70">
                        {o.tableNumber}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-xs text-hijau-tua/70 max-w-xs truncate">
                    {(o.items || []).map((i) => `${i.qty}x ${i.title}`).join(", ")}
                  </td>
                  <td className="px-6 py-4 font-bold text-hijau-tua">
                    Rp {Number(o.totalPrice).toLocaleString("id-ID")}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusBadge(
                        o.status
                      )}`}
                    >
                      {statusLabel(o.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {o.status === "Pending" && (
                      <button
                        type="button"
                        onClick={() => updateOrderStatus(o.id, "Cooking")}
                        className="rounded-lg bg-hijau/10 px-3 py-1.5 text-xs font-semibold text-hijau hover:bg-hijau/20 transition cursor-pointer"
                      >
                        Masak Sekarang
                      </button>
                    )}
                    {o.status === "Cooking" && (
                      <button
                        type="button"
                        onClick={() => updateOrderStatus(o.id, "Completed")}
                        className="inline-flex items-center gap-1 rounded-lg bg-hijau-muda/20 px-3 py-1.5 text-xs font-semibold text-hijau-tua hover:bg-hijau-muda/40 transition cursor-pointer"
                      >
                        <FaCheckCircle /> Sajikan
                      </button>
                    )}
                    {(o.status === "Completed" || o.status === "Cancelled") && (
                      <span className="text-xs text-hijau-tua/45">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
