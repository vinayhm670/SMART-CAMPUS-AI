// Centralized University Seed Data for Smart AI Campus

export const ROLES = {
  STUDENT: 'student',
  FACULTY: 'faculty',
  ADMIN: 'admin',
  OPERATIONS: 'operations'
};

export const CURRENT_USERS = {
  student: {
    id: 'STU-2026-042',
    name: 'Aditya Sharma',
    role: 'student',
    program: 'B.Tech Computer Science & AI',
    semester: '6th Semester',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    email: 'aditya.sharma@smartcampus.edu',
    rollNo: '23CS108',
    busRoute: 'Route 4 (South Campus)',
    hostel: 'Aryabhatta Hall, Room 304'
  },
  faculty: {
    id: 'FAC-2026-015',
    name: 'Dr. Meera Sen',
    role: 'faculty',
    department: 'Department of AI & Data Science',
    designation: 'Associate Professor',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    email: 'meera.sen@smartcampus.edu',
    cabin: 'Tech Block 2, Room 412'
  },
  admin: {
    id: 'ADM-2026-001',
    name: 'Prof. R. K. Verma',
    role: 'admin',
    department: 'Dean of Academic & Campus Affairs',
    designation: 'Campus Administrator',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    email: 'dean.affairs@smartcampus.edu',
    office: 'Administrative Block, Suite 101'
  },
  operations: {
    id: 'OPS-2026-089',
    name: 'Vikram Patil',
    role: 'operations',
    department: 'Campus Facilities & Maintenance',
    designation: 'Senior Facility Supervisor',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    email: 'vikram.patil@smartcampus.edu',
    zone: 'East & Tech Quadrant'
  }
};

// Timetable for Student
export const TIMETABLE_DATA = [
  {
    id: 'TT-1',
    subject: 'Neural Networks & Deep Learning',
    code: 'CS601',
    faculty: 'Dr. Meera Sen',
    time: '09:00 AM - 10:30 AM',
    room: 'Hall 302, Tech Block A',
    day: 'Monday',
    status: 'Upcoming',
    type: 'Lecture',
    attendance: '89%'
  },
  {
    id: 'TT-2',
    subject: 'Distributed Cloud Systems',
    code: 'CS604',
    faculty: 'Prof. David Chen',
    time: '11:00 AM - 12:30 PM',
    room: 'Lab 4, Innovation Center',
    day: 'Monday',
    status: 'Scheduled',
    type: 'Practical Lab',
    attendance: '82%'
  },
  {
    id: 'TT-3',
    subject: 'Natural Language Processing',
    code: 'CS602',
    faculty: 'Dr. Anita Roy',
    time: '01:30 PM - 03:00 PM',
    room: 'Seminar Hall B',
    day: 'Monday',
    status: 'Scheduled',
    type: 'Lecture',
    attendance: '78%'
  },
  {
    id: 'TT-4',
    subject: 'AI Robotics & Computer Vision',
    code: 'CS605',
    faculty: 'Dr. Meera Sen',
    time: '10:00 AM - 12:00 PM',
    room: 'Robotics Wing, Lab 2',
    day: 'Tuesday',
    status: 'Scheduled',
    type: 'Lab Practice',
    attendance: '91%'
  },
  {
    id: 'TT-5',
    subject: 'Cybersecurity & Ethics in AI',
    code: 'CS603',
    faculty: 'Prof. Sarah Jenkins',
    time: '02:00 PM - 03:30 PM',
    room: 'Hall 201, Ramanujan Block',
    day: 'Wednesday',
    status: 'Scheduled',
    type: 'Lecture',
    attendance: '85%'
  }
];

// Attendance data by subject
export const ATTENDANCE_DATA = [
  {
    id: 'ATT-1',
    subject: 'Neural Networks & Deep Learning',
    code: 'CS601',
    attended: 32,
    total: 36,
    percentage: 88.8,
    targetClassesNeeded: 0,
    status: 'Safe',
    faculty: 'Dr. Meera Sen'
  },
  {
    id: 'ATT-2',
    subject: 'Distributed Cloud Systems',
    code: 'CS604',
    attended: 28,
    total: 34,
    percentage: 82.3,
    targetClassesNeeded: 2,
    status: 'Good',
    faculty: 'Prof. David Chen'
  },
  {
    id: 'ATT-3',
    subject: 'Natural Language Processing',
    code: 'CS602',
    attended: 24,
    total: 32,
    percentage: 75.0,
    targetClassesNeeded: 4,
    status: 'Attention Needed',
    faculty: 'Dr. Anita Roy'
  },
  {
    id: 'ATT-4',
    subject: 'AI Robotics & Computer Vision',
    code: 'CS605',
    attended: 29,
    total: 31,
    percentage: 93.5,
    targetClassesNeeded: 0,
    status: 'Excellent',
    faculty: 'Dr. Meera Sen'
  },
  {
    id: 'ATT-5',
    subject: 'Cybersecurity & Ethics in AI',
    code: 'CS603',
    attended: 27,
    total: 32,
    percentage: 84.3,
    targetClassesNeeded: 1,
    status: 'Safe',
    faculty: 'Prof. Sarah Jenkins'
  }
];

// Campus Buildings & Locations
export const CAMPUS_LOCATIONS = [
  {
    id: 'BLD-1',
    name: 'Turing Technology Block',
    category: 'Academic',
    description: 'Computer Science, AI & Data Science labs, Lecture Halls 101-405',
    coordinates: { x: 38, y: 35 },
    floors: 5,
    accessible: true,
    occupancy: '78%',
    sensors: 'IoT Active'
  },
  {
    id: 'BLD-2',
    name: 'Central University Library',
    category: 'Library',
    description: '300,000+ volumes, 12 quiet study pods, 24/7 digital archive wing',
    coordinates: { x: 52, y: 48 },
    floors: 4,
    accessible: true,
    occupancy: '62%',
    sensors: 'IoT Active'
  },
  {
    id: 'BLD-3',
    name: 'Ramanujan Science & Mathematics Complex',
    category: 'Academic',
    description: 'Mathematics research labs, Physics cleanroom, Auditorium 1',
    coordinates: { x: 68, y: 30 },
    floors: 4,
    accessible: true,
    occupancy: '45%',
    sensors: 'IoT Active'
  },
  {
    id: 'BLD-4',
    name: 'Innovation & Robotics Center',
    category: 'Laboratory',
    description: 'Advanced Maker Space, Drone Testing Cage, Autonomous Vehicle Bay',
    coordinates: { x: 25, y: 58 },
    floors: 3,
    accessible: true,
    occupancy: '84%',
    sensors: 'IoT Active'
  },
  {
    id: 'BLD-5',
    name: 'Aryabhatta Student Residential Complex',
    category: 'Hostel',
    description: 'Student living quarters, dining halls, recreation and study lounges',
    coordinates: { x: 78, y: 72 },
    floors: 8,
    accessible: true,
    occupancy: '94%',
    sensors: 'Simulated'
  },
  {
    id: 'BLD-6',
    name: 'Central Administration & Registrar',
    category: 'Administration',
    description: 'Vice Chancellor Office, Dean of Affairs, Exam Cell, Student Helpdesk',
    coordinates: { x: 45, y: 22 },
    floors: 3,
    accessible: true,
    occupancy: '35%',
    sensors: 'IoT Active'
  },
  {
    id: 'BLD-7',
    name: 'Green Oasis Food Court & Canteen',
    category: 'Canteen',
    description: 'Multi-cuisine student canteen, coffee bar, outdoor garden seating',
    coordinates: { x: 56, y: 65 },
    floors: 2,
    accessible: true,
    occupancy: '89%',
    sensors: 'Live Queue'
  },
  {
    id: 'BLD-8',
    name: 'University Health & Medical Center',
    category: 'Medical',
    description: '24/7 Emergency triage, certified doctors, pharmacy and ambulance bay',
    coordinates: { x: 82, y: 42 },
    floors: 2,
    accessible: true,
    occupancy: '20%',
    sensors: 'Emergency Priority'
  },
  {
    id: 'BLD-9',
    name: 'Main Campus Transit Hub & Bus Bay',
    category: 'Transport',
    description: '14 College Bus bays, EV charging stations, bicycle sharing depot',
    coordinates: { x: 18, y: 25 },
    floors: 1,
    accessible: true,
    occupancy: '50%',
    sensors: 'GPS Connected'
  }
];

// Smart Transport Buses
export const BUS_ROUTES = [
  {
    id: 'BUS-101',
    routeNumber: 'Route 4 (South Metro Corridor)',
    driverName: 'Ramesh Gowda',
    vehicleNumber: 'KA-05-CA-4022',
    capacity: 54,
    currentLocation: 'Silk Board Junction (Stop 6 of 9)',
    estimatedArrival: '8:42 AM (in 12 mins)',
    status: 'On Schedule',
    delayMinutes: 0,
    coordinates: { lat: 12.9172, lng: 77.6228 },
    gpsStatus: 'Live GPS Connected'
  },
  {
    id: 'BUS-102',
    routeNumber: 'Route 7 (East Tech Boulevard)',
    driverName: 'Suresh Kumar',
    vehicleNumber: 'KA-05-CA-4078',
    capacity: 54,
    currentLocation: 'Marathahalli Underpass (Stop 4 of 8)',
    estimatedArrival: '8:55 AM (in 25 mins)',
    status: 'Delayed due to traffic',
    delayMinutes: 8,
    coordinates: { lat: 12.9562, lng: 77.7011 },
    gpsStatus: 'Live GPS Connected'
  },
  {
    id: 'BUS-103',
    routeNumber: 'Route 12 (North Residential Link)',
    driverName: 'Mohan Lal',
    vehicleNumber: 'KA-05-CA-4104',
    capacity: 50,
    currentLocation: 'Hebbal Flyover (Stop 7 of 10)',
    estimatedArrival: '8:38 AM (in 8 mins)',
    status: 'On Schedule',
    delayMinutes: 0,
    coordinates: { lat: 13.0358, lng: 77.5970 },
    gpsStatus: 'Live GPS Connected'
  }
];

// Smart Library Catalogue
export const LIBRARY_BOOKS = [
  {
    id: 'LIB-1001',
    title: 'Deep Learning: Foundations and Concepts',
    author: 'Ian Goodfellow, Yoshua Bengio, Aaron Courville',
    isbn: '978-0262035613',
    category: 'Artificial Intelligence',
    copiesAvailable: 4,
    totalCopies: 10,
    location: 'Stack 3, 2nd Floor, AI Section',
    status: 'Available',
    summary: 'Comprehensive textbook covering mathematical foundations, deep feedforward networks, convolutional neural networks, and sequence modeling.'
  },
  {
    id: 'LIB-1002',
    title: 'Reinforcement Learning: An Introduction',
    author: 'Richard S. Sutton & Andrew G. Barto',
    isbn: '978-0262039246',
    category: 'Machine Learning',
    copiesAvailable: 1,
    totalCopies: 8,
    location: 'Stack 3, 2nd Floor, Shelf B',
    status: 'Limited Stock',
    summary: 'The definitive guide to Markov Decision Processes, dynamic programming, temporal-difference learning, and policy gradient methods.'
  },
  {
    id: 'LIB-1003',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    isbn: '978-1449373320',
    category: 'Cloud & Distributed Systems',
    copiesAvailable: 0,
    totalCopies: 6,
    location: 'Stack 4, 3rd Floor',
    status: 'Reserved (Available on Oct 24)',
    summary: 'Deep examination of data storage engines, distributed consensus, partitioning, replication, and fault-tolerant system architecture.'
  },
  {
    id: 'LIB-1004',
    title: 'Introduction to Algorithms (CLRS)',
    author: 'Cormen, Leiserson, Rivest, Stein',
    isbn: '978-0262046305',
    category: 'Computer Science Core',
    copiesAvailable: 7,
    totalCopies: 15,
    location: 'Stack 1, 1st Floor',
    status: 'Available',
    summary: 'Standard collegiate reference on sorting, graph algorithms, dynamic programming, greediness, and complexity theory.'
  }
];

// Facilities & Lab Booking
export const CAMPUS_FACILITIES = [
  {
    id: 'FAC-01',
    name: 'Advanced Robotics Simulation Lab (Room 204)',
    building: 'Innovation & Robotics Center',
    capacity: 35,
    equipment: 'ROS 2 Workstations, Franka Emika Cobot, TurtleBot 4, High-Speed Vision Sensors',
    availableSlots: ['10:00 AM - 12:00 PM', '02:00 PM - 04:00 PM', '04:30 PM - 06:30 PM'],
    occupancyType: 'IoT Verified',
    status: 'Available'
  },
  {
    id: 'FAC-02',
    name: 'High Performance GPU Computing Cluster',
    building: 'Turing Technology Block',
    capacity: 20,
    equipment: '8x NVIDIA A100 80GB, Slurm Scheduler, NVLink Interconnect',
    availableSlots: ['01:00 PM - 03:00 PM', '05:00 PM - 07:00 PM'],
    occupancyType: 'IoT Verified',
    status: 'In Use'
  },
  {
    id: 'FAC-03',
    name: 'Library Collaborative Study Pod #4',
    building: 'Central University Library',
    capacity: 6,
    equipment: '4K Interactive Display, Whiteboard Wall, Noise Dampening, Fast Charging',
    availableSlots: ['09:00 AM - 11:00 AM', '11:30 AM - 01:30 PM', '03:00 PM - 05:00 PM'],
    occupancyType: 'Sensor Monitored',
    status: 'Available'
  },
  {
    id: 'FAC-04',
    name: 'Campus Seminar Auditorium B',
    building: 'Central Administration Block',
    capacity: 250,
    equipment: 'Dual Laser Projectors, Surround Sound, Live Streaming Suite',
    availableSlots: ['02:00 PM - 06:00 PM'],
    occupancyType: 'Simulated',
    status: 'Booked'
  }
];

// Scholarships & Student Opportunities
export const SCHOLARSHIPS_DATA = [
  {
    id: 'SCH-01',
    title: 'Merit-Based Academic Excellence Award 2026',
    provider: 'University Endowment Foundation',
    amount: '₹75,000 / Semester',
    deadline: 'November 15, 2026',
    eligibility: 'CGPA >= 8.75, No active backlogs, Regular attendance >= 85%',
    requiredDocs: ['Official Grade Transcript', 'Recommendation Letter', 'Identity Proof'],
    status: 'Open for Applications',
    verified: true
  },
  {
    id: 'SCH-02',
    title: 'Women in Engineering & AI Fellowship',
    provider: 'Global Tech Diversity Initiative',
    amount: '₹1,00,000 + Industry Mentorship',
    deadline: 'December 1, 2026',
    eligibility: 'Female students enrolled in CS/AI/ECE with demonstrated project leadership',
    requiredDocs: ['Project Portfolio', 'Statement of Purpose', 'Faculty Endorsement'],
    status: 'Open for Applications',
    verified: true
  },
  {
    id: 'SCH-03',
    title: 'Undergraduate Research Innovation Grant',
    provider: 'National Science & Tech Council',
    amount: 'Up to ₹1,50,000 project funding',
    deadline: 'November 30, 2026',
    eligibility: 'Original research proposal under faculty supervision',
    requiredDocs: ['Research Abstract', 'Budget Breakdown', 'Ethics Approval Form'],
    status: 'Reviewing Proposals',
    verified: true
  }
];

// Campus Issue Reporting / Tickets
export const INITIAL_TICKETS = [
  {
    id: 'TCK-2026-881',
    title: 'Wi-Fi Access Point Frequent Disconnections in Turing Block 3rd Floor',
    category: 'Internet & Technical',
    location: 'Turing Technology Block, 3rd Floor Corridors',
    priority: 'Medium',
    status: 'In Progress',
    assignedTo: 'Network Operations Cell',
    submittedAt: 'Today, 08:15 AM',
    reportedBy: 'Aditya Sharma',
    aiClassified: 'Network Infrastructure Fault',
    resolutionNote: 'Technician dispatched to replace PoE switch in Rack 3B.'
  },
  {
    id: 'TCK-2026-879',
    title: 'Water Cooler Filter Replacement Needed',
    category: 'Hostel & Facilities',
    location: 'Aryabhatta Hostel, Block B 2nd Floor',
    priority: 'Low',
    status: 'Assigned',
    assignedTo: 'Plumbing & Water Maintenance',
    submittedAt: 'Yesterday, 04:30 PM',
    reportedBy: 'Karthik Rao',
    aiClassified: 'Routine Facility Maintenance',
    resolutionNote: 'Scheduled for maintenance run at 11:30 AM.'
  },
  {
    id: 'TCK-2026-875',
    title: 'Projector HDMI Audio Distortion in Seminar Hall B',
    category: 'Classroom Equipment',
    location: 'Seminar Hall B',
    priority: 'High',
    status: 'Resolved',
    assignedTo: 'AV & Media Team',
    submittedAt: '18 Oct 2026',
    reportedBy: 'Dr. Meera Sen',
    aiClassified: 'AV Hardware Malfunction',
    resolutionNote: 'Replaced damaged optical audio splitter. Verified with faculty.'
  }
];

// Digital Twin & Sustainability IoT Sensor Data
export const DIGITAL_TWIN_METRICS = {
  campusPowerUsageKW: 428.6,
  powerBaselineKW: 450.0,
  powerSavingPercent: 4.8,
  dailyWaterConsumptionLiters: 18450,
  waterEfficiencyStatus: 'Optimal',
  averageIndoorAQI: 38, // Good
  campusTemperatureCelsius: 24.5,
  humidityPercent: 54,
  solarGenerationKW: 142.3,
  activeConnectedSensors: 284,
  simulatedSensorsLabel: 'Demonstration Mode: 72% Live LoRaWAN Sensors, 28% Simulated Anomaly Feeds',
  buildingsTelemetry: [
    { name: 'Turing Tech Block', powerKW: 124.5, tempC: 22.8, aqi: 34, status: 'Normal', occupancy: '78%' },
    { name: 'Central Library', powerKW: 68.2, tempC: 22.1, aqi: 28, status: 'Optimal', occupancy: '62%' },
    { name: 'Innovation Center', powerKW: 112.4, tempC: 23.4, aqi: 42, status: 'Peak Usage', occupancy: '84%' },
    { name: 'Aryabhatta Hostel', powerKW: 82.1, tempC: 25.1, aqi: 46, status: 'Normal', occupancy: '94%' },
    { name: 'Science Complex', powerKW: 41.4, tempC: 23.0, aqi: 38, status: 'Eco-Mode', occupancy: '45%' }
  ],
  aiInsights: [
    'HVAC load in Innovation Center projected to peak between 2:00 PM - 4:00 PM. Automated pre-cooling recommended to conserve 14 kWh.',
    'No water pressure anomalies detected across 4 hostel manifolds in the last 24 hours.',
    'Rooftop solar arrays generating 33.2% of total daylight campus energy.'
  ]
};

// Official College Knowledge Base for CampusMate RAG
export const KNOWLEDGE_BASE_DOCS = [
  {
    id: 'DOC-REG-01',
    title: 'Academic Regulations 2025-2026 (Clause 7.2 - Attendance Criteria)',
    category: 'Attendance & Grading',
    content: 'Students must maintain a minimum of 75% attendance in each registered theory and laboratory course to be eligible for End-Semester Examinations. A condonation of up to 10% may be granted by the Academic Council on verified medical grounds supported by the Campus Health Center.',
    url: '#regulations-attendance'
  },
  {
    id: 'DOC-EXAM-04',
    title: 'End-Semester Examination Guidelines & Hall Ticket Procedures',
    category: 'Examinations',
    content: 'Hall tickets are issued digitally 7 days prior to examinations through the Smart AI Campus portal. Students must carry their RFID Smart ID card and the digital or printed hall ticket. Cell phones and non-programmable calculators are strictly regulated.',
    url: '#exam-guidelines'
  },
  {
    id: 'DOC-FAC-12',
    title: 'Laboratory Equipment & Collaborative Pod Reservation Policy',
    category: 'Facilities',
    content: 'Students can reserve library study pods for up to 3 hours per slot. Advanced GPU workstations and robotics hardware require faculty approval or project registration. Cancellations must be made at least 1 hour in advance.',
    url: '#facility-policy'
  },
  {
    id: 'DOC-EMG-01',
    title: 'Campus Emergency Response, Safety Protocol & Hotlines',
    category: 'Campus Safety',
    content: 'Campus Security Control Room: +91 80 2845 9911. Medical Emergency / Ambulance: +91 80 2845 9922. Women Safety & Anti-Harassment Cell: +91 80 2845 9933. Emergency assembly zones are located in North Courtyard and Main Stadium Grounds.',
    url: '#emergency-contacts'
  },
  {
    id: 'DOC-TRN-03',
    title: 'Campus Fleet Transit Guidelines & Bus Delay Escalation',
    category: 'Transportation',
    content: 'Bus tracking operates with real-time GPS sensors. If a bus is delayed beyond 15 minutes due to road congestion, students are alerted via in-app push notifications and backup feeder vans are dispatched on high-density corridors.',
    url: '#transport-guidelines'
  }
];

// Pre-populated FAQs for CampusMate AI
export const FAQ_ITEMS = [
  {
    q: 'What is CampusMate AI and how does it assist students?',
    a: 'CampusMate AI is your 24/7 personal campus companion. It connects directly with verified university databases and regulations to help you track timetables, check attendance, book labs, trace campus transit, report maintenance issues, study complex engineering topics, and receive voice-guided support.'
  },
  {
    q: 'How does the Voice Assistant feature work?',
    a: 'CampusMate utilizes the modern Web Speech API to provide seamless speech-to-text input and natural text-to-speech output. You can tap the microphone button, ask questions naturally, view the real-time transcript, and hear spoken answers directly in your browser.'
  },
  {
    q: 'How is attendance calculated and how are alerts triggered?',
    a: 'Attendance is computed automatically from authorized faculty logs. If your attendance in any subject approaches 75%, CampusMate calculates exactly how many consecutive lectures you must attend to maintain safe exam eligibility.'
  },
  {
    q: 'Is student privacy and data protected?',
    a: 'Yes. Smart AI Campus strictly enforces role-based access control. No covert biometric tracking or facial recognition surveillance is used. All complaints and personal records are encrypted and accessible only to authorized personnel.'
  },
  {
    q: 'Can CampusMate AI perform actions on my behalf?',
    a: 'Yes! Authorized tools allow CampusMate to check room availability, schedule study pods, lodge support tickets, and set study reminders—always asking for your explicit confirmation before finalizing bookings.'
  }
];
