export default function OrderForm({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

      {/* CARD */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Add Order
          </h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-lg"
          >
            ✕
          </button>
        </div>

        {/* FORM */}
        <div className="space-y-3">

          <input 
            placeholder="Customer Name"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <input 
            placeholder="Total Price"
            type="number"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <select className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-400">
            <option>Pending</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>

        </div>

        {/* ACTION */}
        <div className="flex justify-end space-x-2 mt-6">
          <button 
            onClick={onClose}
            className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button className="px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600">
            Save
          </button>
        </div>

      </div>
    </div>
  );
}