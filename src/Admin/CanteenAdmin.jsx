"use client"

import { useState } from "react"
import { User, MapPin, Phone, Package, DollarSign, Home } from "lucide-react"

import { useNavigate } from 'react-router-dom';

// Main Vendor Dashboard App
const FoodVendorDashboard = () => {

    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/"); // 
    };
    const [currentPage, setCurrentPage] = useState("orders")
    const [orders, setOrders] = useState([
        {
            id: "DSCE123456",
            customerName: "Rahul Sharma",
            studentId: "4NM21CS001",
            phone: "+91 9876543210",
            email: "rahul@dsce.edu.in",
            items: [
                { name: "Fresh Orange Juice", quantity: 2, price: 45, category: "Fresh Fruit Juices" },
                { name: "Samosa Chat", quantity: 1, price: 60, category: "Snacks and Chats" },
            ],
            subtotal: 150,
            tax: 8,
            total: 158,
            status: "pending",
            orderTime: "2025-01-31T10:30:00",
            estimatedTime: 15,
        },
        {
            id: "DSCE123457",
            customerName: "Priya Patel",
            studentId: "4NM21CS002",
            phone: "+91 8765432109",
            email: "priya@dsce.edu.in",
            items: [
                { name: "Mango Smoothie", quantity: 1, price: 70, category: "Smoothies & Shakes" },
                { name: "Veg Fried Rice Combo", quantity: 1, price: 170, category: "Chinese Food" },
            ],
            subtotal: 240,
            tax: 12,
            total: 252,
            status: "preparing",
            orderTime: "2025-01-31T10:25:00",
            estimatedTime: 8,
        },
        {
            id: "DSCE123458",
            customerName: "Amit Kumar",
            studentId: "4NM21CS003",
            phone: "+91 7654321098",
            email: "amit@dsce.edu.in",
            items: [
                { name: "Filter Coffee", quantity: 3, price: 30, category: "Hot & Cold Beverages" },
                { name: "Pav Bhaji", quantity: 2, price: 80, category: "Snacks and Chats" },
            ],
            subtotal: 250,
            tax: 13,
            total: 263,
            status: "ready",
            orderTime: "2025-01-31T10:20:00",
            estimatedTime: 0,
        },
        {
            id: "DSCE123459",
            customerName: "Sneha Reddy",
            studentId: "4NM21CS004",
            phone: "+91 6543210987",
            email: "sneha@dsce.edu.in",
            items: [{ name: "Chocolate Milkshake", quantity: 1, price: 80, category: "Smoothies & Shakes" }],
            subtotal: 80,
            tax: 4,
            total: 84,
            status: "completed",
            orderTime: "2025-01-31T10:15:00",
            estimatedTime: 0,
        },
    ])

    const [vendorInfo] = useState({
        name: "DSCE Food Court Vendor",
        stall: "Stall A1",
        phone: "+91 9988776655",
        email: "vendor@dsce.edu.in",
    })

    const updateOrderStatus = (orderId, newStatus) => {
        setOrders((prev) =>
            prev.map((order) =>
                order.id === orderId
                    ? { ...order, status: newStatus, estimatedTime: newStatus === "ready" ? 0 : order.estimatedTime }
                    : order,
            ),
        )
    }

    const updateEstimatedTime = (orderId, time) => {
        setOrders((prev) => prev.map((order) => (order.id === orderId ? { ...order, estimatedTime: time } : order)))
    }

    const getOrderStats = () => {
        const stats = {
            pending: orders.filter((o) => o.status === "pending").length,
            preparing: orders.filter((o) => o.status === "preparing").length,
            ready: orders.filter((o) => o.status === "ready").length,
            completed: orders.filter((o) => o.status === "completed").length,
            totalRevenue: orders.filter((o) => o.status === "completed").reduce((sum, o) => sum + o.total, 0),
        }
        return stats
    }

    return (
        <>
            {currentPage === "orders" && (
                <OrdersPage
                    orders={orders}
                    vendorInfo={vendorInfo}
                    updateOrderStatus={updateOrderStatus}
                    updateEstimatedTime={updateEstimatedTime}
                    getOrderStats={getOrderStats}
                    setCurrentPage={setCurrentPage}
                />
            )}
        </>
    )
}

// Orders Management Page
const OrdersPage = ({ orders, vendorInfo, updateOrderStatus, updateEstimatedTime, getOrderStats, setCurrentPage }) => {
    const [selectedFilter, setSelectedFilter] = useState("all")
    const [selectedOrder, setSelectedOrder] = useState(null)
    const [showNotification, setShowNotification] = useState(false)
    const [notificationMessage, setNotificationMessage] = useState("")

    const stats = getOrderStats()

    // Filter orders by status - treating pending, preparing, ready as "received" and completed as "delivered"
    const receivedOrders = orders.filter((order) => ["pending", "preparing", "ready"].includes(order.status))
    const deliveredOrders = orders.filter((order) => order.status === "completed")

    const getStatusColor = (status) => {
        switch (status) {
            case "pending":
                return "#f59e0b"
            case "preparing":
                return "#3b82f6"
            case "ready":
                return "#10b981"
            case "completed":
                return "#6b7280"
            default:
                return "#6b7280"
        }
    }

    const getStatusIcon = (status) => {
        switch (status) {
            case "pending":
                return "⏳"
            case "preparing":
                return "👨‍🍳"
            case "ready":
                return "✅"
            case "completed":
                return "📦"
            default:
                return "📋"
        }
    }

    const handleStatusUpdate = (orderId, newStatus) => {
        updateOrderStatus(orderId, newStatus)
        setNotificationMessage(`Order ${orderId} marked as ${newStatus}`)
        setShowNotification(true)
        setTimeout(() => setShowNotification(false), 3000)
    }

    const formatTime = (timeString) => {
        return new Date(timeString).toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
        })
    }

    const getTimeAgo = (timeString) => {
        const now = new Date()
        const orderTime = new Date(timeString)
        const diffMs = now - orderTime
        const diffMins = Math.floor(diffMs / 60000)

        if (diffMins < 1) return "Just now"
        if (diffMins < 60) return `${diffMins}m ago`
        const diffHours = Math.floor(diffMins / 60)
        return `${diffHours}h ${diffMins % 60}m ago`
    }

    const OrderCard = ({ order, showDeliverButton = false, showRevertButton = false }) => (
        <div
            style={{
                background: "rgba(30, 41, 59, 0.8)",
                backdropFilter: "blur(12px)",
                borderRadius: "1rem",
                padding: "1.5rem",
                border: "1px solid #475569",
                marginBottom: "1.5rem",
                transition: "all 0.3s ease",
            }}
        >
            <div className="order-header">
                <div>
                    <div className="order-id">Order #{order.id}</div>
                    <div className="order-time">
                        {formatTime(order.orderTime)} • {getTimeAgo(order.orderTime)}
                    </div>
                </div>
                <div
                    className="order-status"
                    style={{
                        backgroundColor: getStatusColor(order.status),
                        color: "white",
                    }}
                >
                    {getStatusIcon(order.status)} {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </div>
            </div>

            <div className="customer-info">
                <User size={16} />
                <span>{order.customerName}</span>
                <span>({order.studentId})</span>
                <Phone size={14} />
                <span>{order.phone}</span>
            </div>

            <div className="order-items">
                <h4 style={{ color: "#60a5fa", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Package size={16} /> Order Items ({order.items.length})
                </h4>
                {order.items.map((item, index) => (
                    <div key={index} className="item-row">
                        <div>
                            <div className="item-name">
                                {item.quantity}x {item.name}
                            </div>
                            <div className="item-quantity" style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                                {item.category}
                            </div>
                        </div>
                        <div className="item-price">₹{item.price * item.quantity}/-</div>
                    </div>
                ))}
            </div>

            <div className="order-summary">
                <div>
                    <div className="summary-label">Subtotal: ₹{order.subtotal}/-</div>
                    <div className="summary-label">Tax: ₹{order.tax}/-</div>
                </div>
                <div>
                    <div className="summary-value">Total: ₹{order.total}/-</div>
                </div>
            </div>

            <div className="order-actions">
                {showDeliverButton && (
                    <button
                        className="action-button"
                        onClick={() => handleStatusUpdate(order.id, "completed")}
                        style={{ background: "linear-gradient(135deg, #10b981, #059669)" }}
                    >
                        Mark as Delivered ✅
                    </button>
                )}
                {showRevertButton && (
                    <button
                        className="action-button secondary"
                        onClick={() => handleStatusUpdate(order.id, "pending")}
                        style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}
                    >
                        Mark as Pending ⏳
                    </button>
                )}
            </div>
        </div>
    )

    return (
        <>
            <style>{`
        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f172a, #1e293b);
          font-family: system-ui, -apple-system, sans-serif;
          color: white;
        }
        .header {
          background: linear-gradient(135deg, #3b82f6, #10b981);
          padding: 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          position: sticky;
          top: 0;
          z-index: 50;
        }
        .header-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .vendor-icon {
          font-size: 2rem;
        }
        .vendor-info h1 {
          font-size: 1.5rem;
          font-weight: bold;
          margin: 0;
          color: white;
        }
        .vendor-info p {
          font-size: 0.9rem;
          color: rgba(255,255,255,0.8);
          margin: 0;
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .nav-button {
          background: rgba(255,255,255,0.2);
          border: none;
          border-radius: 0.5rem;
          padding: 0.5rem 1rem;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.9rem;
        }
        .nav-button:hover, .nav-button.active {
          background: rgba(255,255,255,0.3);
        }
        .notification {
          position: fixed;
          top: 100px;
          right: 20px;
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          padding: 1rem 2rem;
          border-radius: 0.5rem;
          box-shadow: 0 8px 25px rgba(16,185,129,0.4);
          z-index: 100;
          opacity: ${showNotification ? 1 : 0};
          visibility: ${showNotification ? "visible" : "hidden"};
          transition: all 0.3s ease;
          transform: translateX(${showNotification ? 0 : 100}%);
        }
        .main-content {
          padding: 2rem;
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
          grid-column: 1 / -1;
        }
        .stat-card {
          background: rgba(30,41,59,0.8);
          backdrop-filter: blur(12px);
          border-radius: 1rem;
          padding: 1.5rem;
          border: 1px solid #475569;
          text-align: center;
          transition: all 0.3s ease;
        }
        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(59,130,246,0.15);
        }
        .stat-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }
        .stat-number {
          font-size: 2rem;
          font-weight: bold;
          color: #60a5fa;
          margin-bottom: 0.25rem;
        }
        .stat-label {
          color: #cbd5e1;
          font-size: 0.9rem;
        }
        .section-container {
          background: rgba(30,41,59,0.8);
          backdrop-filter: blur(12px);
          border-radius: 1rem;
          border: 1px solid #475569;
          padding: 2rem;
          height: fit-content;
        }
        .section-title {
          color: #60a5fa;
          fontSize: 1.5rem;
          fontWeight: bold;
          marginBottom: 1.5rem;
          display: flex;
          alignItems: center;
          gap: 0.5rem;
        }
        .order-card {
          background: rgba(30,41,59,0.8);
          backdrop-filter: blur(12px);
          border-radius: 1rem;
          padding: 1.5rem;
          border: 1px solid #475569;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          transition: all 0.3s ease;
        }
        .order-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(59,130,246,0.15);
        }
        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #475569;
          padding-bottom: 1rem;
        }
        .order-id {
          font-size: 1.1rem;
          font-weight: bold;
          color: #60a5fa;
        }
        .order-time {
          font-size: 0.9rem;
          color: #cbd5e1;
        }
        .order-status {
          padding: 0.4rem 0.8rem;
          border-radius: 0.75rem;
          font-weight: bold;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }
        .customer-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.95rem;
          color: #e2e8f0;
        }
        .customer-info span {
          color: #cbd5e1;
        }
        .order-items {
          background: rgba(15,23,42,0.6);
          border-radius: 0.75rem;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .item-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.9rem;
        }
        .item-name {
          font-weight: 500;
          color: white;
        }
        .item-quantity {
          color: #cbd5e1;
        }
        .item-price {
          font-weight: bold;
          color: #10b981;
        }
        .order-summary {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px dashed #475569;
        }
        .summary-label {
          font-size: 1rem;
          color: #cbd5e1;
        }
        .summary-value {
          font-size: 1.2rem;
          font-weight: bold;
          color: white;
        }
        .order-actions {
          display: flex;
          gap: 0.75rem;
          justify-content: flex-end;
          padding-top: 1rem;
          border-top: 1px solid #475569;
        }
        .action-button {
          background: #3b82f6;
          border: none;
          border-radius: 0.5rem;
          padding: 0.6rem 1rem;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.9rem;
          font-weight: 500;
        }
        .action-button.secondary {
          background: #6b7280;
        }
        .action-button:hover {
          opacity: 0.9;
          transform: translateY(-2px);
          box-shadow: 0 4px 10px rgba(59,130,246,0.3);
        }
        .action-button.secondary:hover {
          box-shadow: 0 4px 10px rgba(107,114,128,0.3);
        }
        .empty-state {
          text-align: center;
          padding: 3rem;
          color: #94a3b8;
        }
        .empty-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
        }
        .empty-text {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
        }
        @media (max-width: 768px) {
          .main-content {
            grid-template-columns: 1fr;
            gap: 1rem;
            padding: 1rem;
          }
          .header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
          .header-actions {
            width: 100%;
            justify-content: space-around;
          }
          .stats-grid {
            grid-template-columns: 1fr;
          }
          .order-actions {
            flex-direction: column;
          }
        }
      `}</style>
            <div className="container">
                <div className="notification">{notificationMessage}</div>
                <header className="header">
                    <div className="header-left">
                        <span className="vendor-icon">🏪</span>
                        <div className="vendor-info">
                            <h1>{vendorInfo.name}</h1>
                            <p>{vendorInfo.stall} • Order Management</p>
                        </div>
                    </div>
                    <div className="header-actions">
                        <button className="nav-button active" onClick={() => setCurrentPage("orders")}>
                            📋 Orders
                        </button>
                        <button className="nav-button" onClick={() => setCurrentPage("analytics")}>
                            📊 Analytics
                        </button>
                    </div>
                </header>
                <div className="main-content">
                    {/* Stats Cards */}
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon">📦</div>
                            <div className="stat-number">{orders.length}</div>
                            <div className="stat-label">Total Orders</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">💰</div>
                            <div className="stat-number">₹{stats.totalRevenue}</div>
                            <div className="stat-label">Revenue Today</div>
                        </div>
                    </div>

                    {/* Orders Received Section */}
                    <div className="section-container">
                        <h2
                            style={{
                                color: "#60a5fa",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                marginBottom: "1.5rem",
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                            }}
                        >
                            📋 Orders Received ({receivedOrders.length})
                        </h2>
                        {receivedOrders.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon">📋</div>
                                <div className="empty-text">No Pending Orders</div>
                                <p>New orders will appear here when placed</p>
                            </div>
                        ) : (
                            receivedOrders.map((order) => <OrderCard key={order.id} order={order} showDeliverButton={true} />)
                        )}
                    </div>

                    {/* Orders Delivered Section */}
                    <div className="section-container">
                        <h2
                            style={{
                                color: "#60a5fa",
                                fontSize: "1.5rem",
                                fontWeight: "bold",
                                marginBottom: "1.5rem",
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                            }}
                        >
                            ✅ Orders Delivered ({deliveredOrders.length})
                        </h2>
                        {deliveredOrders.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon">✅</div>
                                <div className="empty-text">No Delivered Orders</div>
                                <p>Completed orders will appear here</p>
                            </div>
                        ) : (
                            deliveredOrders.map((order) => <OrderCard key={order.id} order={order} showRevertButton={true} />)
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

const DSCECanteenAdminDashboard = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([
        {
            id: "DSCE001234",
            customerName: "Rahul Sharma",
            customerType: "Student",
            studentId: "1DS21CS089",
            phone: "+91 9876543210",
            email: "rahul.sharma@dsce.edu.in",
            location: "Computer Science Block - Room 301",
            items: [
                {
                    id: 1,
                    name: "Traditional Thali",
                    description: "Rice + Sambar + Rasam + 2 Vegetables + Curd + Pickle + Papad",
                    quantity: 1,
                    price: 150,
                    category: "South Indian Meals",
                },
                {
                    id: 24,
                    name: "Filter Coffee",
                    description: "South Indian Filter Coffee + Milk + Sugar",
                    quantity: 2,
                    price: 30,
                    category: "Drinks and Beverages",
                },
            ],
            subtotal: 210,
            tax: 11,
            total: 221,
            orderTime: "2025-01-31 11:30 AM",
            status: "placed",
            paymentMethod: "UPI",
        },
        {
            id: "DSCE001235",
            customerName: "Dr. Priya Kumar",
            customerType: "Teacher",
            studentId: "FACULTY_CS_015",
            phone: "+91 9876543211",
            email: "priya.kumar@dsce.edu.in",
            location: "Faculty Room - Computer Science Department",
            items: [
                {
                    id: 7,
                    name: "Paneer Butter Masala Combo",
                    description: "Paneer Butter Masala + 3 Roti + Rice + Dal + Salad",
                    quantity: 1,
                    price: 180,
                    category: "North Indian Meals",
                },
                {
                    id: 23,
                    name: "Mango Lassi",
                    description: "Fresh Mango Pulp + Yogurt + Sugar + Cardamom + Ice",
                    quantity: 1,
                    price: 60,
                    category: "Drinks and Beverages",
                },
            ],
            subtotal: 240,
            tax: 12,
            total: 252,
            status: "placed",
            paymentMethod: "Card",
        },
        {
            id: "DSCE001236",
            customerName: "Ananya Rao",
            customerType: "Student",
            studentId: "1DS21EC045",
            phone: "+91 9876543212",
            email: "ananya.rao@dsce.edu.in",
            location: "Electronics Block - Lab 205",
            items: [
                {
                    id: 12,
                    name: "Veg Fried Rice Combo",
                    description: "Veg Fried Rice + Manchurian + Spring Roll + Soup",
                    quantity: 1,
                    price: 170,
                    category: "Chinese Food",
                },
                {
                    id: 22,
                    name: "Fresh Lime Soda",
                    description: "Fresh Lime + Soda + Mint + Salt/Sugar + Ice",
                    quantity: 1,
                    price: 40,
                    category: "Drinks and Beverages",
                },
            ],
            subtotal: 210,
            tax: 11,
            total: 221,
            orderTime: "2025-01-31 09:45 AM",
            status: "delivered",
            paymentMethod: "UPI",
        },
        {
            id: "DSCE001237",
            customerName: "Vikram Singh",
            customerType: "Student",
            studentId: "1DS21ME078",
            phone: "+91 9876543213",
            email: "vikram.singh@dsce.edu.in",
            location: "Mechanical Block - Workshop Area",
            items: [
                {
                    id: 18,
                    name: "Pav Bhaji",
                    description: "2 Pav + Bhaji + Butter + Onion + Lemon + Pickle",
                    quantity: 2,
                    price: 80,
                    category: "Snacks and Chats",
                },
                {
                    id: 25,
                    name: "Masala Chai",
                    description: "Indian Spiced Tea + Milk + Ginger + Cardamom",
                    quantity: 2,
                    price: 25,
                    category: "Drinks and Beverages",
                },
            ],
            subtotal: 210,
            tax: 11,
            total: 221,
            orderTime: "2025-01-31 12:20 PM",
            status: "placed",
            paymentMethod: "Cash on Delivery",
        },
        {
            id: "DSCE001238",
            customerName: "Prof. Madhavi Shetty",
            customerType: "Teacher",
            studentId: "FACULTY_EC_008",
            phone: "+91 9876543214",
            email: "madhavi.shetty@dsce.edu.in",
            location: "Principal Office - Admin Block",
            items: [
                {
                    id: 3,
                    name: "Idli Vada Combo",
                    description: "4 Idli + 2 Vada + Coconut Chutney + Sambar + Coffee",
                    quantity: 1,
                    price: 100,
                    category: "South Indian Meals",
                },
                {
                    id: 21,
                    name: "Sandwich Combo",
                    description: "Grilled Sandwich + French Fries + Ketchup + Cold Drink",
                    quantity: 1,
                    price: 70,
                    category: "Snacks and Chats",
                },
            ],
            subtotal: 170,
            tax: 9,
            total: 179,
            orderTime: "2025-01-31 11:00 AM",
            status: "delivered",
            paymentMethod: "UPI",
        },
    ])

    const markAsDelivered = (orderId) => {
        setOrders((prevOrders) =>
            prevOrders.map((order) => (order.id === orderId ? { ...order, status: "delivered" } : order)),
        )
    }

    const markAsPlaced = (orderId) => {
        setOrders((prevOrders) =>
            prevOrders.map((order) => (order.id === orderId ? { ...order, status: "placed" } : order)),
        )
    }

    // Filter orders by status
    const placedOrders = orders.filter((order) => order.status === "placed")
    const deliveredOrders = orders.filter((order) => order.status === "delivered")

    const OrderCard = ({ order, showDeliverButton = false, showRevertButton = false }) => (
        <div
            style={{
                background: "rgba(30, 41, 59, 0.8)",
                backdropFilter: "blur(12px)",
                borderRadius: "1rem",
                padding: "1.5rem",
                border: "1px solid #475569",
                marginBottom: "1.5rem",
                borderLeft: `4px solid ${order.customerType === "Student" ? "#3b82f6" : "#10b981"}`,
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "1rem",
                }}
            >
                <div>
                    <h3
                        style={{
                            fontSize: "1.25rem",
                            fontWeight: "bold",
                            color: "white",
                            margin: "0 0 0.5rem 0",
                        }}
                    >
                        Order #{order.id}
                    </h3>
                    <p
                        style={{
                            color: "#cbd5e1",
                            fontSize: "0.9rem",
                            margin: 0,
                        }}
                    >
                        {order.orderTime}
                    </p>
                </div>
                <div style={{ textAlign: "right" }}>
                    <span
                        style={{
                            background:
                                order.customerType === "Student"
                                    ? "linear-gradient(135deg, #3b82f6, #1d4ed8)"
                                    : "linear-gradient(135deg, #10b981, #059669)",
                            color: "white",
                            padding: "0.5rem 1rem",
                            borderRadius: "2rem",
                            fontSize: "0.8rem",
                            fontWeight: "bold",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                        }}
                    >
                        {order.customerType}
                    </span>
                </div>
            </div>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "1.5rem",
                    marginBottom: "1.5rem",
                }}
            >
                {/* Customer Info */}
                <div
                    style={{
                        background: "rgba(15, 23, 42, 0.8)",
                        borderRadius: "0.75rem",
                        padding: "1rem",
                        border: "1px solid #334155",
                    }}
                >
                    <h4
                        style={{
                            color: "#60a5fa",
                            fontSize: "1rem",
                            fontWeight: "bold",
                            margin: "0 0 0.75rem 0",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        <User size={16} /> Customer Details
                    </h4>
                    <div style={{ marginBottom: "0.5rem" }}>
                        <span style={{ color: "#e2e8f0", fontWeight: "500" }}>{order.customerName}</span>
                    </div>
                    <div style={{ color: "#cbd5e1", fontSize: "0.9rem", marginBottom: "0.25rem" }}>ID: {order.studentId}</div>
                    <div
                        style={{
                            color: "#cbd5e1",
                            fontSize: "0.9rem",
                            marginBottom: "0.25rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        <Phone size={14} /> {order.phone}
                    </div>
                    <div
                        style={{ color: "#cbd5e1", fontSize: "0.9rem", display: "flex", alignItems: "flex-start", gap: "0.5rem" }}
                    >
                        <MapPin size={14} style={{ marginTop: "0.1rem", flexShrink: 0 }} />
                        <span>{order.location}</span>
                    </div>
                </div>

                {/* Order Items */}
                <div
                    style={{
                        background: "rgba(15, 23, 42, 0.8)",
                        borderRadius: "0.75rem",
                        padding: "1rem",
                        border: "1px solid #334155",
                    }}
                >
                    <h4
                        style={{
                            color: "#60a5fa",
                            fontSize: "1rem",
                            fontWeight: "bold",
                            margin: "0 0 0.75rem 0",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        <Package size={16} /> Order Items ({order.items.length})
                    </h4>
                    {order.items.map((item, index) => (
                        <div
                            key={index}
                            style={{
                                padding: "0.5rem 0",
                                borderBottom: index < order.items.length - 1 ? "1px solid #334155" : "none",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "flex-start",
                                    marginBottom: "0.25rem",
                                }}
                            >
                                <span style={{ color: "#e2e8f0", fontWeight: "500", fontSize: "0.9rem" }}>
                                    {item.quantity}x {item.name}
                                </span>
                                <span style={{ color: "#10b981", fontWeight: "bold", fontSize: "0.9rem" }}>
                                    ₹{item.price * item.quantity}/-
                                </span>
                            </div>
                            <div style={{ color: "#94a3b8", fontSize: "0.75rem", marginBottom: "0.25rem" }}>{item.description}</div>
                            <div
                                style={{
                                    background: "rgba(59, 130, 246, 0.2)",
                                    color: "#60a5fa",
                                    padding: "0.2rem 0.5rem",
                                    borderRadius: "1rem",
                                    fontSize: "0.7rem",
                                    display: "inline-block",
                                }}
                            >
                                {item.category}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bill Summary */}
            <div
                style={{
                    background: "rgba(15, 23, 42, 0.9)",
                    borderRadius: "0.75rem",
                    padding: "1rem",
                    border: "1px solid #334155",
                    marginBottom: "1rem",
                }}
            >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <span style={{ color: "#cbd5e1" }}>Subtotal:</span>
                    <span style={{ color: "#e2e8f0" }}>₹{order.subtotal}/-</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <span style={{ color: "#cbd5e1" }}>GST (5%):</span>
                    <span style={{ color: "#e2e8f0" }}>₹{order.tax}/-</span>
                </div>
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        paddingTop: "0.5rem",
                        borderTop: "2px solid #60a5fa",
                    }}
                >
                    <span style={{ color: "#60a5fa", fontWeight: "bold", fontSize: "1.1rem" }}>Total:</span>
                    <span style={{ color: "#60a5fa", fontWeight: "bold", fontSize: "1.1rem" }}>₹{order.total}/-</span>
                </div>
                <div style={{ marginTop: "0.5rem", textAlign: "right" }}>
                    <span
                        style={{
                            background: "rgba(16, 185, 129, 0.2)",
                            color: "#10b981",
                            padding: "0.25rem 0.75rem",
                            borderRadius: "1rem",
                            fontSize: "0.8rem",
                            fontWeight: "bold",
                        }}
                    >
                        Payment: {order.paymentMethod}
                    </span>
                </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
                {showDeliverButton && (
                    <button
                        onClick={() => markAsDelivered(order.id)}
                        style={{
                            background: "linear-gradient(135deg, #10b981, #059669)",
                            border: "none",
                            borderRadius: "2rem",
                            padding: "0.75rem 1.5rem",
                            color: "white",
                            fontSize: "0.9rem",
                            fontWeight: "bold",
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                        }}
                    >
                        Mark as Delivered ✅
                    </button>
                )}
                {showRevertButton && (
                    <button
                        onClick={() => markAsPlaced(order.id)}
                        style={{
                            background: "linear-gradient(135deg, #f59e0b, #d97706)",
                            border: "none",
                            borderRadius: "2rem",
                            padding: "0.75rem 1.5rem",
                            color: "white",
                            fontSize: "0.9rem",
                            fontWeight: "bold",
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                        }}
                    >
                        Mark as Pending ⏳
                    </button>
                )}
            </div>
        </div>
    )

    const totalRevenue = orders
        .filter((order) => order.status === "delivered")
        .reduce((sum, order) => sum + order.total, 0)

    const styles = {
        container: {
            minHeight: "100vh",
            background: "linear-gradient(135deg, #0f172a, #1e293b)",
            fontFamily: "system-ui, -apple-system, sans-serif",
            color: "white",
        },
        header: {
            background: "linear-gradient(135deg, #3b82f6, #10b981)",
            padding: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
            position: "sticky",
            top: 0,
            zIndex: 50,
        },
        headerTitle: {
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "white",
            margin: 0,
        },
        homeButton: {
            background: "rgba(255, 255, 255, 0.2)",
            border: "none",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "white",
            fontSize: "1.25rem",
            transition: "all 0.3s ease",
        },
        statsContainer: {
            maxWidth: "1200px",
            margin: "2rem auto",
            padding: "0 2rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1.5rem",
        },
        statCard: {
            background: "rgba(30, 41, 59, 0.8)",
            backdropFilter: "blur(12px)",
            borderRadius: "1rem",
            padding: "1.5rem",
            border: "1px solid #475569",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
        },
        statIcon: {
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.5rem",
        },
        statContent: {
            flex: 1,
        },
        statLabel: {
            color: "#cbd5e1",
            fontSize: "0.9rem",
            margin: "0 0 0.25rem 0",
        },
        statValue: {
            color: "white",
            fontSize: "1.5rem",
            fontWeight: "bold",
            margin: 0,
        },
        mainContent: {
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 2rem",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
        },
        sectionContainer: {
            background: "rgba(30, 41, 59, 0.8)",
            backdropFilter: "blur(12px)",
            borderRadius: "1rem",
            border: "1px solid #475569",
            padding: "2rem",
            height: "fit-content",
        },
        sectionTitle: {
            color: "#60a5fa",
            fontSize: "1.5rem",
            fontWeight: "bold",
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
        },
        emptyState: {
            textAlign: "center",
            padding: "3rem",
            color: "#94a3b8",
        },
        emptyIcon: {
            fontSize: "4rem",
            marginBottom: "1rem",
        },
        emptyText: {
            fontSize: "1.25rem",
            marginBottom: "0.5rem",
        },
    }

    return (
        <div style={styles.container}>
            {/* Header */}
            <header style={styles.header}>
                <button style={styles.homeButton} onClick={() => navigate('/')}>
                    <Home size={20} />
                </button>
                <h1 style={styles.headerTitle}>DSCE Canteen - Admin Dashboard</h1>
                <div
                    style={{
                        textAlign: "right",
                        color: "white",
                    }}
                >
                    <div style={{ fontSize: "0.9rem", opacity: 0.9 }}>{"Today's Revenue"}</div>
                    <div style={{ fontSize: "1.25rem", fontWeight: "bold" }}>₹{totalRevenue}/-</div>
                </div>
            </header>

            {/* Stats Cards */}
            <div style={styles.statsContainer}>
                <div style={styles.statCard}>
                    <div
                        style={{
                            ...styles.statIcon,
                            background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
                        }}
                    >
                        <Package size={24} />
                    </div>
                    <div style={styles.statContent}>
                        <p style={styles.statLabel}>Total Orders</p>
                        <p style={styles.statValue}>{orders.length}</p>
                    </div>
                </div>

                <div style={styles.statCard}>
                    <div
                        style={{
                            ...styles.statIcon,
                            background: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
                        }}
                    >
                        <DollarSign size={24} />
                    </div>
                    <div style={styles.statContent}>
                        <p style={styles.statLabel}>Revenue Today</p>
                        <p style={styles.statValue}>₹{totalRevenue}/-</p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div style={styles.mainContent}>
                {/* Orders Received Section */}
                <div style={styles.sectionContainer}>
                    <h2 style={styles.sectionTitle}>📋 Orders Received ({placedOrders.length})</h2>
                    {placedOrders.length === 0 ? (
                        <div style={styles.emptyState}>
                            <div style={styles.emptyIcon}>📋</div>
                            <div style={styles.emptyText}>No Pending Orders</div>
                            <p>New orders will appear here when placed</p>
                        </div>
                    ) : (
                        placedOrders.map((order) => <OrderCard key={order.id} order={order} showDeliverButton={true} />)
                    )}
                </div>

                {/* Orders Delivered Section */}
                <div style={styles.sectionContainer}>
                    <h2 style={styles.sectionTitle}>✅ Orders Delivered ({deliveredOrders.length})</h2>
                    {deliveredOrders.length === 0 ? (
                        <div style={styles.emptyState}>
                            <div style={styles.emptyIcon}>✅</div>
                            <div style={styles.emptyText}>No Delivered Orders</div>
                            <p>Completed orders will appear here</p>
                        </div>
                    ) : (
                        deliveredOrders.map((order) => <OrderCard key={order.id} order={order} showRevertButton={true} />)
                    )}
                </div>
            </div>
            <div style={{ height: "2rem" }}></div>
        </div>
    )
}

export default FoodVendorDashboard
