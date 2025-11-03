import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handleSendOrderEmail } from "./routes/send-email";
import {
  getOrders,
  getProducts,
  setProducts,
  updateProduct,
  getStaffCredentials,
  setStaffCredentials,
  updateStaffPassword,
  getStaffByUsername,
  markPasswordAsChanged,
} from "./utils/data-manager";
import { hashPassword, verifyPassword } from "./utils/password-utils";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Order and email routes
  app.post("/api/send-order-email", handleSendOrderEmail);

  // Orders API
  app.get("/api/orders", (_req, res) => {
    try {
      const orders = getOrders();
      res.json({ success: true, orders });
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  // Products API
  app.get("/api/products", (_req, res) => {
    try {
      const products = getProducts();
      res.json({ success: true, products });
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.put("/api/products/:id", (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      updateProduct(id, updates);
      res.json({ success: true, message: "Product updated" });
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(500).json({ error: "Failed to update product" });
    }
  });

  app.post("/api/products", (req, res) => {
    try {
      const { products } = req.body;
      if (!Array.isArray(products)) {
        return res.status(400).json({ error: "Products must be an array" });
      }
      setProducts(products);
      res.json({ success: true, message: "Products updated" });
    } catch (error) {
      console.error("Error updating products:", error);
      res.status(500).json({ error: "Failed to update products" });
    }
  });

  // Staff API - Master password setup
  app.post("/api/staff/setup", (req, res) => {
    try {
      const { masterPassword, username, password } = req.body;
      const expectedMaster =
        process.env.VITE_STAFF_PASSWORD || "AdryinsSnacksHR";

      if (masterPassword !== expectedMaster) {
        return res.status(401).json({ error: "Invalid master password" });
      }

      const existingStaff = getStaffByUsername(username);
      if (existingStaff) {
        return res.status(400).json({ error: "Staff member already exists" });
      }

      const credentials = getStaffCredentials();
      credentials.push({
        username,
        passwordHash: hashPassword(password),
        createdAt: new Date().toISOString(),
      });
      setStaffCredentials(credentials);

      res.json({ success: true, message: "Staff account created" });
    } catch (error) {
      console.error("Error setting up staff:", error);
      res.status(500).json({ error: "Failed to setup staff account" });
    }
  });

  // Staff API - Login
  app.post("/api/staff/login", (req, res) => {
    try {
      const { username, password } = req.body;

      const staff = getStaffByUsername(username);
      if (!staff) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      if (!verifyPassword(password, staff.passwordHash)) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Update last login
      updateStaffPassword(username, staff.passwordHash);

      res.json({
        success: true,
        username,
        passwordChanged: staff.passwordChanged !== false,
        message: "Login successful",
      });
    } catch (error) {
      console.error("Error logging in:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  // Staff API - Get all staff
  app.get("/api/staff", (_req, res) => {
    try {
      const staff = getStaffCredentials();
      // Return only usernames, not password hashes
      const staffList = staff.map((s) => ({
        username: s.username,
        createdAt: s.createdAt,
        lastLogin: s.lastLogin,
      }));
      res.json({ success: true, staff: staffList });
    } catch (error) {
      console.error("Error fetching staff:", error);
      res.status(500).json({ error: "Failed to fetch staff" });
    }
  });

  // Staff API - Update password
  app.post("/api/staff/:username/password", (req, res) => {
    try {
      const { username } = req.params;
      const { currentPassword, newPassword } = req.body;

      const staff = getStaffByUsername(username);
      if (!staff) {
        return res.status(404).json({ error: "Staff member not found" });
      }

      if (!verifyPassword(currentPassword, staff.passwordHash)) {
        return res.status(401).json({ error: "Current password is incorrect" });
      }

      updateStaffPassword(username, hashPassword(newPassword));
      markPasswordAsChanged(username);
      res.json({ success: true, message: "Password updated successfully" });
    } catch (error) {
      console.error("Error updating password:", error);
      res.status(500).json({ error: "Failed to update password" });
    }
  });

  return app;
}
