export const portfolioData = {
  personal: {
    name: "Harikaran J",
    title: "Full Stack Developer",
    roles: ["MERN Developer", "Django Developer", "Problem Solver", "Tech Enthusiast"],
    tagline: "Building scalable web applications with modern technologies",
    phone: "+91 7338923116",
    email: "harikaran2404@gmail.com",
    location: "Tirupattur, Tamil Nadu, India"
  },

  social: {
    github: "https://github.com/harikaran247",
    linkedin: "https://www.linkedin.com/in/harikaran-j-74a10b333/",
    email: "mailto:harikaran2404@gmail.com",
    phone: "tel:+917338923116"
  },

  about: {
    description: "I'm a passionate B.Tech IT student at Sri Eshwar College of Engineering (2024-2028) with a strong foundation in full-stack web development and problem-solving. I love building real-world applications that solve actual problems and scale effectively.",
    highlights: [
      "Full-stack development expertise with MERN and Django",
      "Strong DSA and competitive programming skills",
      "Experience with cloud technologies and modern DevOps",
      "Problem solver with 150+ LeetCode solutions",
      "Passionate about learning and implementing cutting-edge technologies"
    ]
  },

  skills: {
    "Programming Languages": {
      icon: "FiCode",
      items: ["C", "C++", "Java", "Python"]
    },
    "Frontend Development": {
      icon: "FiLayout",
      items: ["HTML5", "CSS3", "JavaScript", "React.js"]
    },
    "Backend Development": {
      icon: "FiServer",
      items: ["Node.js", "Express.js", "Spring Boot", "Django"]
    },
    "Database Management": {
      icon: "FiDatabase",
      items: ["MySQL", "MongoDB", "Firebase"]
    },
    "Tools & Technologies": {
      icon: "FiTool",
      items: ["VS Code", "Git", "IntelliJ IDEA", "Canva", "Flutter", "Postman", "Docker"]
    }
  },

  projects: [
    {
      id: 1,
      title: "Product Wishlist & Notes App",
      description: "A fully-featured MERN stack application that allows users to manage their product wishlists and personal notes efficiently. Features include secure CRUD operations, user authentication, and a responsive UI.",
      longDescription: "Developed a comprehensive MERN stack application designed to help users organize their wishlist and take personalized notes. The app implements secure user authentication, MongoDB database for persistent storage, and a React frontend with responsive design. Included features like real-time updates, search functionality, and categorization.",
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "JWT"],
      image: "/projects/product_wishlist.png",
      github: "https://github.com/harikaran247/product-wishlist-notes-app",
      demo: "https://demo.com",
      featured: true,
      stats: {
        commits: "45+",
        lines: "5000+",
        users: "50+"
      }
    },
    {
      id: 2,
      title: "Smart Complaint - Public Issue Reporting System",
      description: "A MERN-based web application with Leaflet map integration for reporting and tracking public issues. Includes user authentication, admin dashboard, and real-time complaint management.",
      longDescription: "Built a comprehensive complaint management system with geolocation capabilities. Features include interactive map display using Leaflet.js, user authentication with JWT, role-based access control, admin dashboard for complaint tracking and resolution, and real-time status updates.",
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Leaflet.js", "Tailwind CSS"],
      image: "/projects/smart_complaint.png",
      github: "https://github.com/harikaran247/smart-complaint",
      demo: "https://demo.com",
      featured: true,
      stats: {
        commits: "60+",
        lines: "7500+",
        users: "100+"
      }
    },
    {
      id: 3,
      title: "Inventory Management System",
      description: "A desktop-based inventory management system built with Java and MySQL. Tracks product stock and manages inventory records with efficient database integration.",
      longDescription: "Designed and developed a comprehensive inventory management system using Java Swing/AWT and MySQL. Features include real-time stock tracking, product management, supplier management, transaction history, and detailed reporting capabilities.",
      technologies: ["Java", "MySQL", "JDBC", "Swing/AWT", "OOP", "SQL"],
      image: "/projects/inventory_system.png",
      github: "https://github.com/harikaran247?tab=repositories",
      demo: "#",
      featured: false,
      stats: {
        commits: "35+",
        lines: "4000+",
        features: "15+"
      }
    },
    {
      id: 4,
      title: "Recipe Suggestion System",
      description: "Smart Recipe Management System with Pantry Tracking, AI-like Recipe Recommendations, Favorites, and Admin Dashboard.",
      longDescription: "A comprehensive recipe suggestion platform that helps users manage their pantry and provides smart recommendations based on available ingredients.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      image: "/projects/recipe_system.png",
      github: "https://github.com/harikaran247/recipe_suggestion_system",
      demo: "#",
      featured: false,
      stats: {}
    },
    {
      id: 5,
      title: "HackHub Management System",
      description: "A Flutter + Firebase platform for managing hackathons, competitions, team collaboration, project submissions, leaderboards, notifications, and event administration.",
      longDescription: "An all-in-one platform designed for organizing and participating in hackathons with real-time collaboration features.",
      technologies: ["Flutter", "Dart", "Firebase", "State Management", "Material UI"],
      image: "/projects/hackhub_system.png",
      github: "https://github.com/harikaran247/Hackathon-Competition-Management-System",
      demo: "#",
      featured: false,
      stats: {}
    }
  ],

  experience: {
    internships: [
      {
        company: "iGENUINE LEARNING",
        position: "MERN Stack Intern",
        duration: "December 2025",
        description: [
          "Successfully completed a MERN Stack Internship focused on full-stack web development.",
          "Built responsive and interactive web applications using React.js.",
          "Worked with Node.js, Express.js, and MongoDB for backend development and database integration."
        ],
        skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"]
      }
    ]
  },

  education: [
    {
      school: "Sri Eshwar College of Engineering",
      degree: "B.Tech Information Technology",
      duration: "2024 - 2028",
      gpa: "7.55",
      highlights: ["Strong in DSA and Web Development", "Active in hackathons and coding competitions"]
    },
    {
      school: "SRS Matric Hr. Sec. School",
      degree: "HSC",
      duration: "2022 - 2024",
      gpa: "87.3%",
      highlights: []
    },
    {
      school: "SRS Matric Hr. Sec. School",
      degree: "SSLC",
      duration: "2021 - 2022",
      gpa: "85.4%",
      highlights: []
    }
  ],

  certifications: [
    {
      title: "C Training",
      category: "Training",
      issuer: "IIT Bombay",
      date: "2024",
      description: "Successfully completed C training covering programming fundamentals, problem-solving techniques, and foundational concepts.",
      image: "/certificates/c.jpg",
      url: "#"
    },
    {
      title: "C++ Training",
      category: "Training",
      issuer: "IIT Bombay",
      date: "2024",
      description: "Successfully completed C++ training covering advanced problem-solving techniques and object-oriented programming concepts.",
      image: "/certificates/cpp.jpg",
      url: "#"
    },
    {
      title: "MATLAB Onramp",
      category: "Certification",
      issuer: "MathWorks",
      date: "2024",
      description: "Completed MATLAB Onramp certification covering MATLAB fundamentals, data analysis, visualization, and numerical computing.",
      image: "/certificates/matlab.jpg",
      url: "#"
    },
    {
      title: "MERN Stack Internship",
      category: "Internship",
      issuer: "iGENUINE Learning",
      date: "December 2025",
      description: "Completed an intensive MERN Stack internship program focused on full-stack web development, responsive user interfaces, backend APIs, and database integration.",
      image: "/certificates/mern.jpg",
      url: "#"
    },
    {
      title: "Guidewire DEVTrails Hackathon Participation",
      category: "National Hackathon",
      issuer: "Guidewire & EY",
      date: "2026",
      description: "Participated in the Guidewire DEVTrails University Hackathon representing Sri Eshwar College of Engineering. Collaborated on innovative problem-solving and software development challenges in a competitive national-level event.",
      image: "/certificates/devtrails.jpg",
      url: "#"
    }
  ],

  codingProfiles: {
    leetcode: {
      username: "Harikaran_J",
      url: "https://leetcode.com/u/Harikaran_J/",
      problemsSolved: "230+",
      maxStreak: "24+",
      activeDays: "100+",
      rank: "621,246",
      description: "Consistently solving data structures and algorithms problems to strengthen problem-solving skills, coding efficiency, and interview preparation."
    },
    skillrack: {
      url: "https://www.skillrack.com/faces/resume.xhtml?id=515456&key=4e081ca1e5120ecfe92db529e6607f3b57dcd843",
      rank: "50,404",
      programsSolved: "642",
      codeTrack: "393",
      codeTest: "20",
      bronzeBadges: "139",
      certificatesEarned: "3",
      topLanguages: {
        C: 342,
        Java: 138,
        Python: 87,
        SQL: 53
      },
      description: "Actively practicing programming and problem-solving on SkillRack with strong performance in C, Java, Python, and SQL. Consistently improving coding skills through structured challenges, coding tests, and assessments."
    }
  },

  achievements: [
    {
      title: "Participated in Global GameJam 2026",
      description: "Showcased creativity and innovation in game development",
      date: "2026"
    },
    {
      title: "Participated in Creatathon",
      description: "Created innovative solutions during hackathon event",
      date: "2025"
    },
    {
      title: "Participated in Freshathon",
      description: "Demonstrated technical skills in problem-solving",
      date: "2025"
    },
    {
      title: "150+ LeetCode Problems Solved",
      description: "Max Streak: 24 days, Active Days: 70+, Rank: Top 2%",
      date: "2024-2025"
    },
    {
      title: "800+ Skillrack Problems Solved",
      description: "Consistent practice and improvement in programming",
      date: "2024-2025"
    }
  ],

  stats: {
    projects: 5,
    codeCommits: "500+",
    linesOfCode: "20000+",
    yearsExperience: 1,
    problemsSolved: 950
  }
};
