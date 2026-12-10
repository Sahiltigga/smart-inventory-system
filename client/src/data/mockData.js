// Mock Data Engine for Smart Inventory Analytics System
// Preloaded with realistic Indian business inventory records

export const initialProducts = [
  {
    id: "prod-001",
    name: "Wireless Optical Mouse M185",
    sku: "ELEC-WMS-001",
    category: "Electronics",
    price: 699,
    stock: 8,
    minimumStock: 15,
    maximumStock: 100,
    supplier: "TechZone Infotech Pvt Ltd",
    status: "Low Stock",
    description: "Compact wireless mouse with 2.4GHz USB nano receiver."
  },
  {
    id: "prod-002",
    name: "Mechanical Gaming Keyboard RGB",
    sku: "ELEC-KBD-002",
    category: "Electronics",
    price: 2499,
    stock: 12,
    minimumStock: 10,
    maximumStock: 80,
    supplier: "TechZone Infotech Pvt Ltd",
    status: "Healthy",
    description: "Blue switch mechanical keyboard with backlit RGB keys."
  },
  {
    id: "prod-003",
    name: "A4 Executive Spiral Notebook (200 Pgs)",
    sku: "STAT-NTB-003",
    category: "Stationery",
    price: 180,
    stock: 145,
    minimumStock: 40,
    maximumStock: 500,
    supplier: "National Paper & Stationery Mart",
    status: "Healthy",
    description: "Premium 80 GSM executive ruled spiral notebook."
  },
  {
    id: "prod-004",
    name: "Gel Roller Pen 0.7mm (Pack of 10)",
    sku: "STAT-PEN-004",
    category: "Stationery",
    price: 250,
    stock: 4,
    minimumStock: 25,
    maximumStock: 300,
    supplier: "National Paper & Stationery Mart",
    status: "Critical",
    description: "Waterproof fast-drying archival ink gel pen pack."
  },
  {
    id: "prod-005",
    name: "Ergonomic Mesh Office Chair",
    sku: "OFF-CHR-005",
    category: "Office Supplies",
    price: 7499,
    stock: 0,
    minimumStock: 5,
    maximumStock: 40,
    supplier: "DecoSpace Work Furnishings",
    status: "Out of Stock",
    description: "High back breathable mesh chair with lumbar support."
  },
  {
    id: "prod-006",
    name: "Adjustable Metal Laptop Riser Stand",
    sku: "ACC-LST-006",
    category: "Accessories",
    price: 1199,
    stock: 34,
    minimumStock: 15,
    maximumStock: 120,
    supplier: "Apex Hardware & Accessories",
    status: "Healthy",
    description: "Foldable aluminum stand compatible with all laptops."
  },
  {
    id: "prod-007",
    name: "USB-C Multiport Hub (7-in-1)",
    sku: "ELEC-HUB-007",
    category: "Electronics",
    price: 1899,
    stock: 9,
    minimumStock: 20,
    maximumStock: 90,
    supplier: "TechZone Infotech Pvt Ltd",
    status: "Low Stock",
    description: "4K HDMI, 100W PD charging, SD card reader, 3x USB 3.0."
  },
  {
    id: "prod-008",
    name: "Cotton Formal Work Shirt (Blue)",
    sku: "CLO-SHT-008",
    category: "Clothing",
    price: 1299,
    stock: 52,
    minimumStock: 20,
    maximumStock: 150,
    supplier: "Vardhman Textiles Ltd",
    status: "Healthy",
    description: "100% combed cotton breathable wrinkle-resistant shirt."
  },
  {
    id: "prod-009",
    name: "Insulated Stainless Steel Bottle (1L)",
    sku: "HOU-BTL-009",
    category: "Household",
    price: 649,
    stock: 63,
    minimumStock: 25,
    maximumStock: 200,
    supplier: "Apex Hardware & Accessories",
    status: "Healthy",
    description: "Double-wall vacuum insulated hot and cold bottle."
  },
  {
    id: "prod-010",
    name: "Roasted Almonds & Dry Fruit Pack (500g)",
    sku: "FOD-ALM-010",
    category: "Food",
    price: 520,
    stock: 18,
    minimumStock: 20,
    maximumStock: 120,
    supplier: "NatureFresh Agro Products",
    status: "Low Stock",
    description: "Californian premium slow roasted salted almonds."
  },
  {
    id: "prod-011",
    name: "Noise-Cancelling Over-Ear Headphones",
    sku: "ELEC-HDP-011",
    category: "Electronics",
    price: 3499,
    stock: 22,
    minimumStock: 10,
    maximumStock: 60,
    supplier: "TechZone Infotech Pvt Ltd",
    status: "Healthy",
    description: "Active noise cancellation with 40-hour battery life."
  },
  {
    id: "prod-012",
    name: "Whiteboard Marker Assorted (Pack of 4)",
    sku: "STAT-MKR-012",
    category: "Stationery",
    price: 160,
    stock: 85,
    minimumStock: 30,
    maximumStock: 400,
    supplier: "National Paper & Stationery Mart",
    status: "Healthy",
    description: "Low-odor dry wipe markers in Black, Blue, Red, Green."
  },
  {
    id: "prod-013",
    name: "Heavy Duty Paper Shredder (10 Sheets)",
    sku: "OFF-SHR-013",
    category: "Office Supplies",
    price: 4999,
    stock: 5,
    minimumStock: 6,
    maximumStock: 30,
    supplier: "DecoSpace Work Furnishings",
    status: "Low Stock",
    description: "Cross-cut paper and credit card shredder machine."
  },
  {
    id: "prod-014",
    name: "Green Tea Organic Leaves (250g)",
    sku: "FOD-TEA-014",
    category: "Food",
    price: 310,
    stock: 45,
    minimumStock: 20,
    maximumStock: 150,
    supplier: "NatureFresh Agro Products",
    status: "Healthy",
    description: "Darjeeling single-estate whole green tea leaves."
  },
  {
    id: "prod-015",
    name: "Thermal Receipt Paper Roll (80mm x 50m)",
    sku: "STAT-THM-015",
    category: "Stationery",
    price: 45,
    stock: 2,
    minimumStock: 50,
    maximumStock: 600,
    supplier: "National Paper & Stationery Mart",
    status: "Critical",
    description: "BPA-free high sensitivity POS billing printer roll."
  },
  {
    id: "prod-016",
    name: "Polyester Laptop Backpack 15.6 Inch",
    sku: "ACC-BCK-016",
    category: "Accessories",
    price: 1499,
    stock: 38,
    minimumStock: 15,
    maximumStock: 100,
    supplier: "Apex Hardware & Accessories",
    status: "Healthy",
    description: "Water-resistant business commuter bag with USB pass."
  },
  {
    id: "prod-017",
    name: "Microfiber Cleaning Towels (Pack of 5)",
    sku: "HOU-MIC-017",
    category: "Household",
    price: 299,
    stock: 92,
    minimumStock: 30,
    maximumStock: 300,
    supplier: "Apex Hardware & Accessories",
    status: "Healthy",
    description: "Lint-free ultra-absorbent 380 GSM cleaning cloths."
  },
  {
    id: "prod-018",
    name: "Polo Collar Cotton T-Shirt (Navy)",
    sku: "CLO-TSH-018",
    category: "Clothing",
    price: 799,
    stock: 67,
    minimumStock: 25,
    maximumStock: 200,
    supplier: "Vardhman Textiles Ltd",
    status: "Healthy",
    description: "Regular fit pique cotton solid polo t-shirt."
  },
  {
    id: "prod-019",
    name: "Cat6 Gigabit Ethernet Cable (10m)",
    sku: "ELEC-ETH-019",
    category: "Electronics",
    price: 349,
    stock: 41,
    minimumStock: 20,
    maximumStock: 150,
    supplier: "TechZone Infotech Pvt Ltd",
    status: "Healthy",
    description: "Gold plated RJ45 high speed network patch cord."
  },
  {
    id: "prod-020",
    name: "Automatic Hand Sanitizer Dispenser",
    sku: "HOU-SAN-020",
    category: "Household",
    price: 1599,
    stock: 0,
    minimumStock: 10,
    maximumStock: 50,
    supplier: "Apex Hardware & Accessories",
    status: "Out of Stock",
    description: "Touchless infrared wall-mounted liquid dispenser 1000ml."
  },
  {
    id: "prod-021",
    name: "Filter Coffee Blend 80:20 (500g)",
    sku: "FOD-COF-021",
    category: "Food",
    price: 380,
    stock: 58,
    minimumStock: 20,
    maximumStock: 160,
    supplier: "NatureFresh Agro Products",
    status: "Healthy",
    description: "Traditional South Indian chicory infused roasted blend."
  }
];

export const initialSuppliers = [
  {
    id: "sup-001",
    name: "TechZone Infotech Pvt Ltd",
    contact: "Rajesh Sharma",
    email: "rajesh@techzoneinfo.in",
    phone: "+91 98201 44521",
    address: "Lamington Road, Grant Road, Mumbai - 400007",
    productsSupplied: 5,
    totalPurchases: 485000,
    status: "Active"
  },
  {
    id: "sup-002",
    name: "National Paper & Stationery Mart",
    contact: "Suresh Gupta",
    email: "orders@nationalstationery.com",
    phone: "+91 94150 33219",
    address: "Chawri Bazar, Old Delhi - 110006",
    productsSupplied: 4,
    totalPurchases: 198400,
    status: "Active"
  },
  {
    id: "sup-003",
    name: "DecoSpace Work Furnishings",
    contact: "Anand Verma",
    email: "sales@decospace.co.in",
    phone: "+91 99402 77180",
    address: "Koramangala 4th Block, Bengaluru - 560034",
    productsSupplied: 2,
    totalPurchases: 620000,
    status: "Active"
  },
  {
    id: "sup-004",
    name: "Apex Hardware & Accessories",
    contact: "Pooja Mehta",
    email: "contact@apexhardware.in",
    phone: "+91 98791 22401",
    address: "GIDC Industrial Estate, Ahmedabad - 382445",
    productsSupplied: 4,
    totalPurchases: 312000,
    status: "Active"
  },
  {
    id: "sup-005",
    name: "Vardhman Textiles Ltd",
    contact: "Harpreet Singh",
    email: "supply@vardhmantextiles.com",
    phone: "+91 98140 88204",
    address: "Focal Point Industrial Area, Ludhiana - 141010",
    productsSupplied: 2,
    totalPurchases: 275000,
    status: "Active"
  },
  {
    id: "sup-006",
    name: "NatureFresh Agro Products",
    contact: "Kavita Reddy",
    email: "kavita@naturefreshagro.in",
    phone: "+91 90001 55620",
    address: "Banjara Hills Road No. 12, Hyderabad - 500034",
    productsSupplied: 3,
    totalPurchases: 164000,
    status: "Active"
  },
  {
    id: "sup-007",
    name: "SmartElectronics Component Hub",
    contact: "Deepak Joshi",
    email: "deepak@smartelectronix.in",
    phone: "+91 98450 11902",
    address: "SP Road, Electronics Market, Bengaluru - 560002",
    productsSupplied: 1,
    totalPurchases: 142000,
    status: "Active"
  },
  {
    id: "sup-008",
    name: "Prabhat Packaging & Plastics",
    contact: "Manoj Agarwal",
    email: "manoj@prabhatpack.com",
    phone: "+91 93310 99402",
    address: "Strand Road, Burrabazar, Kolkata - 700001",
    productsSupplied: 1,
    totalPurchases: 89000,
    status: "Active"
  },
  {
    id: "sup-009",
    name: "Zenith Office Logistics",
    contact: "Vikram Nair",
    email: "vnair@zenithlogistics.in",
    phone: "+91 98470 66321",
    address: "Willingdon Island, Kochi - 682003",
    productsSupplied: 0,
    totalPurchases: 45000,
    status: "Inactive"
  },
  {
    id: "sup-010",
    name: "Suryodaya Clean Care Supplies",
    contact: "Anita Rao",
    email: "anita@suryodayaclean.com",
    phone: "+91 98860 44102",
    address: "Peenya Industrial Area, Bengaluru - 560058",
    productsSupplied: 1,
    totalPurchases: 96000,
    status: "Active"
  }
];

export const initialSales = [
  { id: "SAL-2026-101", product: "Wireless Optical Mouse M185", productId: "prod-001", quantity: 5, sellingPrice: 699, totalAmount: 3495, date: "2026-09-09T14:30:00Z", customer: "Infosys Campus Store" },
  { id: "SAL-2026-102", product: "Mechanical Gaming Keyboard RGB", productId: "prod-002", quantity: 2, sellingPrice: 2499, totalAmount: 4998, date: "2026-09-09T12:15:00Z", customer: "Apex Tech Lab" },
  { id: "SAL-2026-103", product: "A4 Executive Spiral Notebook (200 Pgs)", productId: "prod-003", quantity: 25, sellingPrice: 180, totalAmount: 4500, date: "2026-09-09T10:45:00Z", customer: "St. Xavier's College" },
  { id: "SAL-2026-104", product: "USB-C Multiport Hub (7-in-1)", productId: "prod-007", quantity: 4, sellingPrice: 1899, totalAmount: 7596, date: "2026-09-08T16:20:00Z", customer: "Reddy Consultancy" },
  { id: "SAL-2026-105", product: "Cotton Formal Work Shirt (Blue)", productId: "prod-008", quantity: 8, sellingPrice: 1299, totalAmount: 10392, date: "2026-09-08T15:00:00Z", customer: "Elite Retailers" },
  { id: "SAL-2026-106", product: "Insulated Stainless Steel Bottle (1L)", productId: "prod-009", quantity: 12, sellingPrice: 649, totalAmount: 7788, date: "2026-09-08T11:10:00Z", customer: "FitLife Gym Stores" },
  { id: "SAL-2026-107", product: "Roasted Almonds & Dry Fruit Pack (500g)", productId: "prod-010", quantity: 10, sellingPrice: 520, totalAmount: 5200, date: "2026-09-07T17:40:00Z", customer: "Gourmet Mart" },
  { id: "SAL-2026-108", product: "Noise-Cancelling Over-Ear Headphones", productId: "prod-011", quantity: 3, sellingPrice: 3499, totalAmount: 10497, date: "2026-09-07T14:25:00Z", customer: "SoundWave Audio" },
  { id: "SAL-2026-109", product: "Whiteboard Marker Assorted (Pack of 4)", productId: "prod-012", quantity: 15, sellingPrice: 160, totalAmount: 2400, date: "2026-09-07T09:30:00Z", customer: "Delhi Public Academy" },
  { id: "SAL-2026-110", product: "Gel Roller Pen 0.7mm (Pack of 10)", productId: "prod-004", quantity: 10, sellingPrice: 250, totalAmount: 2500, date: "2026-09-06T16:50:00Z", customer: "Modern Book Depo" },
  { id: "SAL-2026-111", product: "Polyester Laptop Backpack 15.6 Inch", productId: "prod-016", quantity: 6, sellingPrice: 1499, totalAmount: 8994, date: "2026-09-06T13:10:00Z", customer: "Nexus IT Hub" },
  { id: "SAL-2026-112", product: "Cat6 Gigabit Ethernet Cable (10m)", productId: "prod-019", quantity: 14, sellingPrice: 349, totalAmount: 4886, date: "2026-09-06T11:00:00Z", customer: "Cybernet Solutions" },
  { id: "SAL-2026-113", product: "Filter Coffee Blend 80:20 (500g)", productId: "prod-021", quantity: 18, sellingPrice: 380, totalAmount: 6840, date: "2026-09-05T18:00:00Z", customer: "Cafe Aroma Chain" },
  { id: "SAL-2026-114", product: "Polo Collar Cotton T-Shirt (Navy)", productId: "prod-018", quantity: 12, sellingPrice: 799, totalAmount: 9588, date: "2026-09-05T14:40:00Z", customer: "Urban Trendz" },
  { id: "SAL-2026-115", product: "Microfiber Cleaning Towels (Pack of 5)", productId: "prod-017", quantity: 20, sellingPrice: 299, totalAmount: 5980, date: "2026-09-05T10:15:00Z", customer: "Sparkle Auto Care" },
  { id: "SAL-2026-116", product: "Wireless Optical Mouse M185", productId: "prod-001", quantity: 8, sellingPrice: 699, totalAmount: 5592, date: "2026-09-04T16:15:00Z", customer: "TechWorld Retail" },
  { id: "SAL-2026-117", product: "Mechanical Gaming Keyboard RGB", productId: "prod-002", quantity: 4, sellingPrice: 2499, totalAmount: 9996, date: "2026-09-04T12:00:00Z", customer: "Gamers Arena" },
  { id: "SAL-2026-118", product: "Green Tea Organic Leaves (250g)", productId: "prod-014", quantity: 12, sellingPrice: 310, totalAmount: 3720, date: "2026-09-04T09:45:00Z", customer: "Wellness Organics" },
  { id: "SAL-2026-119", product: "Adjustable Metal Laptop Riser Stand", productId: "prod-006", quantity: 6, sellingPrice: 1199, totalAmount: 7194, date: "2026-09-03T15:30:00Z", customer: "CoWork Spaces" },
  { id: "SAL-2026-120", product: "A4 Executive Spiral Notebook (200 Pgs)", productId: "prod-003", quantity: 50, sellingPrice: 180, totalAmount: 9000, date: "2026-09-03T11:20:00Z", customer: "City Stationery Hub" },
  { id: "SAL-2026-121", product: "USB-C Multiport Hub (7-in-1)", productId: "prod-007", quantity: 5, sellingPrice: 1899, totalAmount: 9495, date: "2026-09-02T16:00:00Z", customer: "Techno Park" },
  { id: "SAL-2026-122", product: "Thermal Receipt Paper Roll (80mm x 50m)", productId: "prod-015", quantity: 40, sellingPrice: 45, totalAmount: 1800, date: "2026-09-02T13:45:00Z", customer: "SuperMart Express" },
  { id: "SAL-2026-123", product: "Cotton Formal Work Shirt (Blue)", productId: "prod-008", quantity: 15, sellingPrice: 1299, totalAmount: 19485, date: "2026-09-02T10:30:00Z", customer: "Corporate Attire" },
  { id: "SAL-2026-124", product: "Noise-Cancelling Over-Ear Headphones", productId: "prod-011", quantity: 2, sellingPrice: 3499, totalAmount: 6998, date: "2026-09-01T17:15:00Z", customer: "Creative Studio" },
  { id: "SAL-2026-125", product: "Roasted Almonds & Dry Fruit Pack (500g)", productId: "prod-010", quantity: 14, sellingPrice: 520, totalAmount: 7280, date: "2026-09-01T14:10:00Z", customer: "NutriStore" },
  { id: "SAL-2026-126", product: "Polyester Laptop Backpack 15.6 Inch", productId: "prod-016", quantity: 8, sellingPrice: 1499, totalAmount: 11992, date: "2026-09-01T11:00:00Z", customer: "Travel Gear Co" },
  { id: "SAL-2026-127", product: "Cat6 Gigabit Ethernet Cable (10m)", productId: "prod-019", quantity: 20, sellingPrice: 349, totalAmount: 6980, date: "2026-08-31T15:40:00Z", customer: "Broadband Fix" },
  { id: "SAL-2026-128", product: "Insulated Stainless Steel Bottle (1L)", productId: "prod-009", quantity: 15, sellingPrice: 649, totalAmount: 9735, date: "2026-08-31T12:20:00Z", customer: "Everest Trek Gear" },
  { id: "SAL-2026-129", product: "Mechanical Gaming Keyboard RGB", productId: "prod-002", quantity: 5, sellingPrice: 2499, totalAmount: 12495, date: "2026-08-30T16:50:00Z", customer: "Pixel Gaming Cafe" },
  { id: "SAL-2026-130", product: "A4 Executive Spiral Notebook (200 Pgs)", productId: "prod-003", quantity: 35, sellingPrice: 180, totalAmount: 6300, date: "2026-08-30T10:15:00Z", customer: "Apex Tutorial Centre" }
];

export const initialPurchases = [
  { id: "PUR-2026-051", supplier: "TechZone Infotech Pvt Ltd", product: "Mechanical Gaming Keyboard RGB", productId: "prod-002", quantity: 25, purchasePrice: 1650, total: 41250, date: "2026-09-08T11:00:00Z", status: "Received" },
  { id: "PUR-2026-052", supplier: "National Paper & Stationery Mart", product: "A4 Executive Spiral Notebook (200 Pgs)", productId: "prod-003", quantity: 100, purchasePrice: 110, total: 11000, date: "2026-09-07T14:30:00Z", status: "Received" },
  { id: "PUR-2026-053", supplier: "Apex Hardware & Accessories", product: "Adjustable Metal Laptop Riser Stand", productId: "prod-006", quantity: 30, purchasePrice: 750, total: 22500, date: "2026-09-06T10:15:00Z", status: "Received" },
  { id: "PUR-2026-054", supplier: "NatureFresh Agro Products", product: "Roasted Almonds & Dry Fruit Pack (500g)", productId: "prod-010", quantity: 40, purchasePrice: 380, total: 15200, date: "2026-09-05T16:00:00Z", status: "Received" },
  { id: "PUR-2026-055", supplier: "Vardhman Textiles Ltd", product: "Cotton Formal Work Shirt (Blue)", productId: "prod-008", quantity: 50, purchasePrice: 820, total: 41000, date: "2026-09-04T09:45:00Z", status: "Received" },
  { id: "PUR-2026-056", supplier: "TechZone Infotech Pvt Ltd", product: "Noise-Cancelling Over-Ear Headphones", productId: "prod-011", quantity: 20, purchasePrice: 2200, total: 44000, date: "2026-09-03T15:20:00Z", status: "Received" },
  { id: "PUR-2026-057", supplier: "National Paper & Stationery Mart", product: "Whiteboard Marker Assorted (Pack of 4)", productId: "prod-012", quantity: 60, purchasePrice: 95, total: 5700, date: "2026-09-02T11:10:00Z", status: "Received" },
  { id: "PUR-2026-058", supplier: "DecoSpace Work Furnishings", product: "Ergonomic Mesh Office Chair", productId: "prod-005", quantity: 10, purchasePrice: 5200, total: 52000, date: "2026-09-01T13:40:00Z", status: "Pending" },
  { id: "PUR-2026-059", supplier: "Apex Hardware & Accessories", product: "Polyester Laptop Backpack 15.6 Inch", productId: "prod-016", quantity: 30, purchasePrice: 920, total: 27600, date: "2026-08-31T10:00:00Z", status: "Received" },
  { id: "PUR-2026-060", supplier: "NatureFresh Agro Products", product: "Green Tea Organic Leaves (250g)", productId: "prod-014", quantity: 50, purchasePrice: 190, total: 9500, date: "2026-08-30T14:15:00Z", status: "Received" },
  { id: "PUR-2026-061", supplier: "TechZone Infotech Pvt Ltd", product: "Wireless Optical Mouse M185", productId: "prod-001", quantity: 40, purchasePrice: 420, total: 16800, date: "2026-08-29T16:30:00Z", status: "Received" },
  { id: "PUR-2026-062", supplier: "National Paper & Stationery Mart", product: "Gel Roller Pen 0.7mm (Pack of 10)", productId: "prod-004", quantity: 50, purchasePrice: 150, total: 7500, date: "2026-08-28T11:45:00Z", status: "Received" },
  { id: "PUR-2026-063", supplier: "Apex Hardware & Accessories", product: "Insulated Stainless Steel Bottle (1L)", productId: "prod-009", quantity: 50, purchasePrice: 390, total: 19500, date: "2026-08-27T10:20:00Z", status: "Received" },
  { id: "PUR-2026-064", supplier: "Vardhman Textiles Ltd", product: "Polo Collar Cotton T-Shirt (Navy)", productId: "prod-018", quantity: 60, purchasePrice: 480, total: 28800, date: "2026-08-26T15:00:00Z", status: "Received" },
  { id: "PUR-2026-065", supplier: "TechZone Infotech Pvt Ltd", product: "Cat6 Gigabit Ethernet Cable (10m)", productId: "prod-019", quantity: 40, purchasePrice: 200, total: 8000, date: "2026-08-25T12:00:00Z", status: "Received" },
  { id: "PUR-2026-066", supplier: "NatureFresh Agro Products", product: "Filter Coffee Blend 80:20 (500g)", productId: "prod-021", quantity: 40, purchasePrice: 240, total: 9600, date: "2026-08-24T09:30:00Z", status: "Received" },
  { id: "PUR-2026-067", supplier: "Apex Hardware & Accessories", product: "Microfiber Cleaning Towels (Pack of 5)", productId: "prod-017", quantity: 80, purchasePrice: 170, total: 13600, date: "2026-08-23T14:40:00Z", status: "Received" },
  { id: "PUR-2026-068", supplier: "TechZone Infotech Pvt Ltd", product: "USB-C Multiport Hub (7-in-1)", productId: "prod-007", quantity: 20, purchasePrice: 1150, total: 23000, date: "2026-08-22T11:15:00Z", status: "Received" },
  { id: "PUR-2026-069", supplier: "DecoSpace Work Furnishings", product: "Heavy Duty Paper Shredder (10 Sheets)", productId: "prod-013", quantity: 6, purchasePrice: 3400, total: 20400, date: "2026-08-21T16:20:00Z", status: "Received" },
  { id: "PUR-2026-070", supplier: "National Paper & Stationery Mart", product: "Thermal Receipt Paper Roll (80mm x 50m)", productId: "prod-015", quantity: 100, purchasePrice: 28, total: 2800, date: "2026-08-20T10:00:00Z", status: "Received" }
];

export const initialMovements = [
  { id: "MOV-1001", date: "2026-09-09T14:30:00Z", product: "Wireless Optical Mouse M185", movementType: "SALE", quantity: -5, previousStock: 13, newStock: 8, reference: "SAL-2026-101", user: "Admin" },
  { id: "MOV-1002", date: "2026-09-09T12:15:00Z", product: "Mechanical Gaming Keyboard RGB", movementType: "SALE", quantity: -2, previousStock: 14, newStock: 12, reference: "SAL-2026-102", user: "Admin" },
  { id: "MOV-1003", date: "2026-09-09T10:45:00Z", product: "A4 Executive Spiral Notebook (200 Pgs)", movementType: "SALE", quantity: -25, previousStock: 170, newStock: 145, reference: "SAL-2026-103", user: "Admin" },
  { id: "MOV-1004", date: "2026-09-08T16:20:00Z", product: "USB-C Multiport Hub (7-in-1)", movementType: "SALE", quantity: -4, previousStock: 13, newStock: 9, reference: "SAL-2026-104", user: "Admin" },
  { id: "MOV-1005", date: "2026-09-08T11:00:00Z", product: "Mechanical Gaming Keyboard RGB", movementType: "PURCHASE", quantity: 25, previousStock: -11, newStock: 14, reference: "PUR-2026-051", user: "Admin" },
  { id: "MOV-1006", date: "2026-09-07T14:30:00Z", product: "A4 Executive Spiral Notebook (200 Pgs)", movementType: "PURCHASE", quantity: 100, previousStock: 70, newStock: 170, reference: "PUR-2026-052", user: "Admin" },
  { id: "MOV-1007", date: "2026-09-07T11:15:00Z", product: "Gel Roller Pen 0.7mm (Pack of 10)", movementType: "ADJUSTMENT", quantity: -3, previousStock: 7, newStock: 4, reference: "Damaged box write-off", user: "Admin" },
  { id: "MOV-1008", date: "2026-09-06T10:15:00Z", product: "Adjustable Metal Laptop Riser Stand", movementType: "PURCHASE", quantity: 30, previousStock: 10, newStock: 40, reference: "PUR-2026-053", user: "Admin" },
  { id: "MOV-1009", date: "2026-09-06T09:30:00Z", product: "Cotton Formal Work Shirt (Blue)", movementType: "RETURN", quantity: 2, previousStock: 50, newStock: 52, reference: "Size replacement customer return", user: "Admin" },
  { id: "MOV-1010", date: "2026-09-05T16:00:00Z", product: "Roasted Almonds & Dry Fruit Pack (500g)", movementType: "PURCHASE", quantity: 40, previousStock: -22, newStock: 18, reference: "PUR-2026-054", user: "Admin" },
  { id: "MOV-1011", date: "2026-09-05T10:15:00Z", product: "Microfiber Cleaning Towels (Pack of 5)", movementType: "SALE", quantity: -20, previousStock: 112, newStock: 92, reference: "SAL-2026-115", user: "Admin" },
  { id: "MOV-1012", date: "2026-09-04T16:15:00Z", product: "Wireless Optical Mouse M185", movementType: "SALE", quantity: -8, previousStock: 21, newStock: 13, reference: "SAL-2026-116", user: "Admin" },
  { id: "MOV-1013", date: "2026-09-04T09:45:00Z", product: "Cotton Formal Work Shirt (Blue)", movementType: "PURCHASE", quantity: 50, previousStock: 8, newStock: 58, reference: "PUR-2026-055", user: "Admin" },
  { id: "MOV-1014", date: "2026-09-03T15:20:00Z", product: "Noise-Cancelling Over-Ear Headphones", movementType: "PURCHASE", quantity: 20, previousStock: 4, newStock: 24, reference: "PUR-2026-056", user: "Admin" },
  { id: "MOV-1015", date: "2026-09-03T11:20:00Z", product: "A4 Executive Spiral Notebook (200 Pgs)", movementType: "SALE", quantity: -50, previousStock: 120, newStock: 70, reference: "SAL-2026-120", user: "Admin" },
  { id: "MOV-1016", date: "2026-09-02T16:00:00Z", product: "USB-C Multiport Hub (7-in-1)", movementType: "SALE", quantity: -5, previousStock: 18, newStock: 13, reference: "SAL-2026-121", user: "Admin" },
  { id: "MOV-1017", date: "2026-09-02T11:10:00Z", product: "Whiteboard Marker Assorted (Pack of 4)", movementType: "PURCHASE", quantity: 60, previousStock: 40, newStock: 100, reference: "PUR-2026-057", user: "Admin" },
  { id: "MOV-1018", date: "2026-09-01T13:40:00Z", product: "Ergonomic Mesh Office Chair", movementType: "PURCHASE", quantity: 0, previousStock: 0, newStock: 0, reference: "Pending shipment PUR-2026-058", user: "Admin" },
  { id: "MOV-1019", date: "2026-09-01T11:00:00Z", product: "Polyester Laptop Backpack 15.6 Inch", movementType: "SALE", quantity: -8, previousStock: 46, newStock: 38, reference: "SAL-2026-126", user: "Admin" },
  { id: "MOV-1020", date: "2026-08-31T10:00:00Z", product: "Polyester Laptop Backpack 15.6 Inch", movementType: "PURCHASE", quantity: 30, previousStock: 24, newStock: 54, reference: "PUR-2026-059", user: "Admin" }
];

export const initialAlerts = [
  {
    id: "alt-001",
    type: "Critical",
    title: "Critical Low Stock",
    message: "Thermal Receipt Paper Roll stock has dropped to 2 units (Minimum: 50). Out of stock risk in billing counters.",
    productId: "prod-015",
    productName: "Thermal Receipt Paper Roll (80mm x 50m)",
    timestamp: "2026-09-09T14:45:00Z",
    action: "Reorder",
    isRead: false
  },
  {
    id: "alt-002",
    type: "Critical",
    title: "Out of Stock Alert",
    message: "Ergonomic Mesh Office Chair is currently out of stock (0 units). Customer orders are on backorder.",
    productId: "prod-005",
    productName: "Ergonomic Mesh Office Chair",
    timestamp: "2026-09-09T12:00:00Z",
    action: "Reorder",
    isRead: false
  },
  {
    id: "alt-003",
    type: "Warning",
    title: "Low Stock Warning",
    message: "Wireless Optical Mouse M185 has 8 units remaining. Velocity analysis indicates 3 days of stock remaining.",
    productId: "prod-001",
    productName: "Wireless Optical Mouse M185",
    timestamp: "2026-09-09T10:30:00Z",
    action: "Reorder",
    isRead: false
  },
  {
    id: "alt-004",
    type: "Warning",
    title: "Low Stock Warning",
    message: "USB-C Multiport Hub (7-in-1) stock is 9 units (Threshold: 20). Supplier lead time is 4 days.",
    productId: "prod-007",
    productName: "USB-C Multiport Hub (7-in-1)",
    timestamp: "2026-09-08T17:15:00Z",
    action: "Reorder",
    isRead: false
  },
  {
    id: "alt-005",
    type: "Warning",
    title: "Low Stock Warning",
    message: "Heavy Duty Paper Shredder stock has reached 5 units (Minimum: 6).",
    productId: "prod-013",
    productName: "Heavy Duty Paper Shredder (10 Sheets)",
    timestamp: "2026-09-08T11:00:00Z",
    action: "Reorder",
    isRead: false
  },
  {
    id: "alt-006",
    type: "Critical",
    title: "Out of Stock Alert",
    message: "Automatic Hand Sanitizer Dispenser is out of stock (0 units).",
    productId: "prod-020",
    productName: "Automatic Hand Sanitizer Dispenser",
    timestamp: "2026-09-07T15:00:00Z",
    action: "Reorder",
    isRead: false
  },
  {
    id: "alt-007",
    type: "Information",
    title: "Slow Moving Inventory",
    message: "Cat6 Gigabit Ethernet Cable turnover rate has decreased by 18% over the past 30 days.",
    productId: "prod-019",
    productName: "Cat6 Gigabit Ethernet Cable (10m)",
    timestamp: "2026-09-07T09:00:00Z",
    action: "View Analytics",
    isRead: true
  },
  {
    id: "alt-008",
    type: "Information",
    title: "Supplier Lead Time Delay",
    message: "DecoSpace Work Furnishings reported an estimated 36-hour delay on dispatch PUR-2026-058.",
    productId: null,
    productName: "DecoSpace Work Furnishings",
    timestamp: "2026-09-06T14:20:00Z",
    action: "Contact Supplier",
    isRead: true
  },
  {
    id: "alt-009",
    type: "Warning",
    title: "Reorder Threshold Approaching",
    message: "Roasted Almonds & Dry Fruit Pack is at 18 units (Minimum: 20). High weekend sales expected.",
    productId: "prod-010",
    productName: "Roasted Almonds & Dry Fruit Pack (500g)",
    timestamp: "2026-09-05T13:00:00Z",
    action: "Reorder",
    isRead: true
  },
  {
    id: "alt-010",
    type: "Information",
    title: "Demand Spike Forecast",
    message: "Predictive ML model detected upcoming surge in A4 Executive Spiral Notebook demand due to college semester start.",
    productId: "prod-003",
    productName: "A4 Executive Spiral Notebook (200 Pgs)",
    timestamp: "2026-09-04T10:00:00Z",
    action: "Review Forecast",
    isRead: true
  }
];

export const smartReorderRecommendations = [
  {
    productId: "prod-002",
    product: "Mechanical Gaming Keyboard RGB",
    currentStock: 12,
    averageDailyDemand: 7,
    predictedDemand: 45,
    recommendedOrder: 33,
    supplier: "TechZone Infotech Pvt Ltd",
    estimatedCost: 54450,
    urgency: "High"
  },
  {
    productId: "prod-001",
    product: "Wireless Optical Mouse M185",
    currentStock: 8,
    averageDailyDemand: 6,
    predictedDemand: 40,
    recommendedOrder: 32,
    supplier: "TechZone Infotech Pvt Ltd",
    estimatedCost: 13440,
    urgency: "High"
  },
  {
    productId: "prod-015",
    product: "Thermal Receipt Paper Roll (80mm x 50m)",
    currentStock: 2,
    averageDailyDemand: 15,
    predictedDemand: 120,
    recommendedOrder: 118,
    supplier: "National Paper & Stationery Mart",
    estimatedCost: 3304,
    urgency: "Critical"
  },
  {
    productId: "prod-007",
    product: "USB-C Multiport Hub (7-in-1)",
    currentStock: 9,
    averageDailyDemand: 4,
    predictedDemand: 30,
    recommendedOrder: 21,
    supplier: "TechZone Infotech Pvt Ltd",
    estimatedCost: 24150,
    urgency: "Medium"
  },
  {
    productId: "prod-005",
    product: "Ergonomic Mesh Office Chair",
    currentStock: 0,
    averageDailyDemand: 2,
    predictedDemand: 15,
    recommendedOrder: 15,
    supplier: "DecoSpace Work Furnishings",
    estimatedCost: 78000,
    urgency: "Critical"
  }
];

export const salesTrend7Days = [
  { date: "03 Sep", revenue: 42350, orders: 12, units: 68 },
  { date: "04 Sep", revenue: 58900, orders: 18, units: 94 },
  { date: "05 Sep", revenue: 51200, orders: 15, units: 82 },
  { date: "06 Sep", revenue: 64800, orders: 20, units: 110 },
  { date: "07 Sep", revenue: 49400, orders: 16, units: 76 },
  { date: "08 Sep", revenue: 73900, orders: 22, units: 124 },
  { date: "09 Sep", revenue: 82450, orders: 26, units: 142 }
];

export const salesByCategory = [
  { category: "Electronics", revenue: 218400, units: 285, percentage: 38 },
  { category: "Stationery", revenue: 98600, units: 540, percentage: 17 },
  { category: "Clothing", revenue: 112000, units: 135, percentage: 20 },
  { category: "Food", revenue: 62400, units: 165, percentage: 11 },
  { category: "Accessories", revenue: 48900, units: 98, percentage: 9 },
  { category: "Household", revenue: 28200, units: 75, percentage: 5 }
];

export const topSellingProducts = [
  { product: "Wireless Optical Mouse M185", unitsSold: 142, revenue: 99258, category: "Electronics", stock: 8 },
  { product: "Mechanical Gaming Keyboard RGB", unitsSold: 118, revenue: 294882, category: "Electronics", stock: 12 },
  { product: "A4 Executive Spiral Notebook", unitsSold: 95, revenue: 17100, category: "Stationery", stock: 145 },
  { product: "Cotton Formal Work Shirt (Blue)", unitsSold: 74, revenue: 96126, category: "Clothing", stock: 52 },
  { product: "Insulated Stainless Steel Bottle", unitsSold: 68, revenue: 44132, category: "Household", stock: 63 }
];

export const monthlyRevenueTrend = [
  { month: "Apr", revenue: 420000, cost: 280000, profit: 140000 },
  { month: "May", revenue: 480000, cost: 310000, profit: 170000 },
  { month: "Jun", revenue: 530000, cost: 350000, profit: 180000 },
  { month: "Jul", revenue: 610000, cost: 390000, profit: 220000 },
  { month: "Aug", revenue: 695000, cost: 440000, profit: 255000 },
  { month: "Sep (Proj)", revenue: 780000, cost: 490000, profit: 290000 }
];

export const supplierPerformanceData = [
  { supplier: "TechZone Infotech", onTimeDelivery: 96, qualityRating: 4.8, totalOrders: 32, spend: 485000 },
  { supplier: "National Paper Mart", onTimeDelivery: 92, qualityRating: 4.6, totalOrders: 28, spend: 198400 },
  { supplier: "DecoSpace Furnishings", onTimeDelivery: 84, qualityRating: 4.5, totalOrders: 14, spend: 620000 },
  { supplier: "Apex Hardware", onTimeDelivery: 95, qualityRating: 4.7, totalOrders: 24, spend: 312000 },
  { supplier: "Vardhman Textiles", onTimeDelivery: 90, qualityRating: 4.4, totalOrders: 18, spend: 275000 },
  { supplier: "NatureFresh Agro", onTimeDelivery: 98, qualityRating: 4.9, totalOrders: 20, spend: 164000 }
];
