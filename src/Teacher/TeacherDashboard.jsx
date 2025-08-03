"use client"

import { useState, useRef, useEffect } from "react"

// Icons as simple SVG components
const HomeIcon = () => (
    <svg className="sidebar-menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
        />
    </svg>
)

const BriefcaseIcon = () => (
    <svg className="sidebar-menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2h8z"
        />
    </svg>
)

const ShoppingCartIcon = () => (
    <svg className="sidebar-menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v5a2 2 0 11-4 0v-5m4 0V8a2 2 0 10-4 0v5z"
        />
    </svg>
)

const CoffeeIcon = () => (
    <svg className="sidebar-menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v13m0-13V6a2 2 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
        />
    </svg>
)

const HelpCircleIcon = () => (
    <svg className="sidebar-menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
    </svg>
)

const MenuIcon = () => (
    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
)

const BellIcon = () => (
    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
    </svg>
)

const UserIcon = () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
    </svg>
)

const ChevronDownIcon = () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
)

const BookIcon = () => (
    <svg className="sidebar-menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
    </svg>
)

// Menu items for the sidebar
const menuItems = [
    { title: "Home", url: "/", icon: HomeIcon },
    { title: "Food Cart", url: "/cart", icon: ShoppingCartIcon },
    { title: "Canteen", url: "/Food", icon: CoffeeIcon },
    { title: "Stationery", url: "/Stationery", icon: BookIcon }, // New Stationery item
    { title: "Help", url: "/Contact", icon: HelpCircleIcon },
]

// Sample teacher data
const teacherData = {
    name: "Dr. Sarah Wilson",
    teacherId: "EMP2024001",
    department: "Computer Science Engineering",
    designation: "Associate Professor",
    avatar: "/placeholder.svg?height=40&width=40",
}

// Custom hook for handling clicks outside (for dropdowns)
const useClickOutside = (ref, handler) => {
    useEffect(() => {
        const listener = (event) => {
            if (!ref.current || ref.current.contains(event.target)) {
                return
            }
            handler(event)
        }
        document.addEventListener("mousedown", listener)
        document.addEventListener("touchstart", listener)
        return () => {
            document.removeEventListener("mousedown", listener)
            document.removeEventListener("touchstart", listener)
        }
    }, [ref, handler])
}

// Sidebar Component
const Sidebar = ({ isOpen, activeItem, onItemClick }) => {
    return (
        <div className={`sidebar ${!isOpen ? "collapsed" : ""}`}>
            <div className="sidebar-header">
                <h2 className="sidebar-title">Teacher Portal</h2>
            </div>
            <nav className="sidebar-menu">
                {menuItems.map((item) => {
                    const IconComponent = item.icon
                    return (
                        <div
                            key={item.title}
                            className={`sidebar-menu-item ${activeItem === item.title ? "active" : ""}`}
                            onClick={() => onItemClick(item.title)}
                        >
                            <IconComponent />
                            <span>{item.title}</span>
                        </div>
                    )
                })}
            </nav>
        </div>
    )
}

// Dropdown Component
const Dropdown = ({ trigger, children, isOpen, onToggle }) => {
    const dropdownRef = useRef(null)
    useClickOutside(dropdownRef, () => {
        if (isOpen) onToggle()
    })

    return (
        <div className="dropdown" ref={dropdownRef}>
            <div onClick={onToggle}>{trigger}</div>
            {isOpen && <div className="dropdown-content">{children}</div>}
        </div>
    )
}

// Header Component
const Header = ({ onSidebarToggle, sidebarOpen }) => {
    const [notificationsOpen, setNotificationsOpen] = useState(false)
    const [profileOpen, setProfileOpen] = useState(false)

    const notificationsTrigger = (
        <button className="btn btn-ghost">
            <BellIcon />
            <span className="badge">3</span>
        </button>
    )

    const profileTrigger = (
        <button className="btn btn-ghost profile-btn">
            <div className="avatar">
                {teacherData.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
            </div>
            <span className="profile-name">{teacherData.name}</span>
            <ChevronDownIcon />
        </button>
    )

    return (
        <header className="header">
            <div className="header-left">
                <button className="sidebar-toggle" onClick={onSidebarToggle}>
                    <MenuIcon />
                </button>
                <h1 className="header-title">Teacher Dashboard</h1>
            </div>
            <div className="header-right">
                <Dropdown
                    trigger={notificationsTrigger}
                    isOpen={notificationsOpen}
                    onToggle={() => setNotificationsOpen(!notificationsOpen)}
                >
                    <div className="dropdown-header">Notifications</div>
                    <div className="dropdown-item">
                        <div>
                            <div className="notification-title">New class schedule update</div>
                            <div className="notification-subtitle">Data Structures class moved to Room 301</div>
                        </div>
                    </div>
                    <div className="dropdown-item">
                        <div>
                            <div className="notification-title">Assignment submissions</div>
                            <div className="notification-subtitle">15 new submissions to review</div>
                        </div>
                    </div>
                    <div className="dropdown-item">
                        <div>
                            <div className="notification-title">Faculty meeting reminder</div>
                            <div className="notification-subtitle">Department meeting tomorrow at 2 PM</div>
                        </div>
                    </div>
                </Dropdown>
                <Dropdown trigger={profileTrigger} isOpen={profileOpen} onToggle={() => setProfileOpen(!profileOpen)}>
                    <div className="dropdown-header">My Account</div>
                    <div className="dropdown-item" onClick={() => alert("Navigate to Teacher Profile")}>
                        <UserIcon />
                        Teacher Profile
                    </div>
                    <div className="dropdown-item">Academic Records</div>
                    <div className="dropdown-item">Settings</div>
                    <div className="dropdown-item">Log out</div>
                </Dropdown>
            </div>
        </header>
    )
}

// Main Content Component
const MainContent = () => {
    return (
        <main className="content-area">
            {/* Welcome Section */}
            <div className="welcome-section">
                <h2 className="welcome-title">Welcome back, {teacherData.name}!</h2>
                <p className="welcome-subtitle">
                    {teacherData.department} • {teacherData.designation} • ID: {teacherData.teacherId}
                </p>
            </div>

            {/* Quick Stats Cards */}

            {/* Recent Activities */}



        </main>
    )
}

// Main Dashboard Component
const TeacherDashboard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [activeItem, setActiveItem] = useState("Home")
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth <= 768
            setIsMobile(mobile)
            if (mobile) {
                setSidebarOpen(false)
            }
        }

        handleResize()
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    // Sidebar click handler that navigates to correct page
    const handleItemClick = (itemTitle) => {
        setActiveItem(itemTitle)
        if (isMobile) setSidebarOpen(false)
        // Grab URL from the menuItems config
        const selected = menuItems.find((item) => item.title === itemTitle)
        if (selected && selected.url) {
            window.location.href = selected.url
        }
    }

    return (
        <>
            <style jsx>{`
                /* Reset and base styles */
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif;
                    background: linear-gradient(135deg, #0f172a, #1e293b);
                    color: #ffffff;
                    min-height: 100vh;
                }

                /* Dashboard Container */
                .dashboard-container {
                    display: flex;
                    min-height: 100vh;
                    width: 100%;
                    background: linear-gradient(135deg, #0f172a, #1e293b);
                }

                /* Overlay for mobile */
                .overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-color: rgba(0, 0, 0, 0.7);
                    z-index: 999;
                }

                /* Sidebar Styles */
                .sidebar {
                    width: 256px;
                    background: rgba(30, 41, 59, 0.95);
                    backdrop-filter: blur(12px);
                    border-right: 1px solid #475569;
                    display: flex;
                    flex-direction: column;
                    position: fixed;
                    top: 0;
                    left: 0;
                    height: 100vh;
                    z-index: 50;
                    transition: transform 0.3s ease;
                }

                .sidebar.collapsed {
                    transform: translateX(-100%);
                }

                .sidebar-header {
                    padding: 1.5rem 1rem;
                    border-bottom: 1px solid #475569;
                }

                .sidebar-title {
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #60a5fa;
                    background: linear-gradient(135deg, #3b82f6, #10b981);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .sidebar-menu {
                    flex: 1;
                    padding: 1rem 0;
                }

                .sidebar-menu-item {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    padding: 0.75rem 1rem;
                    margin: 0.25rem 0.5rem;
                    border-radius: 0.75rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    color: #cbd5e1;
                    font-weight: 500;
                    border-left: 4px solid transparent;
                }

                .sidebar-menu-item:hover {
                    background: rgba(59, 130, 246, 0.1);
                    color: #60a5fa;
                    transform: translateX(4px);
                }

                .sidebar-menu-item.active {
                    background: linear-gradient(90deg, rgba(59, 130, 246, 0.2), rgba(16, 185, 129, 0.2));
                    border-left-color: #60a5fa;
                    color: #60a5fa;
                }

                .sidebar-menu-icon {
                    width: 20px;
                    height: 20px;
                    flex-shrink: 0;
                }

                /* Main Content */
                .main-content {
                    flex: 1;
                    margin-left: 256px;
                    display: flex;
                    flex-direction: column;
                    min-height: 100vh;
                    transition: margin-left 0.3s ease;
                }

                .main-content.sidebar-collapsed {
                    margin-left: 0;
                }

                /* Header Styles */
                .header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    height: 64px;
                    background: linear-gradient(135deg, #3b82f6, #10b981);
                    border-bottom: 1px solid #475569;
                    padding: 0 1.5rem;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
                }

                .header-left {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }

                .sidebar-toggle {
                    display: none;
                    background: rgba(255, 255, 255, 0.2);
                    border: none;
                    padding: 0.5rem;
                    border-radius: 0.5rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    color: #ffffff;
                }

                .sidebar-toggle:hover {
                    background: rgba(255, 255, 255, 0.3);
                }

                .header-title {
                    font-size: 1.5rem;
                    font-weight: 600;
                    color: #ffffff;
                }

                .header-right {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }

                /* Button Styles */
                .btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0.5rem;
                    border-radius: 0.5rem;
                    border: none;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-weight: 500;
                    position: relative;
                    background: rgba(255, 255, 255, 0.1);
                    color: #ffffff;
                }

                .btn:hover {
                    background: rgba(255, 255, 255, 0.2);
                }

                .btn-ghost {
                    background: rgba(255, 255, 255, 0.1);
                    color: #ffffff;
                }

                .btn-ghost:hover {
                    background: rgba(255, 255, 255, 0.2);
                }

                .profile-btn {
                    gap: 0.5rem;
                    padding: 0.5rem 0.75rem;
                }

                .profile-name {
                    font-size: 0.875rem;
                    color: #ffffff;
                }

                .badge {
                    position: absolute;
                    top: -4px;
                    right: -4px;
                    background: linear-gradient(135deg, #ef4444, #dc2626);
                    color: #ffffff;
                    border-radius: 50%;
                    width: 20px;
                    height: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.75rem;
                    font-weight: 600;
                    box-shadow: 0 2px 4px rgba(239, 68, 68, 0.4);
                }

                .avatar {
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #3b82f6, #10b981);
                    color: #ffffff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.875rem;
                    font-weight: 600;
                }

                /* Dropdown Styles */
                .dropdown {
                    position: relative;
                }

                .dropdown-content {
                    position: absolute;
                    top: 100%;
                    right: 0;
                    background: rgba(30, 41, 59, 0.95);
                    backdrop-filter: blur(12px);
                    border: 1px solid #475569;
                    border-radius: 0.75rem;
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
                    min-width: 200px;
                    z-index: 50;
                    margin-top: 0.25rem;
                }

                .dropdown-header {
                    padding: 0.75rem 1rem;
                    border-bottom: 1px solid #475569;
                    font-weight: 600;
                    font-size: 0.875rem;
                    color: #60a5fa;
                }

                .dropdown-item {
                    padding: 0.75rem 1rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    font-size: 0.875rem;
                    color: #cbd5e1;
                    border-bottom: 1px solid rgba(71, 85, 105, 0.3);
                }

                .dropdown-item:hover {
                    background: rgba(59, 130, 246, 0.1);
                    color: #60a5fa;
                }

                .dropdown-item:last-child {
                    border-bottom: none;
                }

                .notification-title {
                    font-weight: 500;
                    font-size: 0.875rem;
                    color: #ffffff;
                }

                .notification-subtitle {
                    font-size: 0.75rem;
                    color: #94a3b8;
                    margin-top: 0.125rem;
                }

                /* Content Area */
                .content-area {
                    flex: 1;
                    padding: 2rem;
                    max-width: 1200px;
                    margin: 0 auto;
                    width: 100%;
                }

                /* Welcome Section */
                .welcome-section {
                    margin-bottom: 2rem;
                }

                .welcome-title {
                    font-size: 2rem;
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                    background: linear-gradient(135deg, #60a5fa, #10b981);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .welcome-subtitle {
                    color: #cbd5e1;
                    font-size: 1rem;
                }

                /* Cards Grid */
                .cards-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 1.5rem;
                    margin-bottom: 2rem;
                }

                .card {
                    background: rgba(30, 41, 59, 0.8);
                    backdrop-filter: blur(12px);
                    border: 1px solid #475569;
                    border-radius: 1rem;
                    padding: 1.5rem;
                    transition: all 0.3s ease;
                }

                .card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.15);
                    border-color: #60a5fa;
                }

                .card-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 1rem;
                }

                .card-title {
                    font-size: 0.875rem;
                    font-weight: 500;
                    color: #cbd5e1;
                }

                .card-value {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                    background: linear-gradient(135deg, #60a5fa, #10b981);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .card-description {
                    font-size: 0.875rem;
                    color: #94a3b8;
                }

                /* Activities Card */
                .activities-card {
                    background: rgba(30, 41, 59, 0.8);
                    backdrop-filter: blur(12px);
                    border: 1px solid #475569;
                    border-radius: 1rem;
                    padding: 1.5rem;
                }

                .activities-header {
                    margin-bottom: 1.5rem;
                }

                .activities-title {
                    font-size: 1.25rem;
                    font-weight: 600;
                    margin-bottom: 0.25rem;
                    color: #60a5fa;
                }

                .activities-description {
                    color: #cbd5e1;
                    font-size: 0.875rem;
                }

                .activities-list {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                .activity-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 1rem;
                    padding: 1rem;
                    border-radius: 0.75rem;
                    transition: all 0.3s ease;
                }

                .activity-item:hover {
                    background: rgba(59, 130, 246, 0.05);
                }

                .activity-dot {
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    margin-top: 0.375rem;
                    flex-shrink: 0;
                    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
                }

                .activity-dot.blue {
                    background: linear-gradient(135deg, #3b82f6, #1d4ed8);
                }

                .activity-dot.green {
                    background: linear-gradient(135deg, #10b981, #059669);
                    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.2);
                }

                .activity-dot.orange {
                    background: linear-gradient(135deg, #f59e0b, #d97706);
                    box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.2);
                }

                .activity-content {
                    flex: 1;
                }

                .activity-title {
                    font-size: 0.875rem;
                    font-weight: 500;
                    margin-bottom: 0.25rem;
                    color: #ffffff;
                }

                .activity-time {
                    font-size: 0.75rem;
                    color: #94a3b8;
                    margin-top: 0.125rem;
                }

                /* Mobile Responsive */
                @media (max-width: 768px) {
                    .sidebar {
                        width: 280px;
                        position: fixed;
                        top: 0;
                        left: 0;
                        height: 100vh;
                        z-index: 1000;
                    }

                    .main-content {
                        margin-left: 0;
                        width: 100%;
                    }

                    .sidebar-toggle {
                        display: block;
                    }

                    .header-title {
                        font-size: 1.25rem;
                    }

                    .profile-name {
                        display: none;
                    }

                    .content-area {
                        padding: 1rem;
                    }

                    .welcome-title {
                        font-size: 1.5rem;
                    }

                    .cards-grid {
                        grid-template-columns: 1fr;
                        gap: 1rem;
                    }

                    .card {
                        padding: 1rem;
                    }

                    .activities-card {
                        padding: 1rem;
                    }
                }

                @media (max-width: 480px) {
                    .header {
                        padding: 0 1rem;
                    }

                    .content-area {
                        padding: 0.75rem;
                    }

                    .card-value {
                        font-size: 2rem;
                    }
                }
            `}</style>

            <div className="dashboard-container">
                {isMobile && sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)} />}
                <Sidebar isOpen={sidebarOpen} activeItem={activeItem} onItemClick={handleItemClick} />
                <div className="main-content">
                    <Header onSidebarToggle={() => setSidebarOpen(!sidebarOpen)} sidebarOpen={sidebarOpen} />
                    <MainContent />
                </div>
            </div>
        </>
    )
}

export default TeacherDashboard