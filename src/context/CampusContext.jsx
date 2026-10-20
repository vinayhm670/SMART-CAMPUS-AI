import React, { createContext, useContext, useState, useEffect } from 'react';
import { soundEffects } from '../utils/soundEffects';
import {
  CURRENT_USERS,
  ROLES,
  TIMETABLE_DATA,
  ATTENDANCE_DATA,
  CAMPUS_LOCATIONS,
  BUS_ROUTES,
  LIBRARY_BOOKS,
  CAMPUS_FACILITIES,
  SCHOLARSHIPS_DATA,
  INITIAL_TICKETS,
  DIGITAL_TWIN_METRICS,
  KNOWLEDGE_BASE_DOCS
} from '../data/mockData';

const CampusContext = createContext();

export const CampusProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState(ROLES.STUDENT);
  const [language, setLanguage] = useState('en'); // 'en', 'hi', 'kn'
  const [activeBroadcast, setActiveBroadcast] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('smartCampusTheme');
      if (saved) return saved === 'dark';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      if (darkMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('smartCampusTheme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('smartCampusTheme', 'light');
      }
    } catch (e) {
      console.error(e);
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [facilities, setFacilities] = useState(CAMPUS_FACILITIES);
  const [libraryBooks, setLibraryBooks] = useState(LIBRARY_BOOKS);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // Notifications
  const [notifications, setNotifications] = useState([
    {
      id: 'NOTIF-1',
      title: 'Neural Networks Quiz Rescheduled',
      message: 'Dr. Meera Sen moved the minor quiz to Friday 10:00 AM.',
      time: '10 mins ago',
      read: false,
      type: 'academic'
    },
    {
      id: 'NOTIF-2',
      title: 'Bus Route 7 Update',
      message: 'Route 7 delayed by 8 mins near Marathahalli corridor.',
      time: '25 mins ago',
      read: false,
      type: 'transport'
    },
    {
      id: 'NOTIF-3',
      title: 'Facility Booking Approved',
      message: 'Collaborative Study Pod #4 reservation confirmed for 3:00 PM.',
      time: '1 hour ago',
      read: true,
      type: 'facility'
    }
  ]);

  // CampusMate AI Chat Messages
  const [chatMessages, setChatMessages] = useState([
    {
      id: 'msg-0',
      sender: 'assistant',
      text: "Hello Aditya! I'm CampusMate AI, your personal campus companion. I can help you check your timetable, verify attendance, reserve study pods, track your college bus, explain engineering topics, or file a campus service ticket. What would you like to explore today?",
      time: 'Just now',
      citations: [
        { title: 'Smart AI Campus Guide 2026', url: '#guide' }
      ],
      actions: ['Next Class', 'Attendance Status', 'Bus Tracking', 'Book Study Pod']
    }
  ]);

  // Current active user based on role
  const currentUser = CURRENT_USERS[currentRole] || CURRENT_USERS.student;

  // Language Dictionary
  const translations = {
    en: {
      appName: 'Smart AI Campus',
      tagline: 'One Smart Campus. Every Student Supported.',
      exploreCampus: 'Explore Campus',
      meetAssistant: 'Meet CampusMate AI',
      studentLogin: 'Student Portal',
      switchRole: 'Switch Role',
      todaySchedule: "Today's Schedule",
      attendanceOverview: 'Attendance Overview',
      bookFacility: 'Book Facility',
      reportIssue: 'Report an Issue',
      digitalTwin: 'Digital Twin & Sensors',
      studyMentor: 'AI Study Mentor',
      transportTracker: 'Live Campus Transit',
      safetyTitle: 'Campus Safety & Emergency',
      emergencyHelp: 'Emergency Hotline: +91 80 2845 9911'
    },
    hi: {
      appName: 'स्मार्ट एआई कैंपस',
      tagline: 'एक स्मार्ट कैंपस। हर छात्र को सहयोग।',
      exploreCampus: 'परिसर का अन्वेषण करें',
      meetAssistant: 'कैंपसमेट एआई से मिलें',
      studentLogin: 'छात्र पोर्टल',
      switchRole: 'भूमिका बदलें',
      todaySchedule: 'आज की समय सारणी',
      attendanceOverview: 'उपस्थिति अवलोकन',
      bookFacility: 'सुविधा बुक करें',
      reportIssue: 'समस्या दर्ज करें',
      digitalTwin: 'डिजिटल ट्विन और सेंसर',
      studyMentor: 'एआई अध्ययन गुरु',
      transportTracker: 'लाइव कैंपस बस ट्रैकिंग',
      safetyTitle: 'परिसर सुरक्षा और आपातकालीन',
      emergencyHelp: 'आपातकालीन हेल्पलाइन: +91 80 2845 9911'
    },
    kn: {
      appName: 'ಸ್ಮಾರ್ಟ್ ಎಐ ಕ್ಯಾಂಪಸ್',
      tagline: 'ಒಂದು ಸ್ಮಾರ್ಟ್ ಕ್ಯಾಂಪಸ್. ಪ್ರತಿಯೊಬ್ಬ ವಿದ್ಯಾರ್ಥಿಗೂ ಬೆಂಬಲ.',
      exploreCampus: 'ಕ್ಯಾಂಪಸ್ ಅನ್ವೇಷಿಸಿ',
      meetAssistant: 'ಕ್ಯಾಂಪಸ್‌ಮೇಟ್ ಎಐ ಭೇಟಿ ಮಾಡಿ',
      studentLogin: 'ವಿದ್ಯಾರ್ಥಿ ಪೋರ್ಟಲ್',
      switchRole: 'ಪಾತ್ರ ಬದಲಾಯಿಸಿ',
      todaySchedule: 'ಇಂದಿನ ವೇಳಾಪಟ್ಟಿ',
      attendanceOverview: 'ಹಾಜರಾತಿ ವಿವರ',
      bookFacility: 'ಸೌಲಭ್ಯ ಕಾಯ್ದಿರಿಸಿ',
      reportIssue: 'ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ',
      digitalTwin: 'ಡಿಜಿಟಲ್ ಟ್ವಿನ್ & ಸಂವೇದಕಗಳು',
      studyMentor: 'ಎಐ ಅಧ್ಯಯನ ಮಾರ್ಗದರ್ಶಿ',
      transportTracker: 'ಲೈವ್ ಕ್ಯಾಂಪಸ್ ಬಸ್ ಟ್ರ್ಯಾಕಿಂಗ್',
      safetyTitle: 'ಕ್ಯಾಂಪಸ್ ಭದ್ರತೆ ಮತ್ತು ತುರ್ತು ಸೇವೆ',
      emergencyHelp: 'ತುರ್ತು ಸಹಾಯವಾಣಿ: +91 80 2845 9911'
    }
  };

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  // Add ticket function
  const createTicket = (newTicketData) => {
    const id = `TCK-2026-${Math.floor(100 + Math.random() * 900)}`;
    const ticket = {
      id,
      ...newTicketData,
      status: 'Submitted',
      submittedAt: 'Just now',
      reportedBy: currentUser.name,
      resolutionNote: 'Assigned to triage team for evaluation.'
    };
    setTickets([ticket, ...tickets]);
    addNotification({
      title: 'Ticket Submitted Successfully',
      message: `Your ticket ${id} has been logged and assigned.`,
      type: 'ticket'
    });
    return ticket;
  };

  // Update Ticket Status
  const updateTicketStatus = (ticketId, nextStatus, note = '') => {
    setTickets(prev =>
      prev.map(tck => {
        if (tck.id === ticketId) {
          return {
            ...tck,
            status: nextStatus,
            resolutionNote: note || tck.resolutionNote
          };
        }
        return tck;
      })
    );
  };

  // Book Facility
  const bookFacility = (facilityId, slot) => {
    setFacilities(prev =>
      prev.map(fac => {
        if (fac.id === facilityId) {
          return {
            ...fac,
            status: 'Booked by ' + currentUser.name,
            availableSlots: fac.availableSlots.filter(s => s !== slot)
          };
        }
        return fac;
      })
    );
    addNotification({
      title: 'Facility Reservation Confirmed',
      message: `Reserved slot: ${slot}`,
      type: 'facility'
    });
  };

  // Reserve Library Book
  const reserveBook = (bookId) => {
    setLibraryBooks(prev =>
      prev.map(book => {
        if (book.id === bookId && book.copiesAvailable > 0) {
          return {
            ...book,
            copiesAvailable: book.copiesAvailable - 1,
            status: book.copiesAvailable - 1 === 0 ? 'Reserved' : 'Available'
          };
        }
        return book;
      })
    );
    addNotification({
      title: 'Book Reserved',
      message: 'Hold placed for 48 hours at Central Library circulation desk.',
      type: 'library'
    });
  };

  // Add Notification
  const addNotification = (notif) => {
    const newNotif = {
      id: `NOTIF-${Date.now()}`,
      time: 'Just now',
      read: false,
      ...notif
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Mark all notifications read
  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // CampusMate AI Engine (RAG grounded answers + Action Execution)
  const sendAIMessage = async (userText) => {
    if (!userText.trim()) return;

    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: userText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);

    const query = userText.toLowerCase();
    let replyText = '';
    let citations = [];
    let actions = [];

    // Intelligent RAG Matching
    if (query.includes('class') || query.includes('lecture') || query.includes('timetable') || query.includes('next')) {
      replyText = `Based on your official semester timetable, your next scheduled session is **Neural Networks & Deep Learning (CS601)** with Dr. Meera Sen at 09:00 AM in **Hall 302, Tech Block A**. Following that, you have Distributed Cloud Systems Lab at 11:00 AM.`;
      citations.push({ title: 'Spring 2026 CS6 Timetable v3', url: '#timetable' });
      actions.push('View Full Timetable', 'Navigate to Tech Block A');
    } else if (query.includes('attendance') || query.includes('percentage') || query.includes('percent')) {
      replyText = `Your aggregate attendance is currently **84.8%**. You are comfortably above the mandatory 75% threshold. However, your attendance in **Natural Language Processing (CS602)** is at 75.0% (24/32 attended). Attending the next 4 lectures will elevate your score safely to 80%.`;
      citations.push({ title: 'Academic Regulations 2026 (Clause 7.2)', url: '#regulations-attendance' });
      actions.push('View Attendance Breakdown', 'Set Study Reminder');
    } else if (query.includes('bus') || query.includes('transport') || query.includes('delay')) {
      replyText = `Your registered transport route is **Route 4 (South Metro Corridor)**. The vehicle (KA-05-CA-4022) is currently crossing Silk Board Junction and is on schedule, estimated at your stop at **8:42 AM** (12 mins remaining). Route 7 has an 8-minute traffic delay.`;
      citations.push({ title: 'Fleet GPS Sensor Feed - Live Telemetry', url: '#transport' });
      actions.push('Track Bus on Map', 'Contact Driver');
    } else if (query.includes('book') || query.includes('study pod') || query.includes('room') || query.includes('lab')) {
      replyText = `**Collaborative Study Pod #4** at the Central Library is currently available for booking today between 11:30 AM - 01:30 PM and 03:00 PM - 05:00 PM. Would you like me to reserve the 03:00 PM slot for you?`;
      citations.push({ title: 'Library Collaborative Pod Reservation Policy', url: '#facility-policy' });
      actions.push('Confirm 03:00 PM Booking', 'Check GPU Lab Slots');
    } else if (query.includes('lost') || query.includes('id card') || query.includes('card')) {
      replyText = `If you have lost your Smart ID card, don't worry! Here is the step-by-step procedure: 1) Temporarily freeze your card NFC wallet via the Security tab to prevent unauthorized library/canteen charges. 2) Visit the Registrar Helpdesk in the Central Administration Block (Room 104). 3) A replacement card with refreshed RFID credentials is provided within 24 hours (nominal fee ₹150).`;
      citations.push({ title: 'Student ID Security & Reissue Protocol', url: '#id-protocol' });
      actions.push('Report Lost ID Ticket', 'Call Security Helpdesk');
    } else if (query.includes('exam') || query.includes('date') || query.includes('hall ticket')) {
      replyText = `Mid-Semester Examinations commence on **November 18, 2026**. Your digital hall tickets will be issued for download on November 11. Make sure all course feedback and minimum 75% attendance criteria are fulfilled.`;
      citations.push({ title: 'Controller of Examinations Notification #409', url: '#exam-guidelines' });
      actions.push('View Exam Schedule', 'Download Syllabus');
    } else if (query.includes('scholarship') || query.includes('financial') || query.includes('fee')) {
      replyText = `The **Merit-Based Academic Excellence Award 2026** (₹75,000/sem) is open until November 15, 2026. Your CGPA qualifies! Required documents: Grade transcript, recommendation letter, and identity proof.`;
      citations.push({ title: 'University Endowment Scholarship Directory 2026', url: '#scholarships' });
      actions.push('Apply for Scholarship', 'Generate Doc Checklist');
    } else if (query.includes('explain') || query.includes('concept') || query.includes('neural') || query.includes('binary search')) {
      replyText = `**Binary Search Trees (BST)**: A hierarchical data structure where each node has at most two children. The fundamental invariant is: for any node, all values in its left subtree are smaller, and all values in its right subtree are greater. This guarantees O(log N) lookup, insertion, and deletion in balanced scenarios! Would you like a Python code implementation or an interactive quiz?`;
      citations.push({ title: 'CS Core Concepts: Data Structures & Algorithms', url: '#study-notes' });
      actions.push('Generate 3-Question Quiz', 'View Code Example');
    } else {
      replyText = `I have received your query regarding "${userText}". As CampusMate AI, I have scanned our university knowledge documents, academic schedules, and facilities registry. How can I further refine this information for you?`;
      citations.push({ title: 'Smart AI Campus Approved Knowledge Base', url: '#kb' });
      actions.push('Explore Campus Map', 'View Student Dashboard', 'Report an Issue');
    }

    const aiMsg = {
      id: `msg-${Date.now() + 1}`,
      sender: 'assistant',
      text: replyText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      citations,
      actions
    };

    setTimeout(() => {
      setChatMessages(prev => [...prev, aiMsg]);
      // If voice is active or user asked via voice, speak response
      if (isVoiceMode && 'speechSynthesis' in window) {
        speakResponse(replyText.replace(/[*#]/g, ''));
      }
    }, 450);
  };

  // Text to Speech
  const speakResponse = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Administrator Emergency Broadcast & Siren System
  const broadcastEmergencyNotice = ({ title, message, severity = 'emergency', playSiren = true }) => {
    const notice = {
      id: `BC-${Date.now()}`,
      title,
      message,
      severity,
      time: 'Just now'
    };
    setActiveBroadcast(notice);

    if (playSiren && severity === 'emergency') {
      soundEffects.playEmergencySiren();
    } else {
      soundEffects.playNotificationChime();
    }

    setNotifications(prev => [
      {
        id: `NOTIF-${Date.now()}`,
        title: `🚨 ${title}`,
        message,
        time: 'Just now',
        read: false,
        type: 'emergency'
      },
      ...prev
    ]);

    return true;
  };

  const dismissBroadcast = () => setActiveBroadcast(null);

  return (
    <CampusContext.Provider
      value={{
        darkMode,
        setDarkMode,
        toggleDarkMode,
        activeBroadcast,
        broadcastEmergencyNotice,
        dismissBroadcast,
        currentRole,
        setCurrentRole,
        currentUser,
        language,
        setLanguage,
        t,
        tickets,
        createTicket,
        updateTicketStatus,
        facilities,
        bookFacility,
        libraryBooks,
        reserveBook,
        notifications,
        addNotification,
        markNotificationsRead,
        chatMessages,
        sendAIMessage,
        isAssistantOpen,
        setIsAssistantOpen,
        isVoiceMode,
        setIsVoiceMode,
        isSpeaking,
        setIsSpeaking,
        isListening,
        setIsListening,
        speakResponse,
        stopSpeaking,
        timetable: TIMETABLE_DATA,
        attendance: ATTENDANCE_DATA,
        campusLocations: CAMPUS_LOCATIONS,
        busRoutes: BUS_ROUTES,
        scholarships: SCHOLARSHIPS_DATA,
        digitalTwinMetrics: DIGITAL_TWIN_METRICS,
        knowledgeBaseDocs: KNOWLEDGE_BASE_DOCS
      }}
    >
      {children}
    </CampusContext.Provider>
  );
};

export const useCampus = () => useContext(CampusContext);
