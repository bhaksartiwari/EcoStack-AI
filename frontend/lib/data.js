// Sample data for the Week 2 frontend prototype.
// This will be replaced by real API calls once the backend is ready.

export const products = [
  { id: 1, name: "Basmati Rice 5kg", category: "Grains", quantity: 24, price: 549, expiry: "2027-08-14", status: "In Stock" },
  { id: 2, name: "Amul Milk 500ml", category: "Dairy", quantity: 8, price: 27, expiry: "2027-01-08", status: "Low Stock" },
  { id: 3, name: "Sugar 1kg", category: "Grocery", quantity: 45, price: 46, expiry: "2028-03-02", status: "In Stock" },
  { id: 4, name: "Aashirvaad Atta 5kg", category: "Grains", quantity: 0, price: 285, expiry: "2027-06-20", status: "Out of Stock" },
  { id: 5, name: "Fortune Sunlite Oil 1L", category: "Cooking Oil", quantity: 18, price: 145, expiry: "2027-11-30", status: "In Stock" },
  { id: 6, name: "Tata Salt 1kg", category: "Grocery", quantity: 32, price: 28, expiry: "2029-01-15", status: "In Stock" },
  { id: 7, name: "Curd Cup 400g", category: "Dairy", quantity: 5, price: 32, expiry: "2027-01-05", status: "Low Stock" },
  { id: 8, name: "Maggi Noodles 70g", category: "Snacks", quantity: 60, price: 14, expiry: "2027-09-10", status: "In Stock" },
  { id: 9, name: "Parle-G Gold 100g", category: "Bakery", quantity: 3, price: 10, expiry: "2027-04-18", status: "Low Stock" },
  { id: 10, name: "Britannia Bread 400g", category: "Bakery", quantity: 12, price: 45, expiry: "2027-01-03", status: "Low Stock" },
];

export const categories = ["All", ...new Set(products.map((p) => p.category))];

export const transactions = [
  { id: "TXN-1042", items: "Basmati Rice 5kg × 2, Fortune Oil 1L × 1", total: 1243, time: "Today, 6:42 PM" },
  { id: "TXN-1041", items: "Amul Milk × 6, Tata Salt × 1", total: 190, time: "Today, 5:15 PM" },
  { id: "TXN-1040", items: "Maggi Noodles × 4, Parle-G × 2", total: 76, time: "Today, 4:03 PM" },
  { id: "TXN-1039", items: "Sugar 1kg × 3, Atta 5kg × 1", total: 423, time: "Today, 2:30 PM" },
  { id: "TXN-1038", items: "Curd Cup × 5, Bread × 2", total: 250, time: "Today, 11:20 AM" },
];

export const weeklySales = [
  { day: "Mon", amount: 14200 },
  { day: "Tue", amount: 16800 },
  { day: "Wed", amount: 13500 },
  { day: "Thu", amount: 19200 },
  { day: "Fri", amount: 22100 },
  { day: "Sat", amount: 24800 },
  { day: "Sun", amount: 18900 },
];

export const topProducts = [
  { name: "Amul Milk 500ml", sold: 186, revenue: 5022 },
  { name: "Maggi Noodles 70g", sold: 142, revenue: 1988 },
  { name: "Basmati Rice 5kg", sold: 38, revenue: 20862 },
  { name: "Fortune Sunlite Oil 1L", sold: 31, revenue: 4495 },
  { name: "Tata Salt 1kg", sold: 27, revenue: 756 },
];

export const demandForecast = [
  { name: "Amul Milk 500ml", current: 8, predicted: 64, unit: "units/week" },
  { name: "Maggi Noodles 70g", current: 60, predicted: 95, unit: "units/week" },
  { name: "Basmati Rice 5kg", current: 24, predicted: 30, unit: "units/week" },
];

export const recyclingStats = {
  plastic: 42,
  cardboard: 28,
  paper: 16,
  totalKg: 86,
};
