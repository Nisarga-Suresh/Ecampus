"use client"

import { useState, useEffect, useCallback } from "react"
import {
    Briefcase,
    FileText,
    Calendar,
    MapPin,
    Clock,
    DollarSign,
    Building,
    User,
    Phone,
    Mail,
    HelpCircle,
    X,
    Search,
    Filter,
    CheckCircle,
    Eye,
    CalendarIcon,
    FileCheck,
    Timer,
    ArrowRight,
    ArrowLeft,
    Hourglass,
} from "lucide-react"

const PlacementPortal = () => {
    const [activeSection, setActiveSection] = useState("apply")
    const [showHelp, setShowHelp] = useState(false)
    const [showJobDetails, setShowJobDetails] = useState(false)
    const [showAssessment, setShowAssessment] = useState(false)
    const [selectedJob, setSelectedJob] = useState(null)
    const [selectedInterview, setSelectedInterview] = useState(null)
    const [searchTerm, setSearchTerm] = useState("")

    // Assessment state
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [answers, setAnswers] = useState({})
    const [timeLeft, setTimeLeft] = useState(1800) // 30 minutes in seconds
    const [assessmentStarted, setAssessmentStarted] = useState(false)
    const [assessmentCompleted, setAssessmentCompleted] = useState(false)

    // Initialize applied jobs as empty for new users
    const [appliedJobs, setAppliedJobs] = useState([])

    // Aptitude questions
    const aptitudeQuestions = [
        {
            id: 1,
            question: "If a train travels 120 km in 2 hours, what is its average speed?",
            options: ["50 km/h", "60 km/h", "70 km/h", "80 km/h"],
            correct: 1,
            type: "quantitative",
        },
        {
            id: 2,
            question: "Complete the series: 2, 6, 12, 20, 30, ?",
            options: ["40", "42", "44", "46"],
            correct: 1,
            type: "logical",
        },
        {
            id: 3,
            question: "Choose the word that is most similar to 'METICULOUS':",
            options: ["Careless", "Precise", "Quick", "Loud"],
            correct: 1,
            type: "verbal",
        },
        {
            id: 4,
            question: "If 5x + 3 = 23, what is the value of x?",
            options: ["3", "4", "5", "6"],
            correct: 1,
            type: "quantitative",
        },
        {
            id: 5,
            question: "Which number comes next in the sequence: 1, 4, 9, 16, 25, ?",
            options: ["30", "32", "36", "40"],
            correct: 2,
            type: "logical",
        },
        {
            id: 6,
            question: "Choose the antonym of 'ABUNDANT':",
            options: ["Plentiful", "Scarce", "Rich", "Full"],
            correct: 1,
            type: "verbal",
        },
        {
            id: 7,
            question: "A rectangle has length 15 cm and width 8 cm. What is its area?",
            options: ["120 sq cm", "130 sq cm", "140 sq cm", "150 sq cm"],
            correct: 0,
            type: "quantitative",
        },
        {
            id: 8,
            question: "If all roses are flowers and some flowers are red, which statement is definitely true?",
            options: ["All roses are red", "Some roses are red", "No roses are red", "Some roses may be red"],
            correct: 3,
            type: "logical",
        },
        {
            id: 9,
            question: "Choose the word that best completes: 'Book is to Library as Car is to ____'",
            options: ["Road", "Garage", "Driver", "Engine"],
            correct: 1,
            type: "verbal",
        },
        {
            id: 10,
            question: "What is 25% of 80?",
            options: ["15", "20", "25", "30"],
            correct: 1,
            type: "quantitative",
        },
    ]

    // Function to get future dates for interviews
    const getFutureDate = (daysFromNow) => {
        const date = new Date()
        date.setDate(date.getDate() + daysFromNow)
        return date.toISOString().split("T")[0]
    }

    // Function to get future date for next steps
    const getFutureDateTime = (daysFromNow) => {
        const date = new Date()
        date.setDate(date.getDate() + daysFromNow)
        return {
            date: date.toISOString().split("T")[0],
            time: "10:00 AM",
        }
    }

    const handleSubmitAssessment = useCallback(() => {
        setAssessmentCompleted(true)
        setAssessmentStarted(false)

        let score = 0
        aptitudeQuestions.forEach((question) => {
            if (answers[question.id] === question.correct) {
                score++
            }
        })
        const percentage = Math.round((score / aptitudeQuestions.length) * 100)

        setTimeout(() => {
            alert(
                `🎉 Assessment Completed!\n\nYour Score: ${score}/${aptitudeQuestions.length} (${percentage}%)\n\nThank you for taking the assessment. Results will be shared within 2-3 business days.`,
            )
            setShowAssessment(false)

            setAppliedJobs((prev) =>
                prev.map((job) =>
                    job.company === selectedInterview?.company
                        ? {
                            ...job,
                            status: "Assessment Completed",
                            statusColor: { backgroundColor: "#3b82f6", color: "#ffffff" },
                            nextStep: "Waiting for Next Round",
                            nextStepDate: null,
                            nextStepTime: null,
                            details:
                                "You have successfully completed the technical assessment. Our team is currently evaluating your performance and will notify you about the next round within 5-7 business days.",
                            waitingMessage: "Results under evaluation. Next round details will be shared soon.",
                        }
                        : job,
                ),
            )
        }, 1000)
    }, [answers, selectedInterview?.company, setAppliedJobs])

    // Timer effect
    useEffect(() => {
        let timer
        if (assessmentStarted && !assessmentCompleted && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        handleSubmitAssessment()
                        return 0
                    }
                    return prev - 1
                })
            }, 1000)
        }
        return () => clearInterval(timer)
    }, [assessmentStarted, assessmentCompleted, timeLeft, handleSubmitAssessment])

    // Format time
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }

    // Sample job data
    const availableJobs = [
        {
            id: 1,
            title: "Software Engineer",
            company: "TechCorp Inc.",
            location: "Bangalore, India",
            salary: "₹8-12 LPA",
            type: "Full-time",
            description: "Join our dynamic team to build cutting-edge software solutions.",
            requirements: ["React", "Node.js", "JavaScript", "Problem Solving"],
            posted: "2 days ago",
            logo: "🏢",
        },
        {
            id: 2,
            title: "Data Scientist",
            company: "DataTech Solutions",
            location: "Mumbai, India",
            salary: "₹10-15 LPA",
            type: "Full-time",
            description: "Analyze complex data sets to drive business insights.",
            requirements: ["Python", "Machine Learning", "SQL", "Statistics"],
            posted: "1 day ago",
            logo: "📊",
        },
        {
            id: 3,
            title: "UI/UX Designer",
            company: "DesignHub",
            location: "Pune, India",
            salary: "₹6-9 LPA",
            type: "Full-time",
            description: "Create beautiful and intuitive user experiences.",
            requirements: ["Figma", "Adobe XD", "User Research", "Prototyping"],
            posted: "3 days ago",
            logo: "🎨",
        },
    ]

    // State to track which jobs have been applied to
    const [appliedJobIds, setAppliedJobIds] = useState([])

    // Interviews with real-time dates (always future dates)
    const interviews = [
        {
            id: 1,
            title: "Technical Interview",
            company: "TechGiant Corp.",
            date: getFutureDate(2), // 2 days from now
            time: "10:00 AM",
            type: "Aptitude Assessment",
            interviewer: "John Smith",
            status: "Scheduled",
            round: "Round 1",
            description: "Online aptitude test covering quantitative, logical, and verbal reasoning",
        },
        {
            id: 2,
            title: "HR Interview",
            company: "InnovateLabs",
            date: getFutureDate(5), // 5 days from now
            time: "2:00 PM",
            type: "Video Call",
            interviewer: "Sarah Johnson",
            status: "Scheduled",
            round: "Final Round",
            description: "Final round discussion with HR team",
        },
        {
            id: 3,
            title: "System Design Interview",
            company: "CloudTech Solutions",
            date: getFutureDate(7), // 7 days from now
            time: "11:30 AM",
            type: "In-person",
            interviewer: "Mike Chen",
            status: "Scheduled",
            round: "Round 2",
            description: "System design and architecture discussion",
        },
    ]

    const sidebarItems = [
        { id: "apply", label: "Apply Jobs", icon: Briefcase },
        { id: "applied", label: "Applied Jobs", icon: FileText },
        { id: "interview", label: "Interviews", icon: Calendar },
    ]

    // Function to handle job application
    const handleApplyJob = (job) => {
        if (appliedJobIds.includes(job.id)) {
            alert("You have already applied for this job!")
            return
        }

        alert(
            `✅ Application Submitted Successfully!\n\nJob: ${job.title}\nCompany: ${job.company}\n\nYour application has been submitted and is under review. You will be notified about the next steps via email.`,
        )

        const futureDate = getFutureDateTime(3) // 3 days from now for next step

        const newAppliedJob = {
            id: Date.now(), // Use timestamp for unique ID
            title: job.title,
            company: job.company,
            appliedDate: new Date().toISOString().split("T")[0], // Today's date
            status: "Under Review",
            statusColor: { backgroundColor: "#f59e0b", color: "#ffffff" },
            nextStep: "Initial Screening",
            nextStepDate: futureDate.date,
            nextStepTime: futureDate.time,
            details:
                "Your application has been received and is currently under review. Our HR team will contact you within 3-5 business days for the initial screening process.",
            waitingMessage: null,
        }

        setAppliedJobs((prev) => [newAppliedJob, ...prev])
        setAppliedJobIds((prev) => [...prev, job.id])

        setTimeout(() => {
            setActiveSection("applied")
        }, 1000)
    }

    // Function to handle view details
    const handleViewDetails = (job) => {
        setSelectedJob(job)
        setShowJobDetails(true)
    }

    // Function to start assessment
    const handleJoinInterview = (interview) => {
        if (interview.type === "Aptitude Assessment") {
            setSelectedInterview(interview)
            setShowAssessment(true)
            setCurrentQuestion(0)
            setAnswers({})
            setTimeLeft(1800)
            setAssessmentStarted(false)
            setAssessmentCompleted(false)
        } else {
            alert(`Joining ${interview.type} for ${interview.title} at ${interview.company}`)
        }
    }

    // Function to start assessment
    const startAssessment = () => {
        setAssessmentStarted(true)
    }

    // Function to handle answer selection
    const handleAnswerSelect = (questionId, answerIndex) => {
        setAnswers((prev) => ({
            ...prev,
            [questionId]: answerIndex,
        }))
    }

    // Function to go to next question
    const nextQuestion = () => {
        if (currentQuestion < aptitudeQuestions.length - 1) {
            setCurrentQuestion((prev) => prev + 1)
        }
    }

    // Function to go to previous question
    const prevQuestion = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion((prev) => prev - 1)
        }
    }

    const JobCard = ({ job }) => {
        const isApplied = appliedJobIds.includes(job.id)
        return (
            <div
                style={{
                    backgroundColor: "#1e293b",
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
                    border: "1px solid #334155",
                    padding: "24px",
                    marginBottom: "16px",
                    transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)"
                    e.currentTarget.style.boxShadow = "0 8px 25px rgba(59, 130, 246, 0.15)"
                }}
                onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)"
                    e.currentTarget.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.3)"
                }}
            >
                <div
                    style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "16px" }}
                >
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "16px", flex: 1 }}>
                        <div
                            style={{
                                width: "48px",
                                height: "48px",
                                background: "linear-gradient(135deg, #3b82f6, #10b981)",
                                borderRadius: "8px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "20px",
                                flexShrink: 0,
                            }}
                        >
                            {job.logo}
                        </div>
                        <div style={{ flex: 1 }}>
                            <div
                                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}
                            >
                                <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#ffffff", margin: 0 }}>{job.title}</h3>
                                <span
                                    style={{
                                        background: "linear-gradient(135deg, #3b82f6, #10b981)",
                                        color: "#ffffff",
                                        padding: "4px 12px",
                                        borderRadius: "20px",
                                        fontSize: "14px",
                                        fontWeight: "500",
                                    }}
                                >
                                    {job.type}
                                </span>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", color: "#cbd5e1", marginBottom: "12px" }}>
                                <Building style={{ width: "16px", height: "16px", marginRight: "4px" }} />
                                <span style={{ fontSize: "14px" }}>{job.company}</span>
                            </div>
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "24px",
                                    fontSize: "14px",
                                    color: "#e2e8f0",
                                    marginBottom: "16px",
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center" }}>
                                    <MapPin style={{ width: "16px", height: "16px", marginRight: "4px" }} />
                                    <span>{job.location}</span>
                                </div>
                                <div style={{ display: "flex", alignItems: "center" }}>
                                    <DollarSign style={{ width: "16px", height: "16px", marginRight: "4px" }} />
                                    <span>{job.salary}</span>
                                </div>
                                <div style={{ display: "flex", alignItems: "center" }}>
                                    <Clock style={{ width: "16px", height: "16px", marginRight: "4px" }} />
                                    <span>Posted {job.posted}</span>
                                </div>
                            </div>
                            <p
                                style={{
                                    color: "#cbd5e1",
                                    fontSize: "14px",
                                    lineHeight: "1.5",
                                    marginBottom: "16px",
                                    margin: "0 0 16px 0",
                                }}
                            >
                                {job.description}
                            </p>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                                {job.requirements.map((skill, index) => (
                                    <span
                                        key={index}
                                        style={{
                                            backgroundColor: "#334155",
                                            color: "#e2e8f0",
                                            padding: "4px 12px",
                                            borderRadius: "20px",
                                            fontSize: "12px",
                                            fontWeight: "500",
                                        }}
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button
                        onClick={() => handleApplyJob(job)}
                        disabled={isApplied}
                        style={{
                            padding: "10px 24px",
                            borderRadius: "8px",
                            fontWeight: "500",
                            transition: "all 0.3s ease",
                            border: "none",
                            cursor: isApplied ? "not-allowed" : "pointer",
                            background: isApplied ? "#6b7280" : "linear-gradient(135deg, #3b82f6, #10b981)",
                            color: "#ffffff",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "14px",
                        }}
                        onMouseOver={(e) => {
                            if (!isApplied) {
                                e.target.style.transform = "translateY(-1px)"
                                e.target.style.boxShadow = "0 4px 12px rgba(59, 130, 246, 0.4)"
                            }
                        }}
                        onMouseOut={(e) => {
                            if (!isApplied) {
                                e.target.style.transform = "translateY(0)"
                                e.target.style.boxShadow = "none"
                            }
                        }}
                    >
                        {isApplied ? (
                            <>
                                <CheckCircle style={{ width: "16px", height: "16px" }} />
                                Applied
                            </>
                        ) : (
                            "Apply Now"
                        )}
                    </button>
                </div>
            </div>
        )
    }

    const AppliedJobCard = ({ job }) => {
        const isWaiting = job.status.includes("Waiting") || job.status === "Assessment Completed"
        return (
            <div
                style={{
                    backgroundColor: "#1e293b",
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
                    border: "1px solid #334155",
                    padding: "24px",
                    marginBottom: "16px",
                    transition: "all 0.3s ease",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                        <div
                            style={{
                                width: "40px",
                                height: "40px",
                                background: isWaiting
                                    ? "linear-gradient(135deg, #f59e0b, #ef4444)"
                                    : "linear-gradient(135deg, #3b82f6, #10b981)",
                                borderRadius: "8px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "18px",
                            }}
                        >
                            {isWaiting ? "⏳" : "💼"}
                        </div>
                        <div>
                            <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#ffffff", margin: "0 0 4px 0" }}>
                                {job.title}
                            </h3>
                            <p style={{ color: "#cbd5e1", fontSize: "14px", margin: "0 0 4px 0" }}>{job.company}</p>
                            <p style={{ fontSize: "12px", color: "#e2e8f0", margin: 0 }}>
                                Applied on: {new Date(job.appliedDate).toLocaleDateString()}
                            </p>
                            {job.waitingMessage && (
                                <div
                                    style={{
                                        marginTop: "8px",
                                        padding: "8px 12px",
                                        backgroundColor: "#334155",
                                        borderRadius: "6px",
                                        border: "1px solid #f59e0b",
                                    }}
                                >
                                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                        <Hourglass style={{ width: "14px", height: "14px", color: "#f59e0b" }} />
                                        <span style={{ fontSize: "12px", color: "#f59e0b", fontWeight: "500" }}>{job.waitingMessage}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <span
                            style={{
                                padding: "6px 12px",
                                borderRadius: "20px",
                                fontSize: "12px",
                                fontWeight: "500",
                                ...job.statusColor,
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                            }}
                        >
                            {isWaiting && <Hourglass style={{ width: "12px", height: "12px" }} />}
                            {job.status}
                        </span>
                        <button
                            onClick={() => handleViewDetails(job)}
                            style={{
                                color: "#3b82f6",
                                fontWeight: "500",
                                fontSize: "14px",
                                padding: "8px 16px",
                                border: "1px solid #334155",
                                borderRadius: "8px",
                                backgroundColor: "#1e293b",
                                cursor: "pointer",
                                transition: "all 0.3s ease",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                            }}
                            onMouseOver={(e) => {
                                e.target.style.backgroundColor = "#334155"
                                e.target.style.borderColor = "#3b82f6"
                                e.target.style.transform = "translateY(-1px)"
                            }}
                            onMouseOut={(e) => {
                                e.target.style.backgroundColor = "#1e293b"
                                e.target.style.borderColor = "#334155"
                                e.target.style.transform = "translateY(0)"
                            }}
                        >
                            <Eye style={{ width: "14px", height: "14px" }} />
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    // Assessment Modal Component
    const AssessmentModal = () => {
        const question = aptitudeQuestions[currentQuestion]
        const progress = ((currentQuestion + 1) / aptitudeQuestions.length) * 100
        const answeredQuestions = Object.keys(answers).length

        if (!assessmentStarted && !assessmentCompleted) {
            return (
                <div
                    style={{
                        position: "fixed",
                        inset: 0,
                        backgroundColor: "rgba(0, 0, 0, 0.8)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 50,
                        padding: "16px",
                    }}
                >
                    <div
                        style={{
                            backgroundColor: "#1e293b",
                            borderRadius: "12px",
                            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                            maxWidth: "600px",
                            width: "100%",
                            padding: "32px",
                            textAlign: "center",
                            border: "1px solid #334155",
                        }}
                    >
                        <div style={{ fontSize: "48px", marginBottom: "16px" }}>📝</div>
                        <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "#ffffff", marginBottom: "16px" }}>
                            Aptitude Assessment
                        </h2>
                        <p style={{ color: "#cbd5e1", marginBottom: "8px", fontSize: "16px" }}>
                            {selectedInterview?.company} - {selectedInterview?.title}
                        </p>
                        <p style={{ color: "#e2e8f0", marginBottom: "24px", fontSize: "14px", lineHeight: "1.6" }}>
                            This assessment contains {aptitudeQuestions.length} questions covering quantitative, logical, and verbal
                            reasoning. You have 30 minutes to complete all questions.
                        </p>
                        <div
                            style={{
                                backgroundColor: "#334155",
                                padding: "16px",
                                borderRadius: "8px",
                                marginBottom: "24px",
                                textAlign: "left",
                            }}
                        >
                            <h4 style={{ fontSize: "14px", fontWeight: "600", color: "#ffffff", marginBottom: "8px" }}>
                                Instructions:
                            </h4>
                            <ul style={{ fontSize: "12px", color: "#cbd5e1", margin: 0, paddingLeft: "16px" }}>
                                <li>Read each question carefully before selecting your answer</li>
                                <li>You can navigate between questions using Next/Previous buttons</li>
                                <li>Make sure to answer all questions before submitting</li>
                                <li>The timer will start once you begin the assessment</li>
                            </ul>
                        </div>
                        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
                            <button
                                onClick={() => setShowAssessment(false)}
                                style={{
                                    padding: "12px 24px",
                                    border: "1px solid #334155",
                                    borderRadius: "8px",
                                    backgroundColor: "#1e293b",
                                    color: "#e2e8f0",
                                    cursor: "pointer",
                                    fontSize: "14px",
                                    fontWeight: "500",
                                    transition: "all 0.3s ease",
                                }}
                                onMouseOver={(e) => {
                                    e.target.style.backgroundColor = "#334155"
                                }}
                                onMouseOut={(e) => {
                                    e.target.style.backgroundColor = "#1e293b"
                                }}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={startAssessment}
                                style={{
                                    padding: "12px 24px",
                                    borderRadius: "8px",
                                    background: "linear-gradient(135deg, #3b82f6, #10b981)",
                                    color: "#ffffff",
                                    border: "none",
                                    cursor: "pointer",
                                    fontSize: "14px",
                                    fontWeight: "500",
                                    transition: "all 0.3s ease",
                                }}
                                onMouseOver={(e) => {
                                    e.target.style.transform = "translateY(-1px)"
                                    e.target.style.boxShadow = "0 4px 12px rgba(59, 130, 246, 0.4)"
                                }}
                                onMouseOut={(e) => {
                                    e.target.style.transform = "translateY(0)"
                                    e.target.style.boxShadow = "none"
                                }}
                            >
                                Start Assessment
                            </button>
                        </div>
                    </div>
                </div>
            )
        }

        if (assessmentCompleted) {
            const score = aptitudeQuestions.reduce((acc, q) => {
                return acc + (answers[q.id] === q.correct ? 1 : 0)
            }, 0)
            const percentage = Math.round((score / aptitudeQuestions.length) * 100)

            return (
                <div
                    style={{
                        position: "fixed",
                        inset: 0,
                        backgroundColor: "rgba(0, 0, 0, 0.8)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 50,
                        padding: "16px",
                    }}
                >
                    <div
                        style={{
                            backgroundColor: "#1e293b",
                            borderRadius: "12px",
                            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                            maxWidth: "500px",
                            width: "100%",
                            padding: "32px",
                            textAlign: "center",
                            border: "1px solid #334155",
                        }}
                    >
                        <div style={{ fontSize: "48px", marginBottom: "16px" }}>🎉</div>
                        <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "#ffffff", marginBottom: "16px" }}>
                            Assessment Completed!
                        </h2>
                        <div style={{ backgroundColor: "#334155", padding: "20px", borderRadius: "8px", marginBottom: "24px" }}>
                            <div style={{ fontSize: "32px", fontWeight: "bold", color: "#10b981", marginBottom: "8px" }}>
                                {score}/{aptitudeQuestions.length}
                            </div>
                            <div style={{ fontSize: "18px", color: "#10b981", fontWeight: "600" }}>{percentage}% Score</div>
                        </div>
                        <p style={{ color: "#cbd5e1", marginBottom: "24px", fontSize: "14px" }}>
                            Thank you for completing the assessment. Your results will be reviewed and you'll be notified about the
                            next steps within 2-3 business days.
                        </p>
                        <button
                            onClick={() => setShowAssessment(false)}
                            style={{
                                padding: "12px 24px",
                                borderRadius: "8px",
                                background: "linear-gradient(135deg, #3b82f6, #10b981)",
                                color: "#ffffff",
                                border: "none",
                                cursor: "pointer",
                                fontSize: "14px",
                                fontWeight: "500",
                                transition: "all 0.3s ease",
                            }}
                            onMouseOver={(e) => {
                                e.target.style.transform = "translateY(-1px)"
                                e.target.style.boxShadow = "0 4px 12px rgba(59, 130, 246, 0.4)"
                            }}
                            onMouseOut={(e) => {
                                e.target.style.transform = "translateY(0)"
                                e.target.style.boxShadow = "none"
                            }}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )
        }

        return (
            <div
                style={{
                    position: "fixed",
                    inset: 0,
                    backgroundColor: "rgba(0, 0, 0, 0.8)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 50,
                    padding: "16px",
                }}
            >
                <div
                    style={{
                        backgroundColor: "#1e293b",
                        borderRadius: "12px",
                        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                        maxWidth: "800px",
                        width: "100%",
                        maxHeight: "90vh",
                        display: "flex",
                        flexDirection: "column",
                        border: "1px solid #334155",
                    }}
                >
                    {/* Header */}
                    <div
                        style={{
                            padding: "24px",
                            borderBottom: "1px solid #334155",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <div>
                            <h2 style={{ fontSize: "20px", fontWeight: "bold", color: "#ffffff", margin: "0 0 4px 0" }}>
                                Aptitude Assessment
                            </h2>
                            <p style={{ fontSize: "14px", color: "#cbd5e1", margin: 0 }}>
                                {selectedInterview?.company} - {selectedInterview?.title}
                            </p>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#ef4444" }}>
                                <Timer style={{ width: "16px", height: "16px" }} />
                                <span style={{ fontSize: "16px", fontWeight: "600" }}>{formatTime(timeLeft)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div style={{ padding: "16px 24px", borderBottom: "1px solid #334155" }}>
                        <div
                            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}
                        >
                            <span style={{ fontSize: "14px", color: "#cbd5e1" }}>
                                Question {currentQuestion + 1} of {aptitudeQuestions.length}
                            </span>
                            <span style={{ fontSize: "14px", color: "#cbd5e1" }}>
                                Answered: {answeredQuestions}/{aptitudeQuestions.length}
                            </span>
                        </div>
                        <div style={{ width: "100%", backgroundColor: "#334155", borderRadius: "4px", height: "8px" }}>
                            <div
                                style={{
                                    width: `${progress}%`,
                                    background: "linear-gradient(135deg, #3b82f6, #10b981)",
                                    borderRadius: "4px",
                                    height: "100%",
                                    transition: "width 0.3s ease",
                                }}
                            />
                        </div>
                    </div>

                    {/* Question Content */}
                    <div style={{ flex: 1, padding: "24px", overflowY: "auto" }}>
                        <div style={{ marginBottom: "16px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                                <span
                                    style={{
                                        backgroundColor:
                                            question.type === "quantitative"
                                                ? "#3b82f6"
                                                : question.type === "logical"
                                                    ? "#f59e0b"
                                                    : "#10b981",
                                        color: "#ffffff",
                                        padding: "4px 8px",
                                        borderRadius: "12px",
                                        fontSize: "12px",
                                        fontWeight: "500",
                                        textTransform: "capitalize",
                                    }}
                                >
                                    {question.type}
                                </span>
                            </div>
                            <h3
                                style={{
                                    fontSize: "18px",
                                    fontWeight: "600",
                                    color: "#ffffff",
                                    lineHeight: "1.5",
                                    margin: "0 0 24px 0",
                                }}
                            >
                                {question.question}
                            </h3>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                            {question.options.map((option, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleAnswerSelect(question.id, index)}
                                    style={{
                                        padding: "16px",
                                        border: `2px solid ${answers[question.id] === index ? "#3b82f6" : "#334155"}`,
                                        borderRadius: "8px",
                                        backgroundColor: answers[question.id] === index ? "#334155" : "#1e293b",
                                        color: answers[question.id] === index ? "#3b82f6" : "#e2e8f0",
                                        cursor: "pointer",
                                        textAlign: "left",
                                        fontSize: "14px",
                                        transition: "all 0.3s ease",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "12px",
                                    }}
                                    onMouseOver={(e) => {
                                        if (answers[question.id] !== index) {
                                            e.target.style.borderColor = "#6b7280"
                                            e.target.style.backgroundColor = "#334155"
                                        }
                                    }}
                                    onMouseOut={(e) => {
                                        if (answers[question.id] !== index) {
                                            e.target.style.borderColor = "#334155"
                                            e.target.style.backgroundColor = "#1e293b"
                                        }
                                    }}
                                >
                                    <div
                                        style={{
                                            width: "20px",
                                            height: "20px",
                                            borderRadius: "50%",
                                            border: `2px solid ${answers[question.id] === index ? "#3b82f6" : "#6b7280"}`,
                                            backgroundColor: answers[question.id] === index ? "#3b82f6" : "transparent",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                        }}
                                    >
                                        {answers[question.id] === index && (
                                            <div style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#ffffff" }} />
                                        )}
                                    </div>
                                    <span>
                                        {String.fromCharCode(65 + index)}. {option}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Footer */}
                    <div
                        style={{
                            padding: "24px",
                            borderTop: "1px solid #334155",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <button
                            onClick={prevQuestion}
                            disabled={currentQuestion === 0}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                padding: "10px 16px",
                                border: "1px solid #334155",
                                borderRadius: "8px",
                                backgroundColor: currentQuestion === 0 ? "#334155" : "#1e293b",
                                color: currentQuestion === 0 ? "#6b7280" : "#e2e8f0",
                                cursor: currentQuestion === 0 ? "not-allowed" : "pointer",
                                fontSize: "14px",
                                fontWeight: "500",
                                transition: "all 0.3s ease",
                            }}
                            onMouseOver={(e) => {
                                if (currentQuestion !== 0) {
                                    e.target.style.backgroundColor = "#334155"
                                }
                            }}
                            onMouseOut={(e) => {
                                if (currentQuestion !== 0) {
                                    e.target.style.backgroundColor = "#1e293b"
                                }
                            }}
                        >
                            <ArrowLeft style={{ width: "16px", height: "16px" }} />
                            Previous
                        </button>
                        <div style={{ display: "flex", gap: "12px" }}>
                            {currentQuestion === aptitudeQuestions.length - 1 ? (
                                <button
                                    onClick={handleSubmitAssessment}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "8px",
                                        padding: "10px 20px",
                                        borderRadius: "8px",
                                        backgroundColor: "#ef4444",
                                        color: "#ffffff",
                                        border: "none",
                                        cursor: "pointer",
                                        fontSize: "14px",
                                        fontWeight: "500",
                                        transition: "all 0.3s ease",
                                    }}
                                    onMouseOver={(e) => {
                                        e.target.style.backgroundColor = "#dc2626"
                                        e.target.style.transform = "translateY(-1px)"
                                    }}
                                    onMouseOut={(e) => {
                                        e.target.style.backgroundColor = "#ef4444"
                                        e.target.style.transform = "translateY(0)"
                                    }}
                                >
                                    Submit Assessment
                                </button>
                            ) : (
                                <button
                                    onClick={nextQuestion}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "8px",
                                        padding: "10px 16px",
                                        borderRadius: "8px",
                                        background: "linear-gradient(135deg, #3b82f6, #10b981)",
                                        color: "#ffffff",
                                        border: "none",
                                        cursor: "pointer",
                                        fontSize: "14px",
                                        fontWeight: "500",
                                        transition: "all 0.3s ease",
                                    }}
                                    onMouseOver={(e) => {
                                        e.target.style.transform = "translateY(-1px)"
                                        e.target.style.boxShadow = "0 4px 12px rgba(59, 130, 246, 0.4)"
                                    }}
                                    onMouseOut={(e) => {
                                        e.target.style.transform = "translateY(0)"
                                        e.target.style.boxShadow = "none"
                                    }}
                                >
                                    Next
                                    <ArrowRight style={{ width: "16px", height: "16px" }} />
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    // Job Details Modal Component
    const JobDetailsModal = () => (
        <div
            style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 50,
                padding: "16px",
            }}
        >
            <div
                style={{
                    backgroundColor: "#1e293b",
                    borderRadius: "12px",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                    maxWidth: "600px",
                    width: "100%",
                    maxHeight: "80vh",
                    overflowY: "auto",
                    border: "1px solid #334155",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "24px",
                        borderBottom: "1px solid #334155",
                    }}
                >
                    <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "#ffffff", margin: 0 }}>Application Details</h2>
                    <button
                        onClick={() => setShowJobDetails(false)}
                        style={{
                            color: "#cbd5e1",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            padding: "4px",
                            transition: "color 0.3s ease",
                        }}
                        onMouseOver={(e) => {
                            e.target.style.color = "#ffffff"
                        }}
                        onMouseOut={(e) => {
                            e.target.style.color = "#cbd5e1"
                        }}
                    >
                        <X style={{ width: "24px", height: "24px" }} />
                    </button>
                </div>
                {selectedJob && (
                    <div style={{ padding: "24px" }}>
                        {/* Job Info */}
                        <div style={{ marginBottom: "24px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                                <div
                                    style={{
                                        width: "48px",
                                        height: "48px",
                                        background:
                                            selectedJob.status.includes("Waiting") || selectedJob.status === "Assessment Completed"
                                                ? "linear-gradient(135deg, #f59e0b, #ef4444)"
                                                : "linear-gradient(135deg, #3b82f6, #10b981)",
                                        borderRadius: "8px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: "20px",
                                    }}
                                >
                                    {selectedJob.status.includes("Waiting") || selectedJob.status === "Assessment Completed"
                                        ? "⏳"
                                        : "💼"}
                                </div>
                                <div>
                                    <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#ffffff", margin: "0 0 4px 0" }}>
                                        {selectedJob.title}
                                    </h3>
                                    <p style={{ color: "#cbd5e1", fontSize: "16px", margin: 0 }}>{selectedJob.company}</p>
                                </div>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
                                <span
                                    style={{
                                        padding: "8px 16px",
                                        borderRadius: "20px",
                                        fontSize: "14px",
                                        fontWeight: "500",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "6px",
                                        ...selectedJob.statusColor,
                                    }}
                                >
                                    {(selectedJob.status.includes("Waiting") || selectedJob.status === "Assessment Completed") && (
                                        <Hourglass style={{ width: "14px", height: "14px" }} />
                                    )}
                                    {selectedJob.status}
                                </span>
                                <span style={{ fontSize: "14px", color: "#cbd5e1" }}>
                                    Applied on: {new Date(selectedJob.appliedDate).toLocaleDateString()}
                                </span>
                            </div>
                        </div>

                        {/* Application Status */}
                        <div style={{ marginBottom: "24px" }}>
                            <h4 style={{ fontSize: "18px", fontWeight: "600", color: "#ffffff", marginBottom: "12px" }}>
                                Application Status
                            </h4>
                            <p style={{ color: "#e2e8f0", fontSize: "14px", lineHeight: "1.6", margin: 0 }}>{selectedJob.details}</p>
                        </div>

                        {/* Waiting Message */}
                        {selectedJob.waitingMessage && (
                            <div
                                style={{
                                    backgroundColor: "#334155",
                                    padding: "16px",
                                    borderRadius: "8px",
                                    border: "1px solid #f59e0b",
                                    marginBottom: "24px",
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
                                    <Hourglass style={{ width: "18px", height: "18px", color: "#f59e0b", marginRight: "8px" }} />
                                    <h4 style={{ fontSize: "16px", fontWeight: "600", color: "#f59e0b", margin: 0 }}>
                                        Waiting for Next Round
                                    </h4>
                                </div>
                                <p style={{ fontSize: "14px", color: "#f59e0b", margin: 0, lineHeight: "1.5" }}>
                                    {selectedJob.waitingMessage}
                                </p>
                            </div>
                        )}

                        {/* Next Steps */}
                        {selectedJob.nextStep &&
                            selectedJob.nextStep !== "Application Closed" &&
                            !selectedJob.nextStep.includes("Waiting") && (
                                <div
                                    style={{
                                        backgroundColor: "#334155",
                                        padding: "20px",
                                        borderRadius: "8px",
                                        border: "1px solid #3b82f6",
                                        marginBottom: "24px",
                                    }}
                                >
                                    <div style={{ display: "flex", alignItems: "center", marginBottom: "12px" }}>
                                        {selectedJob.nextStep.includes("Interview") ? (
                                            <CalendarIcon style={{ width: "20px", height: "20px", color: "#3b82f6", marginRight: "8px" }} />
                                        ) : (
                                            <FileCheck style={{ width: "20px", height: "20px", color: "#3b82f6", marginRight: "8px" }} />
                                        )}
                                        <h4 style={{ fontSize: "16px", fontWeight: "600", color: "#3b82f6", margin: 0 }}>
                                            Next Step: {selectedJob.nextStep}
                                        </h4>
                                    </div>
                                    {selectedJob.nextStepDate && selectedJob.nextStepDate !== "TBD" && (
                                        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                                            <div style={{ display: "flex", alignItems: "center", color: "#3b82f6" }}>
                                                <Calendar style={{ width: "16px", height: "16px", marginRight: "6px" }} />
                                                <span style={{ fontSize: "14px", fontWeight: "500" }}>
                                                    {new Date(selectedJob.nextStepDate).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <div style={{ display: "flex", alignItems: "center", color: "#3b82f6" }}>
                                                <Clock style={{ width: "16px", height: "16px", marginRight: "6px" }} />
                                                <span style={{ fontSize: "14px", fontWeight: "500" }}>{selectedJob.nextStepTime}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                        {/* Action Buttons */}
                        <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
                            <button
                                onClick={() => setShowJobDetails(false)}
                                style={{
                                    padding: "10px 20px",
                                    border: "1px solid #334155",
                                    borderRadius: "8px",
                                    backgroundColor: "#1e293b",
                                    color: "#e2e8f0",
                                    cursor: "pointer",
                                    fontSize: "14px",
                                    fontWeight: "500",
                                    transition: "all 0.3s ease",
                                }}
                                onMouseOver={(e) => {
                                    e.target.style.backgroundColor = "#334155"
                                }}
                                onMouseOut={(e) => {
                                    e.target.style.backgroundColor = "#1e293b"
                                }}
                            >
                                Close
                            </button>
                            {selectedJob.status === "Interview Scheduled" && (
                                <button
                                    onClick={() => {
                                        alert("Redirecting to interview preparation resources...")
                                        setShowJobDetails(false)
                                    }}
                                    style={{
                                        padding: "10px 20px",
                                        borderRadius: "8px",
                                        background: "linear-gradient(135deg, #3b82f6, #10b981)",
                                        color: "#ffffff",
                                        border: "none",
                                        cursor: "pointer",
                                        fontSize: "14px",
                                        fontWeight: "500",
                                        transition: "all 0.3s ease",
                                    }}
                                    onMouseOver={(e) => {
                                        e.target.style.transform = "translateY(-1px)"
                                        e.target.style.boxShadow = "0 4px 12px rgba(59, 130, 246, 0.4)"
                                    }}
                                    onMouseOut={(e) => {
                                        e.target.style.transform = "translateY(0)"
                                        e.target.style.boxShadow = "none"
                                    }}
                                >
                                    Prepare for Interview
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )

    const InterviewCard = ({ interview }) => (
        <div
            style={{
                backgroundColor: "#1e293b",
                borderRadius: "12px",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
                border: "1px solid #334155",
                padding: "24px",
                marginBottom: "16px",
                transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(59, 130, 246, 0.15)"
            }}
            onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.3)"
            }}
        >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <div
                        style={{
                            width: "40px",
                            height: "40px",
                            background: "linear-gradient(135deg, #10b981, #3b82f6)",
                            borderRadius: "8px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "18px",
                        }}
                    >
                        {interview.type === "Aptitude Assessment" ? "📝" : interview.type === "Video Call" ? "📹" : "🎯"}
                    </div>
                    <div>
                        <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#ffffff", margin: "0 0 4px 0" }}>
                            {interview.title}
                        </h3>
                        <p style={{ color: "#cbd5e1", fontSize: "14px", margin: "0 0 4px 0" }}>{interview.company}</p>
                        <p style={{ fontSize: "12px", color: "#e2e8f0", margin: "0 0 4px 0" }}>{interview.round}</p>
                        {interview.description && (
                            <p style={{ fontSize: "12px", color: "#cbd5e1", margin: 0, fontStyle: "italic" }}>
                                {interview.description}
                            </p>
                        )}
                    </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                    <div style={{ textAlign: "center" }}>
                        <p style={{ fontSize: "12px", fontWeight: "500", color: "#e2e8f0", margin: "0 0 4px 0" }}>Date & Time</p>
                        <p style={{ fontSize: "14px", color: "#cbd5e1", margin: "0 0 2px 0" }}>
                            {new Date(interview.date).toLocaleDateString()}
                        </p>
                        <p style={{ fontSize: "14px", color: "#cbd5e1", margin: 0 }}>{interview.time}</p>
                    </div>
                    <div style={{ textAlign: "center" }}>
                        <p style={{ fontSize: "12px", fontWeight: "500", color: "#e2e8f0", margin: "0 0 4px 0" }}>Type</p>
                        <p style={{ fontSize: "14px", color: "#cbd5e1", margin: 0 }}>{interview.type}</p>
                    </div>
                    <div style={{ textAlign: "center" }}>
                        <p style={{ fontSize: "12px", fontWeight: "500", color: "#e2e8f0", margin: "0 0 4px 0" }}>Interviewer</p>
                        <p
                            style={{
                                fontSize: "14px",
                                color: "#cbd5e1",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                margin: 0,
                            }}
                        >
                            <User style={{ width: "12px", height: "12px", marginRight: "4px" }} />
                            {interview.interviewer}
                        </p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                        <span
                            style={{
                                padding: "4px 12px",
                                borderRadius: "20px",
                                fontSize: "12px",
                                fontWeight: "500",
                                backgroundColor: interview.status === "Scheduled" ? "#3b82f6" : "#10b981",
                                color: "#ffffff",
                            }}
                        >
                            {interview.status}
                        </span>
                        {interview.status === "Scheduled" && (
                            <button
                                onClick={() => handleJoinInterview(interview)}
                                style={{
                                    background: "linear-gradient(135deg, #10b981, #3b82f6)",
                                    color: "#ffffff",
                                    padding: "6px 16px",
                                    borderRadius: "8px",
                                    border: "none",
                                    fontSize: "12px",
                                    fontWeight: "500",
                                    cursor: "pointer",
                                    transition: "all 0.3s ease",
                                }}
                                onMouseOver={(e) => {
                                    e.target.style.transform = "translateY(-1px)"
                                    e.target.style.boxShadow = "0 4px 12px rgba(16, 185, 129, 0.4)"
                                }}
                                onMouseOut={(e) => {
                                    e.target.style.transform = "translateY(0)"
                                    e.target.style.boxShadow = "none"
                                }}
                            >
                                {interview.type === "Aptitude Assessment" ? "Start Assessment" : "Join Interview"}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )

    const HelpModal = () => (
        <div
            style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 50,
                padding: "16px",
            }}
        >
            <div
                style={{
                    backgroundColor: "#1e293b",
                    borderRadius: "12px",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                    maxWidth: "672px",
                    width: "100%",
                    maxHeight: "80vh",
                    overflowY: "auto",
                    border: "1px solid #334155",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "24px",
                        borderBottom: "1px solid #334155",
                    }}
                >
                    <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "#ffffff", margin: 0 }}>Help & Support</h2>
                    <button
                        onClick={() => setShowHelp(false)}
                        style={{
                            color: "#cbd5e1",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            padding: "4px",
                            transition: "color 0.3s ease",
                        }}
                        onMouseOver={(e) => {
                            e.target.style.color = "#ffffff"
                        }}
                        onMouseOut={(e) => {
                            e.target.style.color = "#cbd5e1"
                        }}
                    >
                        <X style={{ width: "24px", height: "24px" }} />
                    </button>
                </div>
                <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "24px" }}>
                    <div>
                        <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#ffffff", marginBottom: "12px" }}>
                            How to Apply for Jobs
                        </h3>
                        <ul
                            style={{
                                listStyle: "none",
                                padding: 0,
                                margin: 0,
                                display: "flex",
                                flexDirection: "column",
                                gap: "8px",
                                color: "#e2e8f0",
                                fontSize: "14px",
                            }}
                        >
                            <li>• Browse available positions in the "Apply Jobs" section</li>
                            <li>• Click "Apply Now" on jobs that match your skills</li>
                            <li>• Complete your application with required documents</li>
                            <li>• Track your applications in the "Applied Jobs" section</li>
                        </ul>
                    </div>
                    <div>
                        <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#ffffff", marginBottom: "12px" }}>
                            Assessment & Interview Process
                        </h3>
                        <ul
                            style={{
                                listStyle: "none",
                                padding: 0,
                                margin: 0,
                                display: "flex",
                                flexDirection: "column",
                                gap: "8px",
                                color: "#e2e8f0",
                                fontSize: "14px",
                            }}
                        >
                            <li>• Complete aptitude assessments when scheduled</li>
                            <li>• Wait for results after completing assessments</li>
                            <li>• Join video interviews using the "Join Interview" button</li>
                            <li>• Check application status regularly for updates</li>
                        </ul>
                    </div>
                    <div>
                        <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#ffffff", marginBottom: "12px" }}>
                            Understanding Application Status
                        </h3>
                        <ul
                            style={{
                                listStyle: "none",
                                padding: 0,
                                margin: 0,
                                display: "flex",
                                flexDirection: "column",
                                gap: "8px",
                                color: "#e2e8f0",
                                fontSize: "14px",
                            }}
                        >
                            <li>
                                • <strong>Under Review:</strong> Application is being evaluated
                            </li>
                            <li>
                                • <strong>Assessment Completed:</strong> Waiting for evaluation results
                            </li>
                            <li>
                                • <strong>Waiting for Next Round:</strong> Results under review, next steps pending
                            </li>
                            <li>
                                • <strong>Interview Scheduled:</strong> Ready for the next interview round
                            </li>
                        </ul>
                    </div>
                    <div
                        style={{ backgroundColor: "#334155", padding: "16px", borderRadius: "8px", border: "1px solid #3b82f6" }}
                    >
                        <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#3b82f6", marginBottom: "8px" }}>
                            Need More Help?
                        </h3>
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                            <p style={{ display: "flex", alignItems: "center", color: "#3b82f6", margin: 0, fontSize: "14px" }}>
                                <Phone style={{ width: "16px", height: "16px", marginRight: "8px" }} />
                                Call us: +91 80 1234 5678
                            </p>
                            <p style={{ display: "flex", alignItems: "center", color: "#3b82f6", margin: 0, fontSize: "14px" }}>
                                <Mail style={{ width: "16px", height: "16px", marginRight: "8px" }} />
                                Email: placement@ecampus.edu
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )

    const renderContent = () => {
        switch (activeSection) {
            case "apply":
                return (
                    <div>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: "32px",
                            }}
                        >
                            <h1 style={{ fontSize: "32px", fontWeight: "bold", color: "#ffffff", margin: 0 }}>
                                Available Job Opportunities
                            </h1>
                            <div style={{ display: "flex", gap: "12px" }}>
                                <div style={{ position: "relative" }}>
                                    <Search
                                        style={{
                                            width: "20px",
                                            height: "20px",
                                            position: "absolute",
                                            left: "12px",
                                            top: "50%",
                                            transform: "translateY(-50%)",
                                            color: "#6b7280",
                                        }}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Search jobs..."
                                        style={{
                                            paddingLeft: "40px",
                                            paddingRight: "16px",
                                            paddingTop: "10px",
                                            paddingBottom: "10px",
                                            border: "1px solid #334155",
                                            borderRadius: "8px",
                                            outline: "none",
                                            fontSize: "14px",
                                            backgroundColor: "#1e293b",
                                            color: "#e2e8f0",
                                            width: "256px",
                                            transition: "all 0.3s ease",
                                        }}
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        onFocus={(e) => {
                                            e.target.style.borderColor = "#3b82f6"
                                            e.target.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.1)"
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.borderColor = "#334155"
                                            e.target.style.boxShadow = "none"
                                        }}
                                    />
                                </div>
                                <button
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        padding: "10px 16px",
                                        border: "1px solid #334155",
                                        borderRadius: "8px",
                                        backgroundColor: "#1e293b",
                                        cursor: "pointer",
                                        fontSize: "14px",
                                        fontWeight: "500",
                                        color: "#e2e8f0",
                                        transition: "all 0.3s ease",
                                    }}
                                    onMouseOver={(e) => {
                                        e.target.style.backgroundColor = "#334155"
                                        e.target.style.borderColor = "#3b82f6"
                                    }}
                                    onMouseOut={(e) => {
                                        e.target.style.backgroundColor = "#1e293b"
                                        e.target.style.borderColor = "#334155"
                                    }}
                                >
                                    <Filter style={{ width: "16px", height: "16px", marginRight: "8px" }} />
                                    Filters
                                </button>
                            </div>
                        </div>
                        <div>
                            {availableJobs.map((job) => (
                                <JobCard key={job.id} job={job} />
                            ))}
                        </div>
                    </div>
                )
            case "applied":
                return (
                    <div>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: "32px",
                            }}
                        >
                            <h1 style={{ fontSize: "32px", fontWeight: "bold", color: "#ffffff", margin: 0 }}>Applied Jobs</h1>
                            <div style={{ fontSize: "14px", color: "#cbd5e1" }}>Total Applications: {appliedJobs.length}</div>
                        </div>
                        {appliedJobs.length === 0 ? (
                            <div style={{ textAlign: "center", padding: "64px 0" }}>
                                <div style={{ fontSize: "48px", marginBottom: "16px" }}>📋</div>
                                <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#ffffff", marginBottom: "8px" }}>
                                    No Applications Yet
                                </h3>
                                <p style={{ color: "#cbd5e1", marginBottom: "24px" }}>Start applying for jobs to see them here!</p>
                                <button
                                    onClick={() => setActiveSection("apply")}
                                    style={{
                                        background: "linear-gradient(135deg, #3b82f6, #10b981)",
                                        color: "#ffffff",
                                        padding: "12px 24px",
                                        borderRadius: "8px",
                                        border: "none",
                                        cursor: "pointer",
                                        fontWeight: "500",
                                        transition: "all 0.3s ease",
                                    }}
                                    onMouseOver={(e) => {
                                        e.target.style.transform = "translateY(-1px)"
                                        e.target.style.boxShadow = "0 4px 12px rgba(59, 130, 246, 0.4)"
                                    }}
                                    onMouseOut={(e) => {
                                        e.target.style.transform = "translateY(0)"
                                        e.target.style.boxShadow = "none"
                                    }}
                                >
                                    Browse Jobs
                                </button>
                            </div>
                        ) : (
                            <div>
                                {appliedJobs.map((job) => (
                                    <AppliedJobCard key={job.id} job={job} />
                                ))}
                            </div>
                        )}
                    </div>
                )
            case "interview":
                return (
                    <div>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: "32px",
                            }}
                        >
                            <h1 style={{ fontSize: "32px", fontWeight: "bold", color: "#ffffff", margin: 0 }}>Interview Schedule</h1>
                            <div style={{ fontSize: "14px", color: "#cbd5e1" }}>
                                Upcoming: {interviews.filter((i) => i.status === "Scheduled").length}
                            </div>
                        </div>
                        <div>
                            {interviews.map((interview) => (
                                <InterviewCard key={interview.id} interview={interview} />
                            ))}
                        </div>
                    </div>
                )
            default:
                return null
        }
    }

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundColor: "#0f172a",
                display: "flex",
                fontFamily: "system-ui, -apple-system, sans-serif",
            }}
        >
            {/* Left Sidebar */}
            <div
                style={{
                    width: "256px",
                    backgroundColor: "#1e293b",
                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
                    borderRight: "1px solid #334155",
                    display: "flex",
                    flexDirection: "column",
                    height: "100vh",
                    position: "fixed",
                }}
            >
                {/* Header */}
                <div style={{ padding: "24px", borderBottom: "1px solid #334155" }}>
                    <h2 style={{ fontSize: "20px", fontWeight: "bold", color: "#ffffff", margin: "0 0 4px 0" }}>
                        E-Campus Placement
                    </h2>
                    <p style={{ fontSize: "14px", color: "#cbd5e1", margin: 0 }}>Career Portal</p>
                </div>

                {/* Navigation */}
                <nav style={{ flex: 1, paddingTop: "24px" }}>
                    {sidebarItems.map((item) => {
                        const Icon = item.icon
                        const isActive = activeSection === item.id
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveSection(item.id)}
                                style={{
                                    width: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    padding: "12px 24px",
                                    textAlign: "left",
                                    border: "none",
                                    backgroundColor: isActive ? "#334155" : "transparent",
                                    color: isActive ? "#3b82f6" : "#e2e8f0",
                                    borderRight: isActive ? "3px solid #3b82f6" : "none",
                                    cursor: "pointer",
                                    transition: "all 0.3s ease",
                                    fontSize: "14px",
                                    fontWeight: isActive ? "500" : "400",
                                    justifyContent: "space-between",
                                }}
                                onMouseOver={(e) => {
                                    if (!isActive) {
                                        e.target.style.backgroundColor = "#334155"
                                        e.target.style.color = "#3b82f6"
                                    }
                                }}
                                onMouseOut={(e) => {
                                    if (!isActive) {
                                        e.target.style.backgroundColor = "transparent"
                                        e.target.style.color = "#e2e8f0"
                                    }
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center" }}>
                                    <Icon style={{ width: "20px", height: "20px", marginRight: "12px" }} />
                                    {item.label}
                                </div>
                                {item.id === "applied" && appliedJobs.length > 0 && (
                                    <span
                                        style={{
                                            background: "linear-gradient(135deg, #3b82f6, #10b981)",
                                            color: "#ffffff",
                                            fontSize: "12px",
                                            borderRadius: "10px",
                                            padding: "2px 8px",
                                            minWidth: "20px",
                                            textAlign: "center",
                                        }}
                                    >
                                        {appliedJobs.length}
                                    </span>
                                )}
                            </button>
                        )
                    })}
                </nav>

                {/* Help Button */}
                <div style={{ padding: "24px", borderTop: "1px solid #334155" }}>
                    <button
                        onClick={() => setShowHelp(true)}
                        style={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: "12px 16px",
                            background: "linear-gradient(135deg, #3b82f6, #10b981)",
                            color: "#ffffff",
                            borderRadius: "8px",
                            border: "none",
                            cursor: "pointer",
                            fontWeight: "500",
                            fontSize: "14px",
                            transition: "all 0.3s ease",
                        }}
                        onMouseOver={(e) => {
                            e.target.style.transform = "translateY(-1px)"
                            e.target.style.boxShadow = "0 4px 12px rgba(59, 130, 246, 0.4)"
                        }}
                        onMouseOut={(e) => {
                            e.target.style.transform = "translateY(0)"
                            e.target.style.boxShadow = "none"
                        }}
                    >
                        <HelpCircle style={{ width: "20px", height: "20px", marginRight: "8px" }} />
                        Help & Support
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, marginLeft: "256px", padding: "32px", overflowY: "auto" }}>{renderContent()}</div>

            {/* Modals */}
            {showHelp && <HelpModal />}
            {showJobDetails && <JobDetailsModal />}
            {showAssessment && <AssessmentModal />}
        </div>
    )
}

export default PlacementPortal
