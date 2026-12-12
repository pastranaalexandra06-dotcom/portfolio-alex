/* ============================================================
   ALL SITE CONTENT LIVES HERE. Edit values; never touch the design.
   Replace every "Your ..." / example.com placeholder.
   ============================================================ */
window.SITE = {
  person: {
    name: "Alexandra Eujheane Pastrana",
    initials: "YN",
    title: "IT Support Specialist",
    roles: ["IT Support Specialist", "Systems Troubleshooter", "Aspiring Cloud Engineer"], // typing effect
    tagline: "I keep systems running and turn messy IT problems into reliable, documented solutions.",
    location: "Imus, Calabarzon, Philippines",
    availability: "Open to full-time and freelance roles",
    focus: "Infrastructure support, networking and automation",
    interests: "Cloud, cybersecurity, DevOps",
    bio: [
      "I’m a third-year BS Information Technology student from Cavite who builds small web apps for everyday local problems, from queue management to inventory tracking. I’m still learning, and I’m looking for an internship where I can contribute to real projects, get feedback from experienced developers, and grow my skills.",
    ],
    photo: "images/me.jpg",            // e.g. "images/me.jpg" (leave empty for a placeholder)
    photoAlt: "Portrait of Alexandra Eujheane Pastrana"
  },
  links: {
    email: "Pastranaalexandra06@gmail.com",
    github: "https://github.com/pastranaalexandra06-dotcom",
    linkedin: "https://www.linkedin.com/in/your-username",
    resume: "https://drive.google.com/file/d/14NxutfNfeTaPxOupUrk-NTw4oYkzO8w1/view"
  },
  contact: {
    heading: "Let’s work together",
    text: "I’m open to new roles and projects. Send a message and I’ll reply within two business days.",
    formEndpoint: "" // paste your Formspree/Netlify endpoint to enable the form
  },

  /* Add or remove a group freely: { category, items[] } */
  skills: [
    { category: "Programming", items: ["Python", "JavaScript"] },
    { category: "Web Development", items: ["HTML", "CSS", "JavaScript"] },
    { category: "Databases", items: ["MySQL", "PHPMyAdmin"] },
  ],

  /* One object per project. Copy a block to add one. featured:false hides it. */
  projects: [
    {
      title: "COFFEEPROJECT ORDERING SYSTEM",
      description: "Cofee project POS system to make the order process more efficient.",
      technologies: ["JAVA", "PHPMYADMIN", "MYSQL"],
      image: "images/coffee.png", imageAlt: "Monitoring dashboard preview",
      liveUrl: "", githubUrl: "https://github.com/Ryuu200522/COFFEEPROJECT-ORDERING-SYSTEM",
      featured: true,
      details: {
        problem: "No visibility into failures on self-hosted services.",
        role: "Designed and built it solo.",
        approach: "Containerized collectors push metrics to Grafana with alert rules.",
        features: ["Search and browse for available books", "Reserve a book online", "Check book availability in real time", "Track borrowed and returned books  Check book availability in real timeTrack borrowed and returned books"],
        challenges: "Noisy alerts. Fixed with thresholds and retry windows.",
        results: "Replace with outcome.", screenshots: [{src:"images/coffee.png", alt: "Monitoring dashboard preview"}]
      }
    },
    {
      title: "Book Buddy",
      description: "BookBuddy is a library booking and reservation system that lets students reserve books online. They can search for a book and check if it's still available.",
      technologies: ["Python", "FastAPI", "Javascript", "HTML", "CSS", "MySQL"],
      image: "images/bookbuddy.jpg", imageAlt: "Book Buddy preview",
      liveUrl: "", githubUrl: "",
      featured: true,
      details: {
        problem: "Library still use paper logbooks or manual lists to track borrowed books and reservation. This may cause mistake and makes it hard for the student to find or know if the book is still available.",
        role: "Designed and built it solo.",
        approach: "Containerized collectors push metrics to Grafana with alert rules.",
        features: ["Search and browse for available books", "Reserve a book online", "Check book availability in real time", "Track borrowed and returned books"],
        challenges: "BookBuddy helps replace these problems with a faster and organized process.",
        results: "Replace with outcome.", screenshots: [{src:"images/bookbuddy.jpg", alt: "Book Buddy preview"}]
      }
    },
    {
      title: "Network Segmentation Plan",
      description: "Office network redesign with VLANs and documented firewall rules.",
      technologies: ["Cisco", "VLAN", "Documentation"],
      image: "", imageAlt: "Network topology diagram",
      liveUrl: "", githubUrl: "",
      featured: true,
      details: {
        problem: "A flat network exposed every device to every other.",
        role: "Network designer and documenter.",
        approach: "Separated staff, guest and server traffic into VLANs.",
        features: ["VLAN map", "Rule matrix"],
        challenges: "Legacy printers needed a dedicated segment.",
        results: "Replace with outcome.", screenshots: []
      }
    }
  ],

  /* One object per certification. Newest first. */
  certifications: [
    { name: "Cloud loT Cybersecurity: Protecting the Data in Connected System", issuer: "Cybersecurity essential", date: "September 22, 2026", credentialId: "", url: "images/certificate.png", badge: "images/certificate.png" },
    { name: "Network Security: Protecting the Data in every loT Device", issuer: "Cybersecurity essential", date: "September 22, 2026", credentialId: "", url: "", badge: "images/certificate.png" },
    { name: "Artificial Intelligence: Prompt Engineering", issuer: "Cybersecurity essential", date: "September 22, 2026", credentialId: "", url: "", badge: "images/certificate.png" },
  ],

  /* type: Work | Education | Internship | Freelance | Volunteer */
  experience: [
    {
      type: "Education", role: "BS in Information Technology", org: "Cavite State University - Bacoor Campus",
      start: "2024", end: "Present",
      summary: "ASSISTANT TREASURER - Information Technology Society",
      bullets: ["CLASS PRESIDENT, CLASS TREASURER, CLASS SECRETARY",],
      tech: []
    },
    {
      type: "Education", role: "SENIOR HIGH SCHOOL", org: "Southeast Asia Institute of Trade and Technology Inc.",
      start: "2022", end: "2024",
      summary: "Technology Vocational Livelihood strand with a focus on computer systems servicing.",
      bullets: [], tech: []
    },
  ]
};
