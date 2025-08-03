"use client"
import { useState } from "react"

// Simple UI Components (now using Inline Styles for styling)
const Button = ({
    children,
    onClick,
    style = {}, // Added style prop
    variant = "default",
    size = "default",
    type = "button",
    disabled = false,
}) => {
    let buttonStyle = {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "0.375rem", // rounded-md
        fontWeight: "500", // font-medium
        transitionProperty:
            "color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",
        transitionDuration: "150ms",
        transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
        outline: "none",
        border: "none",
        cursor: "pointer",
    }

    const variants = {
        default: {
            backgroundColor: "#2563eb", // bg-blue-600
            color: "white", // text-white
        },
        destructive: {
            backgroundColor: "#dc2626", // bg-red-600
            color: "white", // text-white
        },
        ghost: {
            // Adjusted for dark background, hover states omitted
        },
    }

    const sizes = {
        default: {
            height: "2.5rem", // h-10
            paddingTop: "0.5rem", // py-2
            paddingBottom: "0.5rem", // py-2
            paddingLeft: "1rem", // px-4
            paddingRight: "1rem", // px-4
        },
        sm: {
            height: "2rem", // h-8
            paddingLeft: "0.75rem", // px-3
            paddingRight: "0.75rem", // px-3
            fontSize: "0.875rem", // text-sm
        },
        lg: {
            height: "3rem", // h-12
            paddingLeft: "2rem", // px-8
            paddingRight: "2rem", // px-8
        },
    }

    buttonStyle = { ...buttonStyle, ...variants[variant], ...sizes[size], ...style }

    if (disabled) {
        buttonStyle.opacity = "0.5"
        buttonStyle.pointerEvents = "none"
    }

    return (
        <button type={type} onClick={onClick} disabled={disabled} style={buttonStyle}>
            {children}
        </button>
    )
}

const Input = ({ style = {}, type = "text", placeholder = "", value = "", onChange, id, ...props }) => {
    const inputStyle = {
        display: "flex",
        height: "2.5rem", // h-10
        width: "100%", // w-full
        borderRadius: "0.75rem", // rounded-xl
        borderWidth: "2px", // border-2
        borderColor: "#334155", // border-[#334155]
        backgroundColor: "#1e293b", // bg-[#1e293b]
        paddingLeft: "0.75rem", // px-3
        paddingRight: "0.75rem", // px-3
        paddingTop: "0.5rem", // py-2
        paddingBottom: "0.5rem", // py-2
        fontSize: "0.875rem", // text-sm
        color: "#e2e8f0", // text-gray-200
        // Placeholder and focus styles cannot be directly inline, so omitted for full browser compatibility
        // Placeholder color applied via ::placeholder pseudo-element in actual CSS
        // Focus ring applied via :focus pseudo-element in actual CSS
        transitionProperty: "all",
        transitionDuration: "150ms",
        transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
    }

    return (
        <input
            type={type}
            id={id}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            style={{ ...inputStyle, ...style }}
            {...props}
        />
    )
}

const Label = ({ children, htmlFor, style = {} }) => {
    const labelStyle = {
        fontSize: "0.875rem", // text-sm
        fontWeight: "500", // font-medium
        lineHeight: "normal", // leading-none
        color: "white", // text-white
        // peer-disabled styles cannot be directly inline
    }

    return (
        <label htmlFor={htmlFor} style={{ ...labelStyle, ...style }}>
            {children}
        </label>
    )
}

const Select = ({ children, value, onValueChange, style = {} }) => {
    const selectStyle = {
        display: "flex",
        height: "2.5rem", // h-10
        width: "100%", // w-full
        borderRadius: "0.75rem", // rounded-xl
        borderWidth: "2px", // border-2
        borderColor: "#334155", // border-[#334155]
        backgroundColor: "#1e293b", // bg-[#1e293b]
        paddingLeft: "0.75rem", // px-3
        paddingRight: "0.75rem", // px-3
        paddingTop: "0.5rem", // py-2
        paddingBottom: "0.5rem", // py-2
        fontSize: "0.875rem", // text-sm
        color: "#e2e8f0", // text-gray-200
        transitionProperty: "all",
        transitionDuration: "150ms",
        transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
        appearance: "none", // appearance-none
        paddingRight: "2rem", // pr-8
        backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22none%22%20stroke%3D%22%236b7280%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%2F%3E%3C%2Fsvg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 0.75rem center", // bg-right bg-origin-content (adjusted for padding)
        backgroundSize: "1rem", // roughly size of icon
    }

    return (
        <select value={value} onChange={(e) => onValueChange(e.target.value)} style={{ ...selectStyle, ...style }}>
            {children}
        </select>
    )
}

const SelectOption = ({ children, value }) => {
    return <option value={value}>{children}</option>
}

const Textarea = ({ style = {}, placeholder = "", value = "", onChange, rows = 3, id, ...props }) => {
    const textareaStyle = {
        display: "flex",
        width: "100%", // w-full
        borderRadius: "0.75rem", // rounded-xl
        borderWidth: "2px", // border-2
        borderColor: "#334155", // border-[#334155]
        backgroundColor: "#1e293b", // bg-[#1e293b]
        paddingLeft: "0.75rem", // px-3
        paddingRight: "0.75rem", // px-3
        paddingTop: "0.5rem", // py-2
        paddingBottom: "0.5rem", // py-2
        fontSize: "0.875rem", // text-sm
        color: "#e2e8f0", // text-gray-200
        resize: "vertical", // resize-none (changed to vertical as `none` is default and restricts resizing)
        transitionProperty: "all",
        transitionDuration: "150ms",
        transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
        // Placeholder and focus styles cannot be directly inline
    }

    return (
        <textarea
            id={id}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            rows={rows}
            style={{ ...textareaStyle, ...style }}
            {...props}
        />
    )
}

const Table = ({ children, style = {} }) => {
    const tableWrapperStyle = {
        width: "100%",
        overflowX: "auto", // overflow-auto
        borderRadius: "0.5rem", // rounded-lg
        borderWidth: "1px", // border
        borderColor: "#374151", // border-[#374151]
    }

    const tableStyle = {
        width: "100%", // w-full
        captionSide: "bottom", // caption-bottom
        fontSize: "0.875rem", // text-sm
        backgroundColor: "#1e293b", // bg-[#1e293b]
    }

    return (
        <div style={{ ...tableWrapperStyle }}>
            <table style={{ ...tableStyle, ...style }}>{children}</table>
        </div>
    )
}

const TableHeader = ({ children }) => {
    const tableHeaderStyle = {
        borderBottomWidth: "1px", // [&_tr]:border-b
        borderBottomColor: "#374151", // border-[#374151]
    }

    return <thead style={tableHeaderStyle}>{children}</thead>
}

const TableBody = ({ children }) => {
    return <tbody style={{}}>{children}</tbody> // no direct inline styles for last-child
}

const TableRow = ({ children, style = {} }) => {
    const tableRowStyle = {
        borderBottomWidth: "1px", // border-b
        borderBottomColor: "#374151", // border-[#374151]
        transitionProperty:
            "color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",
        transitionDuration: "150ms",
        transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
        // Hover style omitted
    }

    return <tr style={{ ...tableRowStyle, ...style }}>{children}</tr>
}

const TableHead = ({ children, style = {} }) => {
    const tableHeadStyle = {
        height: "3rem", // h-12
        paddingLeft: "1rem", // px-4
        paddingRight: "1rem", // px-4
        textAlign: "left", // text-left
        verticalAlign: "middle", // align-middle
        fontWeight: "500", // font-medium
        color: "#d1d5db", // text-gray-300
    }

    return <th style={{ ...tableHeadStyle, ...style }}>{children}</th>
}

const TableCell = ({ children, style = {} }) => {
    const tableCellStyle = {
        padding: "1rem", // p-4
        verticalAlign: "middle", // align-middle
        color: "#e2e8f0", // text-gray-200
    }

    return <td style={{ ...tableCellStyle, ...style }}>{children}</td>
}

const Badge = ({ children, variant = "default", style = {} }) => {
    let badgeStyle = {
        display: "inline-flex",
        alignItems: "center",
        borderRadius: "9999px", // rounded-full
        paddingLeft: "0.625rem", // px-2.5
        paddingRight: "0.625rem", // px-2.5
        paddingTop: "0.125rem", // py-0.5
        paddingBottom: "0.125rem", // py-0.5
        fontSize: "0.75rem", // text-xs
        fontWeight: "600", // font-semibold
        transitionProperty:
            "color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",
        transitionDuration: "150ms",
        transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
    }

    const variants = {
        default: {
            backgroundColor: "#4b5563", // bg-gray-600
            color: "white", // text-white
        },
        secondary: {
            backgroundColor: "rgba(59, 130, 246, 0.2)", // bg-blue-500/20
            color: "#93c5fd", // text-blue-300
            borderWidth: "1px",
            borderColor: "rgba(59, 130, 246, 0.3)", // border-blue-500/30
        },
        outline: {
            borderWidth: "1px",
            borderColor: "#9ca3af", // border-gray-400
            color: "#d1d5db", // text-gray-300
        },
    }

    badgeStyle = { ...badgeStyle, ...variants[variant], ...style }

    return <div style={badgeStyle}>{children}</div>
}

// Simple toast function - updated with inline styles
const toast = ({ title, description, variant = "default" }) => {
    const toastEl = document.createElement("div")
    const toastStyle = {
        position: "fixed",
        top: "1rem",
        right: "1rem",
        zIndex: 50,
        padding: "1rem",
        borderRadius: "0.375rem",
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
        backgroundColor: "#10b981", // default bg-emerald-500
        color: "white",
    }

    if (variant === "destructive") {
        toastStyle.backgroundColor = "#dc2626" // bg-red-600
    }

    Object.assign(toastEl.style, toastStyle) // Apply styles
    document.body.appendChild(toastEl)

    toastEl.innerHTML = `
    <div style="font-weight: 500;">${title}</div>
    <div style="font-size: 0.875rem; opacity: 0.9;">${description}</div>
  `

    setTimeout(() => {
        document.body.removeChild(toastEl)
    }, 3000)
}

// Icons (no changes needed for icons themselves as they are SVG elements with fill/stroke attributes)
const Users = ({ style = {} }) => (
    <svg style={{ width: "1rem", height: "1rem", ...style }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
        />
    </svg>
)

const GraduationCap = ({ style = {} }) => (
    <svg style={{ width: "1rem", height: "1rem", ...style }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
        />
    </svg>
)

const Shield = ({ style = {} }) => (
    <svg style={{ width: "1rem", height: "1rem", ...style }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
    </svg>
)

const Briefcase = ({ style = {} }) => (
    <svg style={{ width: "1rem", height: "1rem", ...style }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2h8z"
        />
    </svg>
)

const Plus = ({ style = {} }) => (
    <svg style={{ width: "1rem", height: "1rem", ...style }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
)

const Send = ({ style = {} }) => (
    <svg style={{ width: "1rem", height: "1rem", ...style }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
)

const Trash2 = ({ style = {} }) => (
    <svg style={{ width: "1rem", height: "1rem", ...style }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
        />
    </svg>
)

const Menu = ({ style = {} }) => (
    <svg style={{ width: "1rem", height: "1rem", ...style }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
)

const Bell = ({ style = {} }) => (
    <svg style={{ width: "1rem", height: "1rem", ...style }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
    </svg>
)

const User = ({ style = {} }) => (
    <svg style={{ width: "1rem", height: "1rem", ...style }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
    </svg>
)

export default function AdminDashboard() {
    // Students State
    const [students, setStudents] = useState([])
    const [studentForm, setStudentForm] = useState({
        name: "",
        usn: "",
        email: "",
        mobile: "",
        password: "", // Added password field
        department: "",
        semester: "",
    })

    // Teachers State
    const [teachers, setTeachers] = useState([])
    const [teacherForm, setTeacherForm] = useState({
        name: "",
        email: "",
        mobile: "",
        password: "", // Added password field
        department: "",
        subject: "",
        experience: "",
    })

    // Admin State
    const [admins, setAdmins] = useState([])
    const [adminForm, setAdminForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: "", // Added password field
        adminType: "",
    })

    // Placements State
    const [placements, setPlacements] = useState([])
    const [placementForm, setPlacementForm] = useState({
        companyName: "",
        position: "",
        description: "",
        requirements: "",
        salary: "",
        deadline: "",
        location: "",
    })

    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [activeTab, setActiveTab] = useState("students")

    const departments = [
        "MCA",
        "MBA",
        "BCom",
        "BBA",
        "BCA",
        "Computer Science Engineering",
        "Mechanical Engineering",
        "Electrical Engineering",
        "Civil Engineering",
        "Electronics and Communication Engineering",
        "Information Science Engineering",
    ]

    const adminTypes = ["Food Cart Admin", "Stationary Admin", "Canteen Admin"]

    // Student Functions
    const handleStudentSubmit = (e) => {
        e.preventDefault()
        if (
            !studentForm.name ||
            !studentForm.usn ||
            !studentForm.email ||
            !studentForm.mobile ||
            !studentForm.password || // Validate password
            !studentForm.department ||
            !studentForm.semester
        ) {
            toast({
                title: "Error",
                description: "Please fill all student fields",
                variant: "destructive",
            })
            return
        }
        const newStudent = {
            id: Date.now(),
            ...studentForm,
        }
        setStudents([...students, newStudent])
        setStudentForm({
            name: "",
            usn: "",
            email: "",
            mobile: "",
            password: "", // Reset password field
            department: "",
            semester: "",
        })
        toast({
            title: "Success",
            description: "Student added successfully",
        })
    }

    const deleteStudent = (id) => {
        setStudents(students.filter((student) => student.id !== id))
        toast({
            title: "Success",
            description: "Student deleted successfully",
        })
    }

    // Teacher Functions
    const handleTeacherSubmit = (e) => {
        e.preventDefault()
        if (
            !teacherForm.name ||
            !teacherForm.email ||
            !teacherForm.mobile ||
            !teacherForm.password || // Validate password
            !teacherForm.department ||
            !teacherForm.subject
        ) {
            toast({
                title: "Error",
                description: "Please fill all teacher fields",
                variant: "destructive",
            })
            return
        }
        const newTeacher = {
            id: Date.now(),
            ...teacherForm,
        }
        setTeachers([...teachers, newTeacher])
        setTeacherForm({
            name: "",
            email: "",
            mobile: "",
            password: "", // Reset password field
            department: "",
            subject: "",
            experience: "",
        })
        toast({
            title: "Success",
            description: "Teacher added successfully",
        })
    }

    const deleteTeacher = (id) => {
        setTeachers(teachers.filter((teacher) => teacher.id !== id))
        toast({
            title: "Success",
            description: "Teacher deleted successfully",
        })
    }

    // Admin Functions
    const handleAdminSubmit = (e) => {
        e.preventDefault()
        if (!adminForm.name || !adminForm.email || !adminForm.phone || !adminForm.password || !adminForm.adminType) {
            toast({
                title: "Error",
                description: "Please fill all admin fields",
                variant: "destructive",
            })
            return
        }
        const newAdmin = {
            id: Date.now(),
            ...adminForm,
        }
        setAdmins([...admins, newAdmin])
        setAdminForm({
            name: "",
            email: "",
            phone: "",
            password: "", // Reset password field
            adminType: "",
        })
        toast({
            title: "Success",
            description: "Admin account created successfully",
        })
    }

    const deleteAdmin = (id) => {
        setAdmins(admins.filter((admin) => admin.id !== id))
        toast({
            title: "Success",
            description: "Admin deleted successfully",
        })
    }

    // Placement Functions
    const handlePlacementSubmit = (e) => {
        e.preventDefault()
        if (
            !placementForm.companyName ||
            !placementForm.position ||
            !placementForm.description ||
            !placementForm.deadline
        ) {
            toast({
                title: "Error",
                description: "Please fill all required placement fields",
                variant: "destructive",
            })
            return
        }
        const newPlacement = {
            id: Date.now(),
            ...placementForm,
            createdAt: new Date().toLocaleDateString(),
        }
        setPlacements([...placements, newPlacement])
        setPlacementForm({
            companyName: "",
            position: "",
            description: "",
            requirements: "",
            salary: "",
            deadline: "",
            location: "",
        })
        toast({
            title: "Success",
            description: `Placement notification sent to all ${students.length} students`,
        })
    }

    const deletePlacement = (id) => {
        setPlacements(placements.filter((placement) => placement.id !== id))
        toast({
            title: "Success",
            description: "Placement notification deleted",
        })
    }

    return (
        // Main container background color
        <div style={{ minHeight: "100vh", backgroundColor: "#0f172a", color: "white" }}>
            {/* Sidebar */}
            <div
                style={{
                    position: "fixed",
                    left: 0,
                    top: 0,
                    height: "100%",
                    zIndex: 30,
                    transitionProperty: "width",
                    transitionDuration: "300ms",
                    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                    width: sidebarOpen ? "16rem" : "5rem", // w-64 : w-20
                    background: "linear-gradient(135deg, #3b82f6 0%, #10b981 100%)",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
                }}
            >
                <div
                    style={{
                        padding: "1.5rem",
                        background: "rgba(255, 255, 255, 0.1)",
                        backdropFilter: "blur(10px)",
                        borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
                    }}
                >
                    <h2 style={{ fontWeight: "bold", fontSize: "1.25rem", display: sidebarOpen ? "block" : "none" }}>
                        Department Portal
                    </h2>
                </div>
                <nav style={{ marginTop: "1.5rem" }}>
                    {[
                        { id: "students", label: "Students", icon: Users },
                        { id: "teachers", label: "Teachers", icon: GraduationCap },
                        { id: "admins", label: "Admins", icon: Shield },
                        { id: "placements", label: "Placements", icon: Briefcase },
                    ].map((item) => {
                        const IconComponent = item.icon
                        const isActive = activeTab === item.id
                        return (
                            <div
                                key={item.id}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    padding: "0.75rem",
                                    cursor: "pointer",
                                    color: "rgba(255, 255, 255, 0.8)",
                                    transitionProperty: "all",
                                    transitionDuration: "300ms",
                                    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                                    borderRadius: "0.75rem",
                                    marginLeft: "0.75rem",
                                    marginRight: "0.75rem",
                                    marginTop: "0.25rem",
                                    marginBottom: "0.25rem",
                                    backgroundColor: isActive ? "rgba(255, 255, 255, 0.2)" : "transparent",
                                    color: isActive ? "white" : "rgba(255, 255, 255, 0.8)",
                                    boxShadow: isActive
                                        ? "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
                                        : "none",
                                    // Hover effects added
                                }}
                                onMouseEnter={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                                        e.currentTarget.style.color = "white";
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = "transparent";
                                        e.currentTarget.style.color = "rgba(255, 255, 255, 0.8)";
                                    }
                                }}
                                onClick={() => setActiveTab(item.id)}
                            >
                                <IconComponent style={{ width: "1.25rem", height: "1.25rem" }} />
                                {sidebarOpen && <span style={{ marginLeft: "0.75rem", fontWeight: "500" }}>{item.label}</span>}
                            </div>
                        )
                    })}
                </nav>
            </div>

            {/* Main Content */}
            <div
                style={{
                    transitionProperty: "margin-left",
                    transitionDuration: "300ms",
                    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                    marginLeft: sidebarOpen ? "16rem" : "5rem",
                }}
            >
                {/* Header */}
                <header
                    style={{
                        padding: "1rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        backgroundColor: "#1e293b",
                        borderBottomWidth: "1px",
                        borderBottomColor: "#374151",
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center" }}>
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            style={{
                                padding: "0.5rem",
                                borderRadius: "0.5rem",
                                transitionProperty: "background-color",
                                transitionDuration: "150ms",
                                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                                color: "white",
                                backgroundColor: "transparent",
                                border: "none",
                                cursor: "pointer",
                            }}
                        >
                            <Menu style={{ width: "1.25rem", height: "1.25rem" }} />
                        </button>
                        <h1 style={{ marginLeft: "1rem", fontSize: "1.5rem", fontWeight: "bold", color: "white" }}>
                            Department Dashboard
                        </h1>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <button
                            style={{
                                position: "relative",
                                padding: "0.5rem",
                                borderRadius: "0.5rem",
                                transitionProperty: "background-color",
                                transitionDuration: "150ms",
                                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                                color: "white",
                                backgroundColor: "transparent",
                                border: "none",
                                cursor: "pointer",
                            }}
                        >
                            <Bell style={{ width: "1.25rem", height: "1.25rem" }} />
                            <span
                                style={{
                                    position: "absolute",
                                    top: "-0.25rem",
                                    right: "-0.25rem",
                                    backgroundColor: "#ef4444",
                                    color: "white",
                                    fontSize: "0.75rem",
                                    borderRadius: "9999px",
                                    width: "1.25rem",
                                    height: "1.25rem",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                3
                            </span>
                        </button>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <div
                                style={{
                                    width: "2rem",
                                    height: "2rem",
                                    background: "linear-gradient(to right, #8b5cf6, #3b82f6)",
                                    borderRadius: "9999px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <User style={{ width: "1rem", height: "1rem", color: "white" }} />
                            </div>
                            <span style={{ fontWeight: "500", color: "white" }}>Admin User</span>
                        </div>
                    </div>
                </header>

                <div style={{ padding: "1.5rem" }}>
                    {/* Stats Cards */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", // Simplified for responsiveness
                            gap: "1.5rem",
                            marginBottom: "2rem",
                        }}
                    >
                        <div
                            style={{
                                padding: "1.5rem",
                                backgroundColor: "#1e293b",
                                borderRadius: "1rem", // rounded-2xl
                                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                                border: "1px solid #374151",
                                transitionProperty: "all",
                                transitionDuration: "300ms",
                                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                                // Hover effects omitted
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <div>
                                    <p style={{ fontSize: "0.875rem", fontWeight: "500", color: "#9ca3af" }}>Total Students</p>
                                    <p style={{ fontSize: "1.875rem", fontWeight: "bold", color: "white" }}>{students.length}</p>
                                </div>
                                <div style={{ padding: "0.75rem", backgroundColor: "rgba(59, 130, 246, 0.2)", borderRadius: "9999px" }}>
                                    <Users style={{ width: "1.5rem", height: "1.5rem", color: "#60a5fa" }} />
                                </div>
                            </div>
                        </div>
                        <div
                            style={{
                                padding: "1.5rem",
                                backgroundColor: "#1e293b",
                                borderRadius: "1rem",
                                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                                border: "1px solid #374151",
                                transitionProperty: "all",
                                transitionDuration: "300ms",
                                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <div>
                                    <p style={{ fontSize: "0.875rem", fontWeight: "500", color: "#9ca3af" }}>Total Teachers</p>
                                    <p style={{ fontSize: "1.875rem", fontWeight: "bold", color: "white" }}>{teachers.length}</p>
                                </div>
                                <div style={{ padding: "0.75rem", backgroundColor: "rgba(16, 185, 129, 0.2)", borderRadius: "9999px" }}>
                                    <GraduationCap style={{ width: "1.5rem", height: "1.5rem", color: "#4ade80" }} />
                                </div>
                            </div>
                        </div>
                        <div
                            style={{
                                padding: "1.5rem",
                                backgroundColor: "#1e293b",
                                borderRadius: "1rem",
                                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                                border: "1px solid #374151",
                                transitionProperty: "all",
                                transitionDuration: "300ms",
                                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <div>
                                    <p style={{ fontSize: "0.875rem", fontWeight: "500", color: "#9ca3af" }}>Total Admins</p>
                                    <p style={{ fontSize: "1.875rem", fontWeight: "bold", color: "white" }}>{admins.length}</p>
                                </div>
                                <div style={{ padding: "0.75rem", backgroundColor: "rgba(168, 85, 247, 0.2)", borderRadius: "9999px" }}>
                                    <Shield style={{ width: "1.5rem", height: "1.5rem", color: "#c084fc" }} />
                                </div>
                            </div>
                        </div>
                        <div
                            style={{
                                padding: "1.5rem",
                                backgroundColor: "#1e293b",
                                borderRadius: "1rem",
                                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                                border: "1px solid #374151",
                                transitionProperty: "all",
                                transitionDuration: "300ms",
                                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <div>
                                    <p style={{ fontSize: "0.875rem", fontWeight: "500", color: "#9ca3af" }}>Active Placements</p>
                                    <p style={{ fontSize: "1.875rem", fontWeight: "bold", color: "white" }}>{placements.length}</p>
                                </div>
                                <div style={{ padding: "0.75rem", backgroundColor: "rgba(249, 115, 22, 0.2)", borderRadius: "9999px" }}>
                                    <Briefcase style={{ width: "1.5rem", height: "1.5rem", color: "#fb923c" }} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Students Tab */}
                    {activeTab === "students" && (
                        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                            <div
                                style={{
                                    padding: "1.5rem",
                                    backgroundColor: "#1e293b",
                                    borderRadius: "1rem",
                                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                                    border: "1px solid #374151",
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                                    <Plus style={{ height: "1.25rem", width: "1.25rem", color: "#c084fc" }} />
                                    <h3 style={{ fontSize: "1.25rem", fontWeight: "600", color: "white" }}>Add New Student</h3>
                                </div>
                                <form
                                    onSubmit={handleStudentSubmit}
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", // Simplified responsiveness
                                        gap: "1rem",
                                    }}
                                >
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="student-name">Student Name</Label>
                                        <Input
                                            id="student-name"
                                            value={studentForm.name}
                                            onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                                            placeholder="Enter student name"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="student-usn">USN</Label>
                                        <Input
                                            id="student-usn"
                                            value={studentForm.usn}
                                            onChange={(e) => setStudentForm({ ...studentForm, usn: e.target.value })}
                                            placeholder="Enter USN"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="student-email">Email</Label>
                                        <Input
                                            id="student-email"
                                            type="email"
                                            value={studentForm.email}
                                            onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                                            placeholder="Enter email"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="student-mobile">Mobile Number</Label>
                                        <Input
                                            id="student-mobile"
                                            value={studentForm.mobile}
                                            onChange={(e) => setStudentForm({ ...studentForm, mobile: e.target.value })}
                                            placeholder="Enter mobile number"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="student-password">Password</Label>
                                        <Input
                                            id="student-password"
                                            type="password"
                                            value={studentForm.password}
                                            onChange={(e) => setStudentForm({ ...studentForm, password: e.target.value })}
                                            placeholder="Set password"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="student-department">Department</Label>
                                        <Select
                                            value={studentForm.department}
                                            onValueChange={(value) => setStudentForm({ ...studentForm, department: value })}
                                        >
                                            <SelectOption value="">Select department</SelectOption>
                                            {departments.map((dept) => (
                                                <SelectOption key={dept} value={dept}>
                                                    {dept}
                                                </SelectOption>
                                            ))}
                                        </Select>
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="student-semester">Semester</Label>
                                        <Select
                                            value={studentForm.semester}
                                            onValueChange={(value) => setStudentForm({ ...studentForm, semester: value })}
                                        >
                                            <SelectOption value="">Select semester</SelectOption>
                                            {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                                                <SelectOption key={sem} value={sem.toString()}>
                                                    {sem}
                                                </SelectOption>
                                            ))}
                                        </Select>
                                    </div>
                                    <div style={{ gridColumn: "span 3 / span 3" }}>
                                        {" "}
                                        {/* md:col-span-2 lg:col-span-3 */}
                                        <button
                                            type="submit"
                                            style={{
                                                width: "100%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                gap: "0.5rem",
                                                borderRadius: "0.75rem",
                                                color: "white",
                                                fontWeight: "600",
                                                paddingTop: "0.75rem",
                                                paddingBottom: "0.75rem",
                                                paddingLeft: "1.5rem",
                                                paddingRight: "1.5rem",
                                                cursor: "pointer",
                                                transitionProperty: "transform, box-shadow",
                                                transitionDuration: "300ms",
                                                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                                                background: "linear-gradient(135deg, #3b82f6 0%, #10b981 100%)",
                                                border: "none",
                                            }}
                                        >
                                            <Plus style={{ height: "1rem", width: "1rem" }} />
                                            Create Student
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div
                                style={{
                                    padding: "1.5rem",
                                    backgroundColor: "#1e293b",
                                    borderRadius: "1rem",
                                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                                    border: "1px solid #374151",
                                }}
                            >
                                <h3 style={{ fontSize: "1.25rem", fontWeight: "600", color: "white", marginBottom: "1rem" }}>
                                    Students List
                                </h3>
                                <div style={{ overflowX: "auto" }}>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Name</TableHead>
                                                <TableHead>USN</TableHead>
                                                <TableHead>Email</TableHead>
                                                <TableHead>Mobile</TableHead>
                                                <TableHead>Password</TableHead> {/* New Table Head */}
                                                <TableHead>Department</TableHead>
                                                <TableHead>Semester</TableHead>
                                                <TableHead>Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {students.map((student) => (
                                                <TableRow key={student.id}>
                                                    <TableCell style={{ fontWeight: "500" }}>{student.name}</TableCell>
                                                    <TableCell>{student.usn}</TableCell>
                                                    <TableCell>{student.email}</TableCell>
                                                    <TableCell>{student.mobile}</TableCell>
                                                    <TableCell>{student.password}</TableCell> {/* New Table Cell */}
                                                    <TableCell>
                                                        <Badge
                                                            variant="secondary"
                                                            style={{
                                                                backgroundColor: "rgba(59, 130, 246, 0.2)",
                                                                color: "#93c5fd",
                                                                borderWidth: "1px",
                                                                borderColor: "rgba(59, 130, 246, 0.3)",
                                                            }}
                                                        >
                                                            {student.department}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell>{student.semester}</TableCell>
                                                    <TableCell>
                                                        <Button variant="destructive" size="sm" onClick={() => deleteStudent(student.id)}>
                                                            <Trash2 style={{ height: "1rem", width: "1rem" }} />
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                    {students.length === 0 && (
                                        <div
                                            style={{
                                                textAlign: "center",
                                                paddingTop: "2rem",
                                                paddingBottom: "2rem",
                                                color: "#9ca3af",
                                                backgroundColor: "#1e293b",
                                                borderBottomLeftRadius: "0.5rem",
                                                borderBottomRightRadius: "0.5rem",
                                            }}
                                        >
                                            No students registered yet
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Teachers Tab */}
                    {activeTab === "teachers" && (
                        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                            <div
                                style={{
                                    padding: "1.5rem",
                                    backgroundColor: "#1e293b",
                                    borderRadius: "1rem",
                                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                                    border: "1px solid #374151",
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                                    <Plus style={{ height: "1.25rem", width: "1.25rem", color: "#4ade80" }} />
                                    <h3 style={{ fontSize: "1.25rem", fontWeight: "600", color: "white" }}>Add New Teacher</h3>
                                </div>
                                <form
                                    onSubmit={handleTeacherSubmit}
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                                        gap: "1rem",
                                    }}
                                >
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="teacher-name">Teacher Name</Label>
                                        <Input
                                            id="teacher-name"
                                            value={teacherForm.name}
                                            onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
                                            placeholder="Enter teacher name"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="teacher-email">Email</Label>
                                        <Input
                                            id="teacher-email"
                                            type="email"
                                            value={teacherForm.email}
                                            onChange={(e) => setTeacherForm({ ...teacherForm, email: e.target.value })}
                                            placeholder="Enter email"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="teacher-mobile">Mobile Number</Label>
                                        <Input
                                            id="teacher-mobile"
                                            value={teacherForm.mobile}
                                            onChange={(e) => setTeacherForm({ ...teacherForm, mobile: e.target.value })}
                                            placeholder="Enter mobile number"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="teacher-password">Password</Label>
                                        <Input
                                            id="teacher-password"
                                            type="password"
                                            value={teacherForm.password}
                                            onChange={(e) => setTeacherForm({ ...teacherForm, password: e.target.value })}
                                            placeholder="Set password"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="teacher-department">Department</Label>
                                        <Select
                                            value={teacherForm.department}
                                            onValueChange={(value) => setTeacherForm({ ...teacherForm, department: value })}
                                        >
                                            <SelectOption value="">Select department</SelectOption>
                                            {departments.map((dept) => (
                                                <SelectOption key={dept} value={dept}>
                                                    {dept}
                                                </SelectOption>
                                            ))}
                                        </Select>
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="teacher-subject">Subject</Label>
                                        <Input
                                            id="teacher-subject"
                                            value={teacherForm.subject}
                                            onChange={(e) => setTeacherForm({ ...teacherForm, subject: e.target.value })}
                                            placeholder="Enter subject"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", gridColumn: "span 2 / span 2" }}>
                                        <Label htmlFor="teacher-experience">Experience (Years)</Label>
                                        <Input
                                            id="teacher-experience"
                                            type="text" // Changed to text to allow multi-digit input
                                            value={teacherForm.experience}
                                            onChange={(e) => setTeacherForm({ ...teacherForm, experience: e.target.value })}
                                            placeholder="Enter experience"
                                        />
                                    </div>
                                    <div style={{ gridColumn: "span 3 / span 3" }}>
                                        <button
                                            type="submit"
                                            style={{
                                                width: "100%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                gap: "0.5rem",
                                                borderRadius: "0.75rem",
                                                color: "white",
                                                fontWeight: "600",
                                                paddingTop: "0.75rem",
                                                paddingBottom: "0.75rem",
                                                paddingLeft: "1.5rem",
                                                paddingRight: "1.5rem",
                                                cursor: "pointer",
                                                transitionProperty: "transform, box-shadow",
                                                transitionDuration: "300ms",
                                                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                                                background: "linear-gradient(135deg, #3b82f6 0%, #10b981 100%)",
                                                border: "none",
                                            }}
                                        >
                                            <Plus style={{ height: "1rem", width: "1rem" }} />
                                            Create Teacher
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div
                                style={{
                                    padding: "1.5rem",
                                    backgroundColor: "#1e293b",
                                    borderRadius: "1rem",
                                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                                    border: "1px solid #374151",
                                }}
                            >
                                <h3 style={{ fontSize: "1.25rem", fontWeight: "600", color: "white", marginBottom: "1rem" }}>
                                    Teachers List
                                </h3>
                                <div style={{ overflowX: "auto" }}>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Name</TableHead>
                                                <TableHead>Email</TableHead>
                                                <TableHead>Mobile</TableHead>
                                                <TableHead>Password</TableHead> {/* New Table Head */}
                                                <TableHead>Department</TableHead>
                                                <TableHead>Subject</TableHead>
                                                <TableHead>Experience</TableHead>
                                                <TableHead>Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {teachers.map((teacher) => (
                                                <TableRow key={teacher.id}>
                                                    <TableCell style={{ fontWeight: "500" }}>{teacher.name}</TableCell>
                                                    <TableCell>{teacher.email}</TableCell>
                                                    <TableCell>{teacher.mobile}</TableCell>
                                                    <TableCell>{teacher.password}</TableCell> {/* New Table Cell */}
                                                    <TableCell>
                                                        <Badge
                                                            variant="secondary"
                                                            style={{
                                                                backgroundColor: "rgba(16, 185, 129, 0.2)",
                                                                color: "#4ade80",
                                                                borderWidth: "1px",
                                                                borderColor: "rgba(16, 185, 129, 0.3)",
                                                            }}
                                                        >
                                                            {teacher.department}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell>{teacher.subject}</TableCell>
                                                    <TableCell>{teacher.experience} years</TableCell>
                                                    <TableCell>
                                                        <Button variant="destructive" size="sm" onClick={() => deleteTeacher(teacher.id)}>
                                                            <Trash2 style={{ height: "1rem", width: "1rem" }} />
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                    {teachers.length === 0 && (
                                        <div
                                            style={{
                                                textAlign: "center",
                                                paddingTop: "2rem",
                                                paddingBottom: "2rem",
                                                color: "#9ca3af",
                                                backgroundColor: "#1e293b",
                                                borderBottomLeftRadius: "0.5rem",
                                                borderBottomRightRadius: "0.5rem",
                                            }}
                                        >
                                            No teachers registered yet
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Admins Tab */}
                    {activeTab === "admins" && (
                        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                            <div
                                style={{
                                    padding: "1.5rem",
                                    backgroundColor: "#1e293b",
                                    borderRadius: "1rem",
                                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                                    border: "1px solid #374151",
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                                    <Plus style={{ height: "1.25rem", width: "1.25rem", color: "#c084fc" }} />
                                    <h3 style={{ fontSize: "1.25rem", fontWeight: "600", color: "white" }}>Add New Admin</h3>
                                </div>
                                <form
                                    onSubmit={handleAdminSubmit}
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                                        gap: "1rem",
                                    }}
                                >
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="admin-name">Admin Name</Label>
                                        <Input
                                            id="admin-name"
                                            value={adminForm.name}
                                            onChange={(e) => setAdminForm({ ...adminForm, name: e.target.value })}
                                            placeholder="Enter admin name"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="admin-email">Email</Label>
                                        <Input
                                            id="admin-email"
                                            type="email"
                                            value={adminForm.email}
                                            onChange={(e) => setAdminForm({ ...adminForm, email: e.target.value })}
                                            placeholder="Enter email"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="admin-phone">Phone Number</Label>
                                        <Input
                                            id="admin-phone"
                                            value={adminForm.phone}
                                            onChange={(e) => setAdminForm({ ...adminForm, phone: e.target.value })}
                                            placeholder="Enter phone number"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="admin-password">Password</Label>
                                        <Input
                                            id="admin-password"
                                            type="password"
                                            value={adminForm.password}
                                            onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                                            placeholder="Set password"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="admin-type">Admin Type</Label>
                                        <Select
                                            value={adminForm.adminType}
                                            onValueChange={(value) => setAdminForm({ ...adminForm, adminType: value })}
                                        >
                                            <SelectOption value="">Select admin type</SelectOption>
                                            {adminTypes.map((type) => (
                                                <SelectOption key={type} value={type}>
                                                    {type}
                                                </SelectOption>
                                            ))}
                                        </Select>
                                    </div>
                                    <div style={{ gridColumn: "1 / -1", marginTop: "1rem" }}>
                                        <button
                                            type="submit"
                                            style={{
                                                width: "100%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                gap: "0.5rem",
                                                borderRadius: "0.75rem",
                                                color: "white",
                                                fontWeight: "600",
                                                paddingTop: "0.75rem",
                                                paddingBottom: "0.75rem",
                                                paddingLeft: "1.5rem",
                                                paddingRight: "1.5rem",
                                                cursor: "pointer",
                                                transitionProperty: "transform, box-shadow",
                                                transitionDuration: "300ms",
                                                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                                                background: "linear-gradient(135deg, #3b82f6 0%, #10b981 100%)",
                                                border: "none",
                                            }}
                                        >
                                            <Plus style={{ height: "1rem", width: "1rem" }} />
                                            Create Admin Account
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div
                                style={{
                                    padding: "1.5rem",
                                    backgroundColor: "#1e293b",
                                    borderRadius: "1rem",
                                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                                    border: "1px solid #374151",
                                }}
                            >
                                <h3 style={{ fontSize: "1.25rem", fontWeight: "600", color: "white", marginBottom: "1rem" }}>
                                    Admins List
                                </h3>
                                <div style={{ overflowX: "auto" }}>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Name</TableHead>
                                                <TableHead>Email</TableHead>
                                                <TableHead>Phone</TableHead>
                                                <TableHead>Password</TableHead> {/* New Table Head */}
                                                <TableHead>Admin Type</TableHead>
                                                <TableHead>Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {admins.map((admin) => (
                                                <TableRow key={admin.id}>
                                                    <TableCell style={{ fontWeight: "500" }}>{admin.name}</TableCell>
                                                    <TableCell>{admin.email}</TableCell>
                                                    <TableCell>{admin.phone}</TableCell>
                                                    <TableCell>{admin.password}</TableCell> {/* New Table Cell */}
                                                    <TableCell>
                                                        <Badge
                                                            variant="secondary"
                                                            style={{
                                                                backgroundColor: "rgba(168, 85, 247, 0.2)",
                                                                color: "#c084fc",
                                                                borderWidth: "1px",
                                                                borderColor: "rgba(168, 85, 247, 0.3)",
                                                            }}
                                                        >
                                                            {admin.adminType}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Button variant="destructive" size="sm" onClick={() => deleteAdmin(admin.id)}>
                                                            <Trash2 style={{ height: "1rem", width: "1rem" }} />
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                    {admins.length === 0 && (
                                        <div
                                            style={{
                                                textAlign: "center",
                                                paddingTop: "2rem",
                                                paddingBottom: "2rem",
                                                color: "#9ca3af",
                                                backgroundColor: "#1e293b",
                                                borderBottomLeftRadius: "0.5rem",
                                                borderBottomRightRadius: "0.5rem",
                                            }}
                                        >
                                            No admin accounts created yet
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Placements Tab */}
                    {activeTab === "placements" && (
                        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                            <div
                                style={{
                                    padding: "1.5rem",
                                    backgroundColor: "#1e293b",
                                    borderRadius: "1rem",
                                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                                    border: "1px solid #374151",
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                                    <Send style={{ height: "1.25rem", width: "1.25rem", color: "#fb923c" }} />
                                    <h3 style={{ fontSize: "1.25rem", fontWeight: "600", color: "white" }}>
                                        Create Placement Notification
                                    </h3>
                                </div>
                                <form
                                    onSubmit={handlePlacementSubmit}
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                                        gap: "1rem",
                                    }}
                                >
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="company-name">Company Name</Label>
                                        <Input
                                            id="company-name"
                                            value={placementForm.companyName}
                                            onChange={(e) => setPlacementForm({ ...placementForm, companyName: e.target.value })}
                                            placeholder="Enter company name"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="position">Position</Label>
                                        <Input
                                            id="position"
                                            value={placementForm.position}
                                            onChange={(e) => setPlacementForm({ ...placementForm, position: e.target.value })}
                                            placeholder="Enter position"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="salary">Salary Package</Label>
                                        <Input
                                            id="salary"
                                            value={placementForm.salary}
                                            onChange={(e) => setPlacementForm({ ...placementForm, salary: e.target.value })}
                                            placeholder="Enter salary package"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="location">Location</Label>
                                        <Input
                                            id="location"
                                            value={placementForm.location}
                                            onChange={(e) => setPlacementForm({ ...placementForm, location: e.target.value })}
                                            placeholder="Enter job location"
                                        />
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Label htmlFor="deadline">Application Deadline</Label>
                                        <Input
                                            id="deadline"
                                            type="date"
                                            value={placementForm.deadline}
                                            onChange={(e) => setPlacementForm({ ...placementForm, deadline: e.target.value })}
                                        />
                                    </div>
                                    <div
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns: "1fr 1fr",
                                            gap: "1rem",
                                            gridColumn: "1 / -1",
                                        }}
                                    >
                                        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                            <Label htmlFor="description">Job Description</Label>
                                            <Textarea
                                                id="description"
                                                value={placementForm.description}
                                                onChange={(e) => setPlacementForm({ ...placementForm, description: e.target.value })}
                                                placeholder="Enter job description"
                                                rows={3}
                                            />
                                        </div>
                                        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                            <Label htmlFor="requirements">Requirements</Label>
                                            <Textarea
                                                id="requirements"
                                                value={placementForm.requirements}
                                                onChange={(e) => setPlacementForm({ ...placementForm, requirements: e.target.value })}
                                                placeholder="Enter job requirements"
                                                rows={3}
                                            />
                                        </div>
                                    </div>
                                    <div style={{ gridColumn: "1 / -1", marginTop: "1rem" }}>
                                        <button
                                            type="submit"
                                            style={{
                                                width: "100%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                gap: "0.5rem",
                                                borderRadius: "0.75rem",
                                                color: "white",
                                                fontWeight: "600",
                                                paddingTop: "0.75rem",
                                                paddingBottom: "0.75rem",
                                                paddingLeft: "1.5rem",
                                                paddingRight: "1.5rem",
                                                cursor: "pointer",
                                                transitionProperty: "transform, box-shadow",
                                                transitionDuration: "300ms",
                                                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                                                background: "linear-gradient(135deg, #3b82f6 0%, #10b981 100%)",
                                                border: "none",
                                            }}
                                        >
                                            <Send style={{ height: "1rem", width: "1rem" }} />
                                            Send Notification to All Students ({students.length})
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div
                                style={{
                                    padding: "1.5rem",
                                    backgroundColor: "#1e293b",
                                    borderRadius: "1rem",
                                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                                    border: "1px solid #374151",
                                }}
                            >
                                <h3 style={{ fontSize: "1.25rem", fontWeight: "600", color: "white", marginBottom: "1rem" }}>
                                    Placement Notifications
                                </h3>
                                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                                    {placements.map((placement) => (
                                        <div
                                            key={placement.id}
                                            style={{
                                                backgroundColor: "#0f172a",
                                                padding: "1rem",
                                                borderRadius: "0.75rem",
                                                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                                                border: "1px solid #374151",
                                                position: "relative",
                                            }}
                                        >
                                            <div
                                                style={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "flex-start",
                                                    marginBottom: "0.5rem",
                                                }}
                                            >
                                                <div>
                                                    <h4 style={{ fontSize: "1.125rem", fontWeight: "600", color: "white" }}>
                                                        {placement.companyName}
                                                    </h4>
                                                    <p style={{ color: "#93c5fd", fontSize: "0.875rem" }}>{placement.position}</p>
                                                    <p style={{ color: "#9ca3af", fontSize: "0.75rem", marginTop: "0.25rem" }}>
                                                        Posted: {placement.createdAt}
                                                    </p>
                                                </div>
                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() => deletePlacement(placement.id)}
                                                    style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}
                                                >
                                                    <Trash2 style={{ height: "1rem", width: "1rem" }} />
                                                </Button>
                                            </div>
                                            <div
                                                style={{
                                                    display: "grid",
                                                    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", // Simplified responsiveness
                                                    columnGap: "1rem",
                                                    fontSize: "0.875rem",
                                                    marginBottom: "0.5rem",
                                                }}
                                            >
                                                <div style={{ color: "#d1d5db" }}>
                                                    <span style={{ fontWeight: "500", color: "white" }}>Salary:</span> {placement.salary || "N/A"}
                                                </div>
                                                <div style={{ color: "#d1d5db" }}>
                                                    <span style={{ fontWeight: "500", color: "white" }}>Location:</span>{" "}
                                                    {placement.location || "N/A"}
                                                </div>
                                                <div style={{ color: "#d1d5db" }}>
                                                    <span style={{ fontWeight: "500", color: "white" }}>Deadline:</span> {placement.deadline}
                                                </div>
                                            </div>
                                            <div style={{ marginTop: "0.5rem" }}>
                                                <p style={{ fontSize: "0.875rem", color: "#d1d5db" }}>{placement.description}</p>
                                            </div>
                                            {placement.requirements && (
                                                <div style={{ marginTop: "0.5rem" }}>
                                                    <span style={{ fontWeight: "500", fontSize: "0.875rem", color: "white" }}>Requirements:</span>
                                                    <p style={{ fontSize: "0.875rem", color: "#d1d5db" }}>{placement.requirements}</p>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                    {placements.length === 0 && (
                                        <div
                                            style={{
                                                textAlign: "center",
                                                paddingTop: "2rem",
                                                paddingBottom: "2rem",
                                                color: "#9ca3af",
                                                backgroundColor: "#1e293b",
                                                borderBottomLeftRadius: "0.5rem",
                                                borderBottomRightRadius: "0.5rem",
                                            }}
                                        >
                                            No placement notifications sent yet
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}