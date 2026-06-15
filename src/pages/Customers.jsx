import customers from "../data/customers";
import PageHeader from "../components/PageHeader";
import CustomerForm from "../components/CustomerForm";
import { useState } from "react";

export default function Customers() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <PageHeader 
        title="Customers"
        breadcrumb={["Dashboard", "Customers"]}
      >
        <button 
          onClick={() => setShowForm(true)}
          className="bg-green-500 text-white px-4 py-2 rounded-lg"
        >
          Add Customer
        </button>
      </PageHeader>

      {showForm && <CustomerForm onClose={() => setShowForm(false)} />}

      <div className="bg-white rounded-xl shadow-md mt-4 overflow-hidden">
        <table className="w-full text-left border-collapse">
          
          {/* HEADER */}
          <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Loyalty</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>   
            {customers.map((c, index) => (
              <tr 
                key={c.id} 
                className={`border-t hover:bg-gray-50 transition ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                }`}
              >
                <td className="p-4 font-medium">{c.id}</td>
                <td className="p-4">{c.name}</td>
                <td className="p-4">{c.email}</td>
                <td className="p-4">{c.phone}</td>

                {/* LOYALTY BADGE */}
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold
                    ${
                      c.loyalty === "Gold"
                        ? "bg-yellow-100 text-yellow-600"
                        : c.loyalty === "Silver"
                        ? "bg-gray-200 text-gray-600"
                        : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    {c.loyalty}
                  </span>
                </td>
              </tr>
            ))}
            
          </tbody>

        </table>
      </div>
    </div>
  );
}