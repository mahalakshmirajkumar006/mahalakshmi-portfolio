export const PORTFOLIO_DATA = {
  fullName: "MAHALAKSHMI R",
  introWordmark: "Mahaa R",
  role: "Electronics & Communication Engineering Student | Aspiring VLSI Engineer",
  tagline: "Designing Intelligent Systems. Exploring VLSI. Building the Future.",
  motto: "Design. Innovate. Engineer. Inspire.",
  heroBio:
    "I am a passionate Electronics and Communication Engineering student with a strong interest in VLSI Design, Semiconductor Technology, Embedded Systems, IoT, and Robotics. I enjoy transforming innovative ideas into practical engineering solutions through technical knowledge, creativity, and problem-solving.",

  aboutCards: [
    {
      index: "01",
      category: "ABOUT ME",
      badge: "B.E. ECE · 3RD YEAR",
      title: "Mahalakshmi R",
      accent: "#d32941",
      body: [
        "Third-year Bachelor of Engineering student in Electronics and Communication Engineering at K. Ramakrishnan College of Technology.",
        "Passionate about semiconductor technology, VLSI design, embedded systems, and emerging technologies—transforming ideas through academic projects, internships, and innovation activities."
      ],
      tags: ["Digital Electronics", "Microcontrollers", "Biomedical Sensing", "Automation"]
    },
    {
      index: "02",
      category: "EDUCATION",
      badge: "CURRENTLY STUDYING",
      title: "K. Ramakrishnan College of Technology",
      accent: "#d32941",
      body: [
        "Bachelor of Engineering (B.E.) in Electronics and Communication Engineering.",
        "Current Status: Third Year"
      ],
      meta: "Tiruchirappalli, Tamil Nadu, India",
      tags: ["B.E. ECE", "Third Year", "Tamil Nadu"]
    },
    {
      index: "03",
      category: "ACHIEVEMENT · 01",
      badge: "FIRST PLACE · NATIONAL",
      title: "IDEA PRESENTATION",
      subtitle: "SPIRIT 2K26",
      accent: "#f59e0b",
      body: [
        "Organized by the Department of Information Technology, JJ College of Engineering and Technology.",
        "National Level Technical Symposium recognition for innovative engineering ideation and presentation."
      ],
      meta: "March 10, 2026",
      tags: ["1st Place", "National Symposium"]
    },
    {
      index: "04",
      category: "ACHIEVEMENT · 02",
      badge: "FIRST PLACE · IEEE WIE",
      title: "SILENT SUSPECT",
      subtitle: "IEEE WIE Affinity Group",
      accent: "#f59e0b",
      body: [
        "Organized by IEEE Women in Engineering (WIE) Affinity Group at K. Ramakrishnan College of Technology.",
        "Awarded First Place for analytical problem-solving, sharp observation, and engineering reasoning."
      ],
      meta: "July 6, 2026",
      tags: ["1st Place", "IEEE WIE", "KRCT"]
    },
    {
      index: "05",
      category: "ACHIEVEMENT · 03",
      badge: "SECOND PLACE · IEEE WIE",
      title: "GENART",
      subtitle: "IEEE WIE Affinity Group",
      accent: "#e2e8f0",
      body: [
        "Organized by IEEE Women in Engineering (WIE) Affinity Group at K. Ramakrishnan College of Technology.",
        "Recognized with Second Place for creative technology exploration and visual-technical synthesis."
      ],
      meta: "June 24, 2026",
      tags: ["2nd Place", "IEEE WIE", "KRCT"]
    },
    {
      index: "06",
      category: "CAREER INTERESTS",
      badge: "OPEN TO OPPORTUNITIES",
      title: "Domains & Collaboration",
      accent: "#d32941",
      body: [
        "Actively seeking internships, technical collaborations, research opportunities, and engineering projects."
      ],
      list: [
        "VLSI Design and Verification",
        "Semiconductor Engineering",
        "ASIC and FPGA Design",
        "Embedded Systems Development",
        "Digital Electronics",
        "Hardware Design and Development"
      ]
    },
    {
      index: "07",
      category: "CAREER GOAL",
      badge: "FUTURE VISION",
      title: "Aspiring VLSI Engineer",
      accent: "#d32941",
      body: [
        "My career ambition is to become a skilled VLSI Engineer and contribute to innovative semiconductor and chip-design technologies.",
        "To build a successful career in VLSI Design and Semiconductor Engineering."
      ],
      tags: ["Chip Design", "RTL & HDL", "Semiconductors"]
    }
  ],

  workItems: [
    {
      id: "motosure-ai",
      code: "01",
      type: "patent-project",
      label: "PATENT 01 · PROJECT 01",
      title: "MOTOSURE AI",
      shortTitle: "MOTOSURE AI",
      subtitle: "Sensorless Predictive Maintenance for VFD Motors",
      image: "./public/images/motosure-ai.png",
      accent: "#d32941",
      accentRgb: [211, 41, 65],
      domain: ["AI", "Embedded Systems", "Industrial Automation"],
      summary:
        "An intelligent predictive maintenance innovation designed to monitor Variable Frequency Drive (VFD) motor conditions without relying on additional physical sensors.",
      highlightsHeading: "Focus Areas",
      highlights: [
        "Sensorless monitoring",
        "Predictive maintenance",
        "Motor condition monitoring",
        "Intelligent fault detection"
      ],
      year: "PUBLISHED PATENT"
    },
    {
      id: "cortiq-comb",
      code: "02",
      type: "patent-project",
      label: "PATENT 03 · PROJECT 04",
      title: "CORTIQ COMB",
      shortTitle: "CORTIQ COMB",
      subtitle: "Integrated Scalp Sweat Biosensing",
      image: "./public/images/cortiq-comb.png",
      accent: "#14b8a6",
      accentRgb: [20, 184, 166],
      domain: ["Biomedical Electronics", "Biosensors", "Embedded Systems", "IoT"],
      summary:
        "A handheld, non-invasive scalp sweat collection and physiological-monitoring innovation using a comb-shaped interface combining biochemical sensing, supplementary sensors, processing, and wireless communication.",
      highlightsHeading: "Key Features",
      highlights: [
        "Comb-shaped scalp-contact interface",
        "Sweat acquisition channels",
        "Hydrophilic sweat collection element",
        "Capillary-based fluid transportation",
        "Molecularly imprinted recognition layer",
        "Carbon-based electrochemical electrode",
        "Conductivity and temperature sensing",
        "Embedded processing and wireless communication"
      ],
      year: "PUBLISHED PATENT"
    },
    {
      id: "drip-irrigation",
      code: "03",
      type: "project",
      label: "PROJECT 02",
      title: "SMART SELF-CLEANING DRIP IRRIGATION",
      shortTitle: "SELF-CLEANING DRIP",
      subtitle: "Automated Pipeline Cleaning & Blockage Removal",
      image: "./public/images/drip-irrigation.png",
      accent: "#06b6d4",
      accentRgb: [6, 182, 212],
      domain: ["ESP32", "Pressure Sensor", "Relay", "Solenoid Valve", "IoT"],
      summary:
        "An automated pipeline cleaning system using pressure monitoring, ESP32, relay control, and a solenoid valve to identify and remove blockages before they disrupt irrigation flow.",
      highlightsHeading: "Key Technologies & Flow",
      highlights: [
        "Real-time pipeline pressure monitoring",
        "ESP32 microcontroller automation logic",
        "Relay-driven solenoid valve actuation",
        "Autonomous blockage identification & flushing",
        "IoT-ready monitoring architecture"
      ],
      year: "ENGINEERING PROJECT"
    },
    {
      id: "cleaning-tissue",
      code: "04",
      type: "patent-project",
      label: "PATENT 02 · PROJECT 03",
      title: "HAND-FREE CLEANING TISSUE",
      shortTitle: "CLEANING TISSUE",
      subtitle: "Three-Layer Innovative Hygiene and Cleaning Tissue",
      image: "./public/images/cleaning-tissue.png",
      accent: "#e11d48",
      accentRgb: [225, 29, 72],
      domain: ["Product Innovation", "Material Design"],
      summary:
        "An innovative three-layer hygiene tissue concept designed to combine skin comfort, active cleaning, and effective absorption in a single seamless structure.",
      highlightsHeading: "Key Features",
      highlights: [
        "Soft top layer for comfort",
        "Active cleaning layer containing selected cleaning ingredients",
        "Absorbent bottom layer to capture loosened dirt and liquids"
      ],
      year: "PUBLISHED PATENT"
    },
    {
      id: "auto-irrigation",
      code: "05",
      type: "project",
      label: "PROJECT 05",
      title: "AUTOMATED IRRIGATION SYSTEM",
      shortTitle: "AUTO IRRIGATION",
      subtitle: "Microcontroller & Soil Moisture Sensing",
      image: "./public/images/auto-irrigation.png",
      accent: "#10b981",
      accentRgb: [16, 185, 129],
      domain: ["Microcontroller", "Soil Moisture Sensor", "Embedded Systems"],
      summary:
        "A smart irrigation system using soil moisture sensors and a microcontroller to automate irrigation and reduce water wastage—engineered during the Retech Solutions embedded systems internship.",
      highlightsHeading: "System Highlights",
      highlights: [
        "Continuous soil moisture level sensing",
        "Closed-loop microcontroller pump control",
        "Water-conservation threshold automation",
        "Compact low-power embedded hardware design"
      ],
      year: "INTERNSHIP PROJECT"
    }
  ],

  experiences: [
    {
      code: "01",
      company: "SWYNEX Technologies",
      role: "VLSI Design Internship",
      status: "Selected – Offer Received",
      mode: "Remote / Project-Based",
      duration: "30 Days",
      dates: "December 22, 2026 – January 21, 2027",
      domain: "VLSI Design",
      activities: [
        "Digital controller logic specification",
        "Verilog HDL coding",
        "Simulation and testbench development"
      ]
    },
    {
      code: "02",
      company: "Retech Solutions Pvt. Ltd.",
      role: "Embedded Systems Internship",
      status: "Completed",
      mode: "Online",
      duration: "15 Days",
      dates: "June 15–29, 2026",
      domain: "Embedded Systems",
      activities: [
        "Project: Automated Irrigation System Using Microcontroller"
      ]
    },
    {
      code: "03",
      company: "Pantech.ai – Warriors Way",
      role: "30 Days Masterclass in Embedded System Design & IoT",
      status: "Completed",
      mode: "Masterclass",
      duration: "30 Days",
      dates: "July 25, 2026",
      domain: "Embedded & IoT",
      activities: [
        "Intensive training on embedded architectures, interfacing, and IoT workflows"
      ]
    },
    {
      code: "04",
      company: "Rajan Robotics",
      role: "Embedded System Design Using Arduino",
      status: "Value-Added Course",
      mode: "Hands-On",
      duration: "4 Days",
      dates: "October 2025",
      domain: "Robotics & Arduino",
      activities: [
        "Project Title: IROA"
      ]
    }
  ],

  skills: [
    {
      group: "01",
      category: "Programming Languages",
      items: ["Python", "C", "Java", "MATLAB"]
    },
    {
      group: "02",
      category: "VLSI & Engineering Tools",
      items: ["Xilinx Vivado", "Cadence Virtuoso", "MATLAB / Simulink"]
    },
    {
      group: "03",
      category: "Technical Interests",
      items: [
        "VLSI Design",
        "Semiconductor Technology",
        "Digital Electronics",
        "Embedded Systems",
        "Internet of Things (IoT)",
        "Robotics",
        "Biomedical Electronics",
        "Sensor Technology"
      ]
    },
    {
      group: "04",
      category: "Professional Skills",
      items: [
        "Problem Solving",
        "Critical Thinking",
        "Team Collaboration",
        "Technical Communication",
        "Innovation and Creativity",
        "Project Development"
      ]
    }
  ],

  certifications: [
    {
      code: "01",
      group: "NPTEL",
      title: "Innovation by Design",
      issuer: "NPTEL",
      date: "July–August 2025 · 4-week course",
      score: 55,
      scoreLabel: "55%"
    },
    {
      code: "02",
      group: "NPTEL",
      title: "FPGA Based Signal Processing Systems",
      issuer: "NPTEL",
      date: "January–April 2026 · 12-week course",
      score: 43,
      scoreLabel: "43%"
    },
    {
      code: "03",
      group: "SEMICONDUCTOR",
      title: "Introduction to Semiconductors",
      issuer: "Intel / India Semiconductor Mission",
      date: "Completed December 9, 2026",
      score: 100,
      scoreLabel: "COMPLETED"
    },
    {
      code: "04",
      group: "MICROCONTROLLER",
      title: "8 Bit Microcontrollers: Architecture of the PIC16",
      issuer: "Microchip University",
      date: "Certificate of Completion",
      score: 100,
      scoreLabel: "CERTIFIED"
    },
    {
      code: "05",
      group: "ADDITIONAL",
      title: "Communication Skills",
      issuer: "Passport to Earning (UNICEF / YuWaah)",
      date: "Certified Credential",
      score: 100,
      scoreLabel: "100%"
    },
    {
      code: "06",
      group: "ADDITIONAL",
      title: "Bano Job Ready",
      issuer: "Passport to Earning",
      date: "Certified Credential",
      score: 80,
      scoreLabel: "80%"
    }
  ],

  contact: {
    email: "mahalakshmi.rajkumar2006@gmail.com",
    linkedin: "https://www.linkedin.com/in/mahalakshmi-r-05737739a/",
    github: "https://github.com/mahalakshmirajkumar006",
    location: "Tamil Nadu, India",
    interests: [
      "VLSI Design",
      "Semiconductor Engineering",
      "Embedded Systems",
      "Digital Electronics",
      "ASIC & FPGA Design"
    ]
  }
};
