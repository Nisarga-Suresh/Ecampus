"use client"

import { useState } from "react"
import { User, MapPin, Phone, Package, DollarSign, Home } from "lucide-react"
import { useNavigate } from "react-router-dom"  // <-- Import useNavigate for routing

const StationaryAdminDashboard = () => {
    const navigate = useNavigate()  // <-- Setup navigation hook

    const [orders, setOrders] = useState([
        {
            id: "DSCE001240",
            customerName: "Arjun Mehta",
            customerType: "Student",
            studentId: "1DS21CS090",
            phone: "+91 9876543216",
            email: "arjun.mehta@dsce.edu.in",
            location: "Computer Science Block - Room 302",
            items: [
                {
                    id: 1,
                    name: "University Record Book",
                    description: "Official university record book with 200 pages, ruled format",
                    quantity: 2,
                    price: 45,
                    category: "Books & Notebooks",
                },
                {
                    id: 7,
                    name: "Blue Ballpoint Pen (Pack of 10)",
                    description: "Smooth writing blue ballpoint pens, reliable ink flow",
                    quantity: 1,
                    price: 50,
                    category: "Writing Instruments",
                },
                {
                    id: 10,
                    name: "Highlighter Set",
                    description: "Fluorescent highlighters, 6 colors, perfect for studying",
                    quantity: 1,
                    price: 60,
                    category: "Writing Instruments",
                },
            ],
            subtotal: 200,
            tax: 10,
            total: 210,
            orderTime: "2025-01-31 11:45 AM",
            status: "placed",
            paymentMethod: "UPI",
        },
        // ... your other orders here (the orders array unchanged)
        {
            id: "DSCE001247",
            customerName: "Dr. Meera Nair",
            customerType: "Teacher",
            studentId: "FACULTY_EC_012",
            phone: "+91 9876543223",
            email: "meera.nair@dsce.edu.in",
            location: "Electronics Department - Faculty Room",
            items: [
                {
                    id: 14,
                    name: "Watercolor Paint Set",
                    description: "Student watercolor set, 12 colors with brushes included",
                    quantity: 1,
                    price: 150,
                    category: "Art Supplies",
                },
                {
                    id: 16,
                    name: "Eraser & Sharpener Kit",
                    description: "Premium erasers and sharpeners, various sizes included",
                    quantity: 2,
                    price: 45,
                    category: "Art Supplies",
                },
                {
                    id: 20,
                    name: "Transparent Tape Roll",
                    description: "Clear adhesive tape, 2 rolls, strong adhesion",
                    quantity: 3,
                    price: 25,
                    category: "Office Supplies",
                },
                {
                    id: 26,
                    name: "Phone Stand Holder",
                    description: "Adjustable phone stand for desk, compatible with all phones",
                    quantity: 1,
                    price: 150,
                    category: "Electronics & Accessories",
                },
            ],
            subtotal: 415,
            tax: 21,
            total: 436,
            orderTime: "2025-01-31 10:45 AM",
            status: "placed",
            paymentMethod: "Card",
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
                    <div style={{ color: "#cbd5e1", fontSize: "0.9rem", marginBottom: "0.25rem" }}>
                        ID: {order.studentId}
                    </div>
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
        "@media (max-width: 768px)": {
            mainContent: {
                gridTemplateColumns: "1fr",
                gap: "1rem",
                padding: "0 1rem",
            },
        },
    }

    return (
        <div style={styles.container}>
            {/* Header */}
            <header style={styles.header}>
                {/* Home button now navigates to '/' */}
                <button style={styles.homeButton} onClick={() => navigate('/')}>
                    <Home size={20} />
                </button>
                <h1 style={styles.headerTitle}>DSCE Stationary Store - Admin Dashboard</h1>
                <div style={{ textAlign: "right", color: "white" }}>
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
                            <div style={styles.emptyIcon}>📦</div>
                            <div style={styles.emptyText}>No Pending Orders</div>
                            <p>New stationary orders will appear here when placed</p>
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
                            <p>Completed stationary orders will appear here</p>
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

export default StationaryAdminDashboard
