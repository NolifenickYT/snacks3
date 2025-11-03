import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Lock,
  LogOut,
  Eye,
  EyeOff,
  Package,
  TrendingUp,
  Settings,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  paymentMethod: "online" | "in-person";
  timestamp: string;
}

interface Product {
  id: string;
  name: string;
  category: "drinks" | "chips" | "candy";
  price: number;
  image: string;
  description: string;
  details: string;
}

interface Staff {
  username: string;
  createdAt: string;
  lastLogin?: string;
  passwordChanged?: boolean;
}

type AuthStep =
  | "master"
  | "staffSelect"
  | "staffPassword"
  | "forcePasswordChange"
  | "dashboard";

export default function StaffDashboard() {
  const navigate = useNavigate();

  // Auth states
  const [authStep, setAuthStep] = useState<AuthStep>("master");
  const [masterPassword, setMasterPassword] = useState("");
  const [selectedStaff, setSelectedStaff] = useState<string | null>(null);
  const [staffPassword, setStaffPassword] = useState("");
  const [newStaffUsername, setNewStaffUsername] = useState("");
  const [newStaffPassword, setNewStaffPassword] = useState("");
  const [showNewStaffForm, setShowNewStaffForm] = useState(false);

  // Dashboard states
  const [activeTab, setActiveTab] = useState<
    "orders" | "analytics" | "products" | "settings"
  >("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Edit product states
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<Partial<Product>>({});

  // Change password states
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [mustChangePassword, setMustChangePassword] = useState(false);
  const [forceChangeNewPassword, setForceChangeNewPassword] = useState("");
  const [forceChangeConfirmPassword, setForceChangeConfirmPassword] =
    useState("");
  const [showForceNewPassword, setShowForceNewPassword] = useState(false);

  // Load initial data
  useEffect(() => {
    if (authStep === "dashboard") {
      loadDashboardData();
    }
  }, [authStep]);

  // Load orders and products when dashboard is active
  useEffect(() => {
    if (authStep === "dashboard" && activeTab === "orders") {
      loadOrders();
    } else if (authStep === "dashboard" && activeTab === "products") {
      loadProducts();
    }
  }, [authStep, activeTab]);

  // Load staff list when selecting staff
  useEffect(() => {
    if (authStep === "staffSelect") {
      loadStaffList();
    }
  }, [authStep]);

  const loadDashboardData = async () => {
    await Promise.all([loadOrders(), loadProducts(), loadStaffList()]);
  };

  const loadOrders = async () => {
    try {
      const response = await fetch("/api/orders");
      if (response.ok) {
        const data = await response.json();
        setOrders(data.orders || []);
      }
    } catch (err) {
      console.error("Error loading orders:", err);
    }
  };

  const loadProducts = async () => {
    try {
      const response = await fetch("/api/products");
      if (response.ok) {
        const data = await response.json();
        setProducts(data.products || []);
      }
    } catch (err) {
      console.error("Error loading products:", err);
    }
  };

  const loadStaffList = async () => {
    try {
      const response = await fetch("/api/staff");
      if (response.ok) {
        const data = await response.json();
        setStaffList(data.staff || []);
      }
    } catch (err) {
      console.error("Error loading staff:", err);
    }
  };

  const handleMasterPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const expectedPassword =
      import.meta.env.VITE_STAFF_PASSWORD || "AdryinsSnacksHR";

    if (masterPassword === expectedPassword) {
      setMasterPassword("");
      loadStaffList();
      setAuthStep("staffSelect");
    } else {
      setError("Incorrect master password. Please try again.");
      setMasterPassword("");
    }
  };

  const handleCreateNewStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/staff/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          masterPassword:
            import.meta.env.VITE_STAFF_PASSWORD || "AdryinsSnacksHR",
          username: newStaffUsername,
          password: newStaffPassword,
        }),
      });

      if (response.ok) {
        setSuccessMessage(
          `Staff account "${newStaffUsername}" created successfully!`,
        );
        setNewStaffUsername("");
        setNewStaffPassword("");
        setShowNewStaffForm(false);
        await loadStaffList();
      } else {
        const data = await response.json();
        setError(data.error || "Failed to create staff account");
      }
    } catch (err) {
      setError("Error creating staff account");
    } finally {
      setLoading(false);
    }
  };

  const handleStaffSelect = (username: string) => {
    setSelectedStaff(username);
    setStaffPassword("");
    setError("");
    setAuthStep("staffPassword");
  };

  const handleStaffPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/staff/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: selectedStaff,
          password: staffPassword,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setStaffPassword("");
        if (!data.passwordChanged) {
          setMustChangePassword(true);
          setAuthStep("forcePasswordChange");
        } else {
          setAuthStep("dashboard");
        }
      } else {
        setError("Incorrect password. Please try again.");
        setStaffPassword("");
      }
    } catch (err) {
      setError("Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleForcePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (forceChangeNewPassword !== forceChangeConfirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (forceChangeNewPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`/api/staff/${selectedStaff}/password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: staffPassword,
          newPassword: forceChangeNewPassword,
        }),
      });

      if (response.ok) {
        setSuccessMessage(
          "Password changed successfully! Entering dashboard...",
        );
        setForceChangeNewPassword("");
        setForceChangeConfirmPassword("");
        setTimeout(() => {
          setAuthStep("dashboard");
          setMustChangePassword(false);
        }, 1500);
      } else {
        const data = await response.json();
        setError(data.error || "Failed to change password");
      }
    } catch (err) {
      setError("Error changing password");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setAuthStep("master");
    setSelectedStaff(null);
    setMasterPassword("");
    setStaffPassword("");
    setError("");
    setSuccessMessage("");
  };

  const handleUpdateProduct = async (productId: string) => {
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editFormData),
      });

      if (response.ok) {
        setSuccessMessage("Product updated successfully!");
        setEditingProductId(null);
        await loadProducts();
      } else {
        setError("Failed to update product");
      }
    } catch (err) {
      setError("Error updating product");
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`/api/staff/${selectedStaff}/password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });

      if (response.ok) {
        setSuccessMessage("Password changed successfully!");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        const data = await response.json();
        setError(data.error || "Failed to change password");
      }
    } catch (err) {
      setError("Error changing password");
    } finally {
      setLoading(false);
    }
  };

  // Analytics calculations
  const revenueByDate = orders.reduce((acc: Record<string, number>, order) => {
    const date = new Date(order.timestamp).toLocaleDateString();
    acc[date] = (acc[date] || 0) + order.total;
    return acc;
  }, {});

  const revenueChartData = Object.entries(revenueByDate).map(
    ([date, revenue]) => ({
      date,
      revenue: Number(revenue.toFixed(2)),
    }),
  );

  const productOrderCounts = orders.reduce(
    (acc: Record<string, number>, order) => {
      order.items.forEach((item) => {
        acc[item.name] = (acc[item.name] || 0) + item.quantity;
      });
      return acc;
    },
    {},
  );

  const productChartData = Object.entries(productOrderCounts).map(
    ([product, count]) => ({
      product,
      count,
    }),
  );

  const paymentMethodCounts = orders.reduce(
    (acc: Record<string, number>, order) => {
      acc[order.paymentMethod] = (acc[order.paymentMethod] || 0) + 1;
      return acc;
    },
    {},
  );

  const paymentChartData = Object.entries(paymentMethodCounts).map(
    ([method, count]) => ({
      method: method === "in-person" ? "In Person" : "Online",
      count,
    }),
  );

  const customerStats = Object.values(
    orders.reduce(
      (
        acc: Record<string, { name: string; count: number; total: number }>,
        order,
      ) => {
        if (!acc[order.customerEmail]) {
          acc[order.customerEmail] = {
            name: order.customerName,
            count: 0,
            total: 0,
          };
        }
        acc[order.customerEmail].count += 1;
        acc[order.customerEmail].total += order.total;
        return acc;
      },
      {},
    ),
  ).sort((a, b) => b.total - a.total);

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const activeProducts = products.length;
  const staffCount = staffList.length;

  const COLORS = ["#8b5cf6", "#ec4899", "#06b6d4", "#f59e0b"];

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header />

      <div className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-12">
        {authStep === "master" && (
          // Master Password Login
          <div className="max-w-md mx-auto space-y-8">
            <div className="text-center mb-12">
              <Lock className="w-16 h-16 text-gray-400 mx-auto mb-6" />
              <h1 className="text-4xl font-bold text-gray-300 mb-4">
                Staff Dashboard
              </h1>
              <p className="text-gray-400">
                Enter the master password to begin
              </p>
            </div>

            <div className="bg-gray-800 border border-gray-700 rounded-lg p-8">
              <form onSubmit={handleMasterPasswordSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Master Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={masterPassword}
                      onChange={(e) => setMasterPassword(e.target.value)}
                      placeholder="Enter master password"
                      className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-gray-400"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="bg-red-900 border border-red-700 rounded-lg p-4">
                    <p className="text-red-200 text-sm">{error}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-gray-400 hover:bg-gray-300 text-black font-semibold py-2"
                >
                  Continue
                </Button>
              </form>
            </div>
          </div>
        )}

        {authStep === "staffSelect" && (
          // Staff Selection Screen
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-300 mb-4">
                Select Staff Member
              </h1>
              <p className="text-gray-400">Choose your account to continue</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {staffList.map((staff) => (
                <button
                  key={staff.username}
                  onClick={() => handleStaffSelect(staff.username)}
                  className="bg-gray-800 border-2 border-gray-700 hover:border-gray-400 rounded-lg p-6 text-left transition-colors"
                >
                  <p className="text-2xl font-bold text-gray-300 mb-2">
                    {staff.username}
                  </p>
                  <p className="text-gray-400 text-sm">Click to login</p>
                </button>
              ))}
            </div>

            {successMessage && (
              <div className="bg-green-900 border border-green-700 rounded-lg p-4 max-w-md mx-auto">
                <p className="text-green-200 text-sm">{successMessage}</p>
              </div>
            )}

            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 max-w-md mx-auto">
              {!showNewStaffForm ? (
                <Button
                  onClick={() => setShowNewStaffForm(true)}
                  className="w-full bg-gray-400 hover:bg-gray-300 text-black font-semibold py-2"
                >
                  Create New Staff Account
                </Button>
              ) : (
                <form onSubmit={handleCreateNewStaff} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Username
                    </label>
                    <input
                      type="text"
                      value={newStaffUsername}
                      onChange={(e) => setNewStaffUsername(e.target.value)}
                      placeholder="e.g., Adryin"
                      className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      value={newStaffPassword}
                      onChange={(e) => setNewStaffPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400"
                    />
                  </div>

                  {error && (
                    <div className="bg-red-900 border border-red-700 rounded-lg p-4">
                      <p className="text-red-200 text-sm">{error}</p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-gray-400 hover:bg-gray-300 text-black font-semibold py-2"
                    >
                      {loading ? "Creating..." : "Create Account"}
                    </Button>
                    <Button
                      type="button"
                      onClick={() => {
                        setShowNewStaffForm(false);
                        setNewStaffUsername("");
                        setNewStaffPassword("");
                        setError("");
                      }}
                      className="flex-1 bg-gray-700 hover:bg-gray-600 text-gray-300 font-semibold py-2"
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {authStep === "staffPassword" && (
          // Staff Password Login
          <div className="max-w-md mx-auto space-y-8">
            <div className="text-center mb-12">
              <Lock className="w-16 h-16 text-gray-400 mx-auto mb-6" />
              <h1 className="text-4xl font-bold text-gray-300 mb-4">
                Login as {selectedStaff}
              </h1>
              <p className="text-gray-400">Enter your password to continue</p>
            </div>

            <div className="bg-gray-800 border border-gray-700 rounded-lg p-8">
              <form onSubmit={handleStaffPasswordSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={staffPassword}
                      onChange={(e) => setStaffPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-gray-400"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="bg-red-900 border border-red-700 rounded-lg p-4">
                    <p className="text-red-200 text-sm">{error}</p>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-gray-400 hover:bg-gray-300 text-black font-semibold py-2"
                  >
                    {loading ? "Logging in..." : "Login"}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setAuthStep("staffSelect");
                      setSelectedStaff(null);
                      setStaffPassword("");
                      setError("");
                    }}
                    className="flex-1 bg-gray-700 hover:bg-gray-600 text-gray-300 font-semibold py-2"
                  >
                    Back
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {authStep === "forcePasswordChange" && (
          // Force Password Change Screen
          <div className="max-w-md mx-auto space-y-8">
            <div className="text-center mb-12">
              <Lock className="w-16 h-16 text-orange-400 mx-auto mb-6" />
              <h1 className="text-4xl font-bold text-gray-300 mb-4">
                Change Password
              </h1>
              <p className="text-gray-400">
                You must change your password before accessing the dashboard
              </p>
            </div>

            <div className="bg-gray-800 border border-gray-700 rounded-lg p-8">
              <form onSubmit={handleForcePasswordChange} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showForceNewPassword ? "text" : "password"}
                      value={forceChangeNewPassword}
                      onChange={(e) =>
                        setForceChangeNewPassword(e.target.value)
                      }
                      placeholder="Enter new password"
                      className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowForceNewPassword(!showForceNewPassword)
                      }
                      className="absolute right-3 top-2.5 text-gray-400"
                    >
                      {showForceNewPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={forceChangeConfirmPassword}
                    onChange={(e) =>
                      setForceChangeConfirmPassword(e.target.value)
                    }
                    placeholder="Confirm new password"
                    className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>

                {error && (
                  <div className="bg-red-900 border border-red-700 rounded-lg p-4">
                    <p className="text-red-200 text-sm">{error}</p>
                  </div>
                )}

                {successMessage && (
                  <div className="bg-green-900 border border-green-700 rounded-lg p-4">
                    <p className="text-green-200 text-sm">{successMessage}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-orange-600 hover:bg-orange-500 text-white font-semibold py-2"
                >
                  {loading ? "Updating..." : "Set New Password"}
                </Button>
              </form>
            </div>
          </div>
        )}

        {authStep === "dashboard" && (
          // Dashboard Content
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-4xl font-bold text-gray-300 mb-2">
                  Staff Dashboard
                </h1>
                <p className="text-gray-400">
                  Welcome, {selectedStaff}! Manage orders, products, and
                  analytics
                </p>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-gray-600 text-gray-300 hover:bg-gray-800 flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-2 border-b border-gray-700 mb-8">
              {[
                { id: "orders", label: "Orders & Stats", icon: Package },
                { id: "analytics", label: "Analytics", icon: TrendingUp },
                { id: "products", label: "Products", icon: Package },
                { id: "settings", label: "Settings", icon: Settings },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id as any)}
                  className={`flex items-center gap-2 px-4 py-2 border-b-2 transition-colors ${
                    activeTab === id
                      ? "border-gray-400 text-gray-300"
                      : "border-transparent text-gray-500 hover:text-gray-300"
                  }`}
                >
                  <Icon size={20} />
                  {label}
                </button>
              ))}
            </div>

            {/* Messages */}
            {error && (
              <div className="bg-red-900 border border-red-700 rounded-lg p-4">
                <p className="text-red-200">{error}</p>
              </div>
            )}
            {successMessage && (
              <div className="bg-green-900 border border-green-700 rounded-lg p-4">
                <p className="text-green-200">{successMessage}</p>
              </div>
            )}

            {/* Orders & Stats Tab */}
            {activeTab === "orders" && (
              <div className="space-y-8">
                {/* Quick Stats */}
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-300 mb-6">
                    Quick Stats
                  </h2>
                  <div className="grid md:grid-cols-4 gap-4">
                    <div className="bg-gray-900 rounded-lg p-4 text-center">
                      <p className="text-gray-400 text-sm mb-2">Total Orders</p>
                      <p className="text-3xl font-bold text-gray-300">
                        {totalOrders}
                      </p>
                    </div>
                    <div className="bg-gray-900 rounded-lg p-4 text-center">
                      <p className="text-gray-400 text-sm mb-2">
                        Total Revenue
                      </p>
                      <p className="text-3xl font-bold text-gray-300">
                        ${totalRevenue.toFixed(2)}
                      </p>
                    </div>
                    <div className="bg-gray-900 rounded-lg p-4 text-center">
                      <p className="text-gray-400 text-sm mb-2">
                        Active Products
                      </p>
                      <p className="text-3xl font-bold text-gray-300">
                        {activeProducts}
                      </p>
                    </div>
                    <div className="bg-gray-900 rounded-lg p-4 text-center">
                      <p className="text-gray-400 text-sm mb-2">
                        Staff Members
                      </p>
                      <p className="text-3xl font-bold text-gray-300">
                        {staffCount}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-300 mb-6">
                    Recent Orders
                  </h2>
                  {orders.length === 0 ? (
                    <p className="text-gray-400">No orders yet</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-700">
                            <th className="text-left py-3 px-4 text-gray-400 font-semibold">
                              Customer
                            </th>
                            <th className="text-left py-3 px-4 text-gray-400 font-semibold">
                              Email
                            </th>
                            <th className="text-right py-3 px-4 text-gray-400 font-semibold">
                              Amount
                            </th>
                            <th className="text-left py-3 px-4 text-gray-400 font-semibold">
                              Payment
                            </th>
                            <th className="text-left py-3 px-4 text-gray-400 font-semibold">
                              Date
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {orders
                            .sort(
                              (a, b) =>
                                new Date(b.timestamp).getTime() -
                                new Date(a.timestamp).getTime(),
                            )
                            .slice(0, 10)
                            .map((order) => (
                              <tr
                                key={order.id}
                                className="border-b border-gray-700 hover:bg-gray-700"
                              >
                                <td className="py-3 px-4 text-gray-300">
                                  {order.customerName}
                                </td>
                                <td className="py-3 px-4 text-gray-300">
                                  {order.customerEmail}
                                </td>
                                <td className="py-3 px-4 text-right text-gray-300">
                                  ${order.total.toFixed(2)}
                                </td>
                                <td className="py-3 px-4 text-gray-300">
                                  <span
                                    className={`px-3 py-1 rounded text-xs font-semibold ${
                                      order.paymentMethod === "online"
                                        ? "bg-blue-900 text-blue-200"
                                        : "bg-purple-900 text-purple-200"
                                    }`}
                                  >
                                    {order.paymentMethod === "online"
                                      ? "Online"
                                      : "In-Person"}
                                  </span>
                                </td>
                                <td className="py-3 px-4 text-gray-300">
                                  {new Date(
                                    order.timestamp,
                                  ).toLocaleDateString()}
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Customer Statistics */}
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-300 mb-6">
                    Top Customers
                  </h2>
                  {customerStats.length === 0 ? (
                    <p className="text-gray-400">No customer data yet</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-700">
                            <th className="text-left py-3 px-4 text-gray-400 font-semibold">
                              Customer Name
                            </th>
                            <th className="text-right py-3 px-4 text-gray-400 font-semibold">
                              Orders
                            </th>
                            <th className="text-right py-3 px-4 text-gray-400 font-semibold">
                              Total Spent
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {customerStats.map((customer) => (
                            <tr
                              key={customer.name}
                              className="border-b border-gray-700 hover:bg-gray-700"
                            >
                              <td className="py-3 px-4 text-gray-300">
                                {customer.name}
                              </td>
                              <td className="py-3 px-4 text-right text-gray-300">
                                {customer.count}
                              </td>
                              <td className="py-3 px-4 text-right text-gray-300">
                                ${customer.total.toFixed(2)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === "analytics" && (
              <div className="space-y-8">
                {/* Revenue Over Time */}
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-300 mb-6">
                    Revenue Over Time
                  </h2>
                  {revenueChartData.length === 0 ? (
                    <p className="text-gray-400 text-center py-8">
                      No revenue data yet
                    </p>
                  ) : (
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={revenueChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                        <XAxis dataKey="date" stroke="#999" />
                        <YAxis stroke="#999" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1f2937",
                            border: "1px solid #444",
                          }}
                          labelStyle={{ color: "#ddd" }}
                        />
                        <Line
                          type="monotone"
                          dataKey="revenue"
                          stroke="#8b5cf6"
                          strokeWidth={2}
                          dot={{ fill: "#8b5cf6" }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </div>

                {/* Product Orders */}
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-300 mb-6">
                    Products Ordered
                  </h2>
                  {productChartData.length === 0 ? (
                    <p className="text-gray-400 text-center py-8">
                      No product data yet
                    </p>
                  ) : (
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={productChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                        <XAxis dataKey="product" stroke="#999" />
                        <YAxis stroke="#999" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1f2937",
                            border: "1px solid #444",
                          }}
                          labelStyle={{ color: "#ddd" }}
                        />
                        <Bar dataKey="count" fill="#8b5cf6" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>

                {/* Payment Methods */}
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-300 mb-6">
                    Orders by Payment Method
                  </h2>
                  {paymentChartData.length === 0 ? (
                    <p className="text-gray-400 text-center py-8">
                      No payment data yet
                    </p>
                  ) : (
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={paymentChartData}
                          dataKey="count"
                          nameKey="method"
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          label
                        >
                          {paymentChartData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1f2937",
                            border: "1px solid #444",
                          }}
                          labelStyle={{ color: "#ddd" }}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            )}

            {/* Products Tab */}
            {activeTab === "products" && (
              <div className="space-y-8">
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-300 mb-6">
                    Manage Products
                  </h2>
                  {products.length === 0 ? (
                    <p className="text-gray-400">No products found</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-700">
                            <th className="text-left py-3 px-4 text-gray-400 font-semibold">
                              Name
                            </th>
                            <th className="text-left py-3 px-4 text-gray-400 font-semibold">
                              Category
                            </th>
                            <th className="text-right py-3 px-4 text-gray-400 font-semibold">
                              Price
                            </th>
                            <th className="text-center py-3 px-4 text-gray-400 font-semibold">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {products.map((product) => (
                            <tr
                              key={product.id}
                              className="border-b border-gray-700 hover:bg-gray-700"
                            >
                              {editingProductId === product.id ? (
                                <>
                                  <td className="py-3 px-4">
                                    <input
                                      type="text"
                                      value={editFormData.name || ""}
                                      onChange={(e) =>
                                        setEditFormData({
                                          ...editFormData,
                                          name: e.target.value,
                                        })
                                      }
                                      className="w-full px-2 py-1 bg-gray-700 border border-gray-600 rounded text-gray-300"
                                    />
                                  </td>
                                  <td className="py-3 px-4">
                                    <select
                                      value={
                                        editFormData.category ||
                                        product.category
                                      }
                                      onChange={(e) =>
                                        setEditFormData({
                                          ...editFormData,
                                          category: e.target.value as any,
                                        })
                                      }
                                      className="w-full px-2 py-1 bg-gray-700 border border-gray-600 rounded text-gray-300"
                                    >
                                      <option value="drinks">Drinks</option>
                                      <option value="chips">Chips</option>
                                      <option value="candy">Candy</option>
                                    </select>
                                  </td>
                                  <td className="py-3 px-4 text-right">
                                    <input
                                      type="number"
                                      step="0.01"
                                      value={editFormData.price || 0}
                                      onChange={(e) =>
                                        setEditFormData({
                                          ...editFormData,
                                          price: parseFloat(e.target.value),
                                        })
                                      }
                                      className="w-full px-2 py-1 bg-gray-700 border border-gray-600 rounded text-gray-300"
                                    />
                                  </td>
                                  <td className="py-3 px-4 text-center">
                                    <div className="flex gap-2 justify-center">
                                      <Button
                                        onClick={() =>
                                          handleUpdateProduct(product.id)
                                        }
                                        disabled={loading}
                                        className="bg-green-700 hover:bg-green-600 text-white px-3 py-1 text-xs"
                                      >
                                        Save
                                      </Button>
                                      <Button
                                        onClick={() => {
                                          setEditingProductId(null);
                                          setEditFormData({});
                                        }}
                                        className="bg-gray-700 hover:bg-gray-600 text-gray-300 px-3 py-1 text-xs"
                                      >
                                        Cancel
                                      </Button>
                                    </div>
                                  </td>
                                </>
                              ) : (
                                <>
                                  <td className="py-3 px-4 text-gray-300">
                                    {product.name}
                                  </td>
                                  <td className="py-3 px-4 text-gray-300 capitalize">
                                    {product.category}
                                  </td>
                                  <td className="py-3 px-4 text-right text-gray-300">
                                    ${product.price.toFixed(2)}
                                  </td>
                                  <td className="py-3 px-4 text-center">
                                    <Button
                                      onClick={() => {
                                        setEditingProductId(product.id);
                                        setEditFormData({
                                          name: product.name,
                                          category: product.category,
                                          price: product.price,
                                        });
                                      }}
                                      className="bg-gray-700 hover:bg-gray-600 text-gray-300 px-3 py-1 text-xs"
                                    >
                                      Edit
                                    </Button>
                                  </td>
                                </>
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="space-y-8">
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 max-w-2xl">
                  <h2 className="text-2xl font-bold text-gray-300 mb-6">
                    Change Password
                  </h2>

                  <form onSubmit={handleChangePassword} className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          type={showCurrentPassword ? "text" : "password"}
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="Enter current password"
                          className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 pr-10"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowCurrentPassword(!showCurrentPassword)
                          }
                          className="absolute right-3 top-2.5 text-gray-400"
                        >
                          {showCurrentPassword ? (
                            <EyeOff size={20} />
                          ) : (
                            <Eye size={20} />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        New Password
                      </label>
                      <div className="relative">
                        <input
                          type={showNewPassword ? "text" : "password"}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Enter new password"
                          className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3 top-2.5 text-gray-400"
                        >
                          {showNewPassword ? (
                            <EyeOff size={20} />
                          ) : (
                            <Eye size={20} />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm new password"
                        className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400"
                      />
                    </div>

                    {error && (
                      <div className="bg-red-900 border border-red-700 rounded-lg p-4">
                        <p className="text-red-200 text-sm">{error}</p>
                      </div>
                    )}

                    {successMessage && (
                      <div className="bg-green-900 border border-green-700 rounded-lg p-4">
                        <p className="text-green-200 text-sm">
                          {successMessage}
                        </p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gray-400 hover:bg-gray-300 text-black font-semibold py-2"
                    >
                      {loading ? "Updating..." : "Update Password"}
                    </Button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
