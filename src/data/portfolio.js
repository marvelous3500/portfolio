// import profileImg from '../assets/profile.png'; // Image not found

export const portfolioData = {
  personalInfo: {
    name: "Marvelous Sylvester",
    role: "Software Engineer",
    email: "marvelous3600@gmail.com",
    phone: ["+234 901 667 9763", "+234 906 535 5443"],
    location: "Nigeria",
    linkedin: "https://linkedin.com/in/marvelous-sylveste",
    profileImage: null, // profileImg
    summary: "Innovative Software Engineer with 7+ years of experience building and integrating enterprise banking and fintech systems used by financial institutions across Africa. Expert in microservices, payment gateways, and core banking integrations (including Oracle Flexcube, NIBSS, Interswitch, Remita, and crypto exchange APIs). Proven ability to lead teams in designing scalable, secure, and high-performance applications that process millions of transactions daily."
  },
  skills: {
    Backend: ["Java (Spring Boot)", "Go-lang", "Node.js", "NestJS"],
    "Banking Systems": ["Oracle Flexcube", "NIBSS", "Interswitch", "Remita", "Etranzact", "Crypto Exchange APIs"],
    Frontend: ["React.js", "HTML/CSS"],
    Databases: ["PostgreSQL", "MySQL"],
    "Cloud & DevOps": ["AWS", "Docker", "Jenkins", "NGINX", "CI/CD"],
    "Messaging & APIs": ["Kafka", "RabbitMQ", "REST", "SOAP", "OAuth2"],
    Testing: ["JUnit", "Mockito"],
    "Soft Skills": ["Leadership", "Collaboration", "Problem Solving", "Communication"]
  },
  experience: [
    {
      role: "Team Lead, Software Engineer",
      company: "Fasyl Nigeria Ltd",
      location: "Lagos, Nigeria (Remote)",
      date: "Feb 2023 – Present",
      products: "Core Banking Integration Suite, Flexcube Middleware, Payment Gateway, Agency Banking Platform",
      achievements: [
        "Lead development of an integration layer for Oracle Flexcube, automating and streamlining core banking operations such as account management, funds transfer, and balance inquiries.",
        "Integrated with major Nigerian payment and banking platforms — NIBSS, Interswitch, Remita, and Etranzact — to enable seamless interbank and card transactions.",
        "Architected a microservices-based payment gateway used by banks and fintech clients to process high-volume transactions with 99.99% uptime.",
        "Designed and implemented secure REST APIs for internal and external services, improving transaction throughput by 45%.",
        "Managed AWS deployments, Docker containerization, and NGINX load balancing, reducing infrastructure downtime by 30%.",
        "Introduced Kafka and RabbitMQ for asynchronous communication between microservices, ensuring smooth message delivery in high-traffic environments."
      ]
    },
    {
      role: "Software Engineer",
      company: "Flexisaf Edusoft",
      location: "Abuja, Nigeria (Remote)",
      date: "Apr 2017 – Feb 2023",
      products: "SAF School Management System, Exam Processing Suite, Candidate Payment Portal",
      achievements: [
        "Developed and optimized the SAF School Management System, used by hundreds of schools nationwide, managing over 2.5M student records.",
        "Designed and implemented a candidate payment portal integrated with Remita and Interswitch, processing payments for 2.5M+ users across multiple educational bodies.",
        "Reduced API response time from 60s to 4s, significantly enhancing reliability and scalability.",
        "Built a Spring Boot batch service capable of uploading 2M+ candidate records in under 4 minutes.",
        "Implemented image compression that reduced data storage by 80%, saving costs and improving performance.",
        "Transitioned monolithic systems into microservices, enabling modular scaling and independent deployments.",
        "Applied Google Lighthouse optimization, improving web app performance scores by 20%."
      ]
    }
  ],
  education: [
    {
      degree: "Higher National Diploma (HND) in Computer Engineering",
      institution: "Covenant Polytechnic",
      location: "Aba, Abia State",
      date: "Feb 2017"
    }
  ]
};
