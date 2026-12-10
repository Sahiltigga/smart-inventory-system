export const APP_NAME = "Smart Inventory Analytics";
export const APP_TAGLINE = "Manage inventory. Understand data. Make smarter decisions.";

export const PRODUCT_CATEGORIES = [
  "Electronics",
  "Stationery",
  "Clothing",
  "Food",
  "Accessories",
  "Household",
  "Office Supplies"
];

export const STOCK_STATUS = {
  HEALTHY: "Healthy",
  LOW_STOCK: "Low Stock",
  CRITICAL: "Critical",
  OUT_OF_STOCK: "Out of Stock"
};

export const MOVEMENT_TYPES = {
  PURCHASE: "PURCHASE",
  SALE: "SALE",
  ADJUSTMENT: "ADJUSTMENT",
  RETURN: "RETURN"
};

export const ALERT_LEVELS = {
  CRITICAL: "Critical",
  WARNING: "Warning",
  INFO: "Information"
};

export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
