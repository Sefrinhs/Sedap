const orders = Array.from({ length: 30 }, (_, i) => ({
  id: `ORD-${1000 + i}`,
  customerName: `Customer ${i + 1}`,
  status: ["Pending", "Completed", "Cancelled"][i % 3],
  totalPrice: Math.floor(Math.random() * 500000) + 50000,
  orderDate: `2024-07-${(i % 30 + 1).toString().padStart(2, "0")}`
}));

export default orders;