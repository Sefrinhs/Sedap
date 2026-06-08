import orders from "../data/orders";
import PageHeader from "../components/PageHeader";
import OrderForm from "../components/OrderForm";
import { useState } from "react";

export default function Orders() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <PageHeader 
        title="Orders"
        breadcrumb={["Dashboard", "Orders"]}
      >
        <button 
          onClick={() => setShowForm(true)}
          className="bg-green-500 text-white px-4 py-2 rounded-lg"
        >
          Add Order
        </button>
      </PageHeader>

      {showForm && <OrderForm onClose={() => setShowForm(false)} />}

        <div className="bg-white rounded-xl shadow-md mt-4 overflow-hidden">
            <table className="w-full text-left border-collapse">

                {/* HEADER */}
                <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
                <tr>
                    <th className="p-4">ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Date</th>
                </tr>
                </thead>

                {/* BODY */}
                <tbody>
                {orders.map((o, index) => (
                    <tr
                    key={o.id}
                    className={`border-t hover:bg-gray-50 transition ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                    >
                    <td className="p-4 font-medium">{o.id}</td>
                    <td className="p-4">{o.customerName}</td>

                    {/* STATUS BADGE */}
                    <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold
                        ${
                            o.status === "Completed"
                            ? "bg-green-100 text-green-600"
                            : o.status === "Pending"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-red-100 text-red-600"
                        }`}
                        >
                        {o.status}
                        </span>
                    </td>

                    {/* PRICE */}
                    <td className="p-4 font-semibold">
                        Rp {o.totalPrice.toLocaleString("id-ID")}
                    </td>

                    <td className="p-4">{o.orderDate}</td>
                    </tr>
                ))}
                </tbody>

            </table>
        </div>
    </div>
  );
}