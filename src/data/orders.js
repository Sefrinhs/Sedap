const initialOrders = [
  {
    id: "ORD-1008",
    customerName: "Hendra Wijaya",
    orderType: "Dine-In",
    tableNumber: "Meja 04",
    paymentMethod: "QRIS",
    status: "Cooking",
    orderDate: "2026-12-04 19:15",
    items: [
      { menuId: "MNU-002", title: "Ayam Bakar Madu Nusantara", qty: 2, price: 35000 },
      { menuId: "MNU-003", title: "Sate Ayam Madura (10 Tusuk)", qty: 1, price: 32000 },
      { menuId: "MNU-007", title: "Kopi Susu Gula Aren Dingin", qty: 3, price: 18000 }
    ],
    totalPrice: 156000
  },
  {
    id: "ORD-1007",
    customerName: "Siti Rahmawati",
    orderType: "Dine-In",
    tableNumber: "Meja 02",
    paymentMethod: "QRIS",
    status: "Pending",
    orderDate: "2026-12-04 19:05",
    items: [
      { menuId: "MNU-001", title: "Nasi Goreng Spesial Sedap", qty: 2, price: 28000 },
      { menuId: "MNU-010", title: "Dimsum Udang Ayam (Isi 4)", qty: 1, price: 25000 },
      { menuId: "MNU-008", title: "Es Teh Melati Segar", qty: 2, price: 8000 }
    ],
    totalPrice: 97000
  },
  {
    id: "ORD-1006",
    customerName: "Budi Santoso",
    orderType: "Delivery",
    tableNumber: "-",
    paymentMethod: "Transfer / E-Wallet",
    status: "Completed",
    orderDate: "2026-12-04 18:20",
    items: [
      { menuId: "MNU-003", title: "Sate Ayam Madura (10 Tusuk)", qty: 2, price: 32000 },
      { menuId: "MNU-004", title: "Soto Ayam Lamongan Koya", qty: 2, price: 24000 },
      { menuId: "MNU-012", title: "Es Cendol Nangka Tradisional", qty: 2, price: 16000 }
    ],
    totalPrice: 144000
  },
  {
    id: "ORD-1005",
    customerName: "Nabila Putri Maharani",
    orderType: "Takeaway",
    tableNumber: "-",
    paymentMethod: "QRIS",
    status: "Completed",
    orderDate: "2026-12-04 16:45",
    items: [
      { menuId: "MNU-007", title: "Kopi Susu Gula Aren Dingin", qty: 2, price: 18000 },
      { menuId: "MNU-010", title: "Dimsum Udang Ayam (Isi 4)", qty: 2, price: 25000 }
    ],
    totalPrice: 86000
  },
  {
    id: "ORD-1004",
    customerName: "Dewi Lestari",
    orderType: "Dine-In",
    tableNumber: "Meja 07",
    paymentMethod: "Debit",
    status: "Completed",
    orderDate: "2026-12-04 14:10",
    items: [
      { menuId: "MNU-001", title: "Nasi Goreng Spesial Sedap", qty: 3, price: 28000 },
      { menuId: "MNU-005", title: "Bakso Urat Kuah Kaldu Sapi", qty: 1, price: 27000 },
      { menuId: "MNU-009", title: "Jus Alpukat Coklat Lumer", qty: 4, price: 19000 }
    ],
    totalPrice: 187000
  },
  {
    id: "ORD-1003",
    customerName: "Andi Pratama",
    orderType: "Dine-In",
    tableNumber: "Meja 01",
    paymentMethod: "Tunai",
    status: "Completed",
    orderDate: "2026-12-04 12:35",
    items: [
      { menuId: "MNU-006", title: "Mie Goreng Jawa Pedas", qty: 2, price: 23000 },
      { menuId: "MNU-008", title: "Es Teh Melati Segar", qty: 2, price: 8000 }
    ],
    totalPrice: 62000
  },
  {
    id: "ORD-1002",
    customerName: "Farhan Maulana",
    orderType: "Delivery",
    tableNumber: "-",
    paymentMethod: "QRIS",
    status: "Cancelled",
    orderDate: "2026-12-03 20:10",
    items: [
      { menuId: "MNU-002", title: "Ayam Bakar Madu Nusantara", qty: 2, price: 35000 }
    ],
    totalPrice: 70000
  },
  {
    id: "ORD-1001",
    customerName: "Ayu Kartika Sari",
    orderType: "Dine-In",
    tableNumber: "Meja 05",
    paymentMethod: "QRIS",
    status: "Completed",
    orderDate: "2026-12-03 19:00",
    items: [
      { menuId: "MNU-002", title: "Ayam Bakar Madu Nusantara", qty: 2, price: 35000 },
      { menuId: "MNU-004", title: "Soto Ayam Lamongan Koya", qty: 1, price: 24000 },
      { menuId: "MNU-007", title: "Kopi Susu Gula Aren Dingin", qty: 3, price: 18000 }
    ],
    totalPrice: 148000
  }
];

export default initialOrders;
