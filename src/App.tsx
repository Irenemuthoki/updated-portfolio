import React, { useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  Briefcase,
  User,
  Menu,
  X,
  Download,
  Calendar,
  Users,
  FolderGit,
  Award,
  Lightbulb,
  MessageSquare,
  Zap,
  Server,
  Smartphone,
  Palette,
  Quote,
  ChevronLeft,
  ChevronRight,
  Send,
} from "lucide-react";

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Joshua Ian",
      role: "CEO, Theeoval store Kenya",
      image:
        "",
      text: "Working with this developer was an absolute pleasure. The web application exceeded our expectations in both functionality and design. Highly recommended!",
    },
    {
      name: "Jackline Nyabuto",
      role: "Founder, Digital Solutions",
      image:
        "",
      text: "Professional, reliable, and skilled. Delivered our e-commerce platform on time and within budget. The attention to detail was impressive.",
    },
    {
      name: "Michael Odhiambo",
      role: "Product Manager, InnovateHub",
      image:
        "",
      text: "Exceptional technical skills and great communication throughout the project. The final product was exactly what we needed to scale our business.",
    },
    {
      name: "Grace Akinyi",
      role: "Marketing Director, BrandWave",
      image:
        "",
      text: "A talented developer who truly understands client needs. Our website's performance and user experience improved dramatically. Worth every penny!",
    },
  ];

  const projects = [
    {
      title: "TheeOval Store Website",
      description:
        "A full-stack e-commerce solution with real-time inventory management, payment integration, and admin dashboard.",
      tech: ["HTML", "CSS", "JavaScript", "Laravel"],
      github: "https://github.com/Irenemuthoki/Theeovalstore",
      live: "https://theeovalstore.netlify.app/",
      metrics: "Increased conversion rate by 35%",
      image: "/assets/Theeoval.png",
    },
    {
      title: "zangupay website",
      description:
        "A fintech platform designed to simplify financial operations for businesses and organizations.",
      tech: ["React.js, TypeScript, TailwindCSS, MongoDB, Shadcn/UI"],
      github: "https://github.com/JavowiredTiger/zangu-platform-web",
      live: "https://zangupay.com/",
      metrics: "Used by 500+ users",
      image: "/assets/zangupay.png",
    },
    {
      title: "Farm Website",
      description:
        "Real-time weather application with forecasts, interactive maps, and location-based alerts using external APIs.",
      tech: ["HTML", "OpenWeather API", "CSS", "JAVASCRIPT", "LARAVEL"],
      github: "https://github.com/Irenemuthoki/Green-Valley-frontend",
      live: "https://github.com/Irenemuthoki/Green-Valley-frontend",
      metrics: "10k+ monthly active users",
      image: "assets/valley.png",
    },
    {
      title: "Nairobi Waste management System",
      description: "Analytics dashboard for tracking waste in nairobi.",
      tech: ["React", "Node.js", "tailwind css", "shadcn ui", "data analysis"],
      github: "https://github.com/Irenemuthoki/Nairobi-Waste-Management-System",
      live: "https://nairobi-waste-management-system.vercel.app/",
      metrics: "collect 50M+ daily waste",
      image: "assets/waste.png",
    },
    {
      title: "srmhub website",
      description: "A business management platform for seamless operations.",
      tech: [
        "ReactJS",
        "Firebase",
        "nextjs",
        "tailwin css",
        "shacn ui",
        "mongodb",
        "restul api",
      ],
      github: "https://github.com/JavowiredTiger/srmhub-platform-web",
      live: "https://srmhub.com",
      metrics: "5000+ active users",
      image: "assets/srm.png",
    },
    {
      title: "SoftWebix",
      description:
        "At SoftWebix, we’re not just developers — we’re problem solvers. Founded in 2024, we became the first IT company in Hong Kong to provide a complete one-stop tech solution.",
      tech: ["HTML", "CSS", "JAVASCRIPT", "LARAVEL"],
      github: "https://github.com/yourusername/project6",
      live: "https://project6-demo.com",
      metrics: "1000+ service users",
      image: "assets/sotwebix.png",
    },
  ];

  const technicalSkills = [
    { name: "React", level: "Expert", category: "Frontend" },
    { name: "JavaScript", level: "Expert", category: "Frontend" },
    { name: "TypeScript", level: "Intermediate", category: "Frontend" },
    { name: "HTML/CSS", level: "Expert", category: "Frontend" },
    { name: "Tailwind CSS", level: "Expert", category: "Frontend" },
    { name: "Next.js", level: "Intermediate", category: "Frontend" },
    { name: "Vue.js", level: "Beginner", category: "Frontend" },
    { name: "Flutter", level: "Beginner", category: "Frontend" },
    { name: "Node.js", level: "Intermediate", category: "Backend" },
    { name: "Express", level: "Intermediate", category: "Backend" },
    { name: "Python", level: "Expert", category: "Backend" },
    { name: "Laravel", level: "Intermediate", category: "Backend" },
    { name: "REST APIs", level: "Expert", category: "Backend" },
    { name: "Kubernetes", level: "Beginner", category: "Backend" },
    { name: "MongoDB", level: "Intermediate", category: "Database" },
    { name: "PostgreSQL", level: "Beginner", category: "Database" },
    { name: "Firebase", level: "Beginner", category: "Database" },
    { name: "Git", level: "Expert", category: "Tools" },
    { name: "Docker", level: "Beginner", category: "Tools" },
    { name: "AWS", level: "Beginner", category: "Tools" },
    { name: "Jira", level: "Intermediate", category: "Tools" },
    { name: "Scratch", level: "Intermediate", category: "Tools" },
    { name: "Arduino", level: "Intermediate", category: "Tools" },
    { name: "Jenkins", level: "Beginner", category: "Tools" },
    { name: "Postman", level: "Intermediate", category: "Tools" },
  ];

  const softSkills = [
    "Problem Solving",
    "Team Collaboration",
    "Communication",
    "Time Management",
    "Adaptability",
    "Critical Thinking",
    "Attention to Detail",
    "Client Relations",
  ];

  const services = [
    {
      icon: Code,
      title: "Web Development",
      description:
        "Building responsive, modern web applications using React, Node.js, and the latest technologies.",
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description:
        "Creating mobile-responsive interfaces that provide seamless experiences across all devices.",
    },
    {
      icon: Server,
      title: "Backend Development",
      description:
        "Developing robust APIs and server-side solutions with Node.js, Express, and database integration.",
    },
    {
      icon: Palette,
      title: "UI/UX Implementation",
      description:
        "Transforming designs into pixel-perfect, interactive user interfaces with smooth animations.",
    },
    {
      icon: Zap,
      title: "Coding And Robotics Trainer",
      description:
        "Skilled in introducing chidren to programming, robotics, and computational thinking using fun, practical,and project-based learning approaches.",
    },
    {
      icon: Lightbulb,
      title: "Technical Consulting",
      description:
        "Providing expert advice on technology stack, architecture, and best practices for your projects.",
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Expert":
        return "text-green-400 bg-green-400/10 border-green-400/30";
      case "Intermediate":
        return "text-blue-400 bg-blue-400/10 border-blue-400/30";
      case "Beginner":
        return "text-yellow-400 bg-yellow-400/10 border-yellow-400/30";
      default:
        return "text-gray-400 bg-gray-400/10 border-gray-400/30";
    }
  };

  const scrollToSection = (id: string) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("home");
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
    setMobileMenuOpen(false);
  };

  // Track active section on scroll
  React.useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "about",
        "services",
        "projects",
        "skills",
        "testimonials",
        "contact",
      ];
      const scrollPosition = window.scrollY + 100;

      if (window.scrollY < 300) {
        setActiveSection("home");
        return;
      }

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm z-50 border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Irene.dev
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className={`hover:text-blue-400 transition ${
                  activeSection === "home" ? "text-blue-400 font-semibold" : ""
                }`}
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className={`hover:text-blue-400 transition ${
                  activeSection === "about" ? "text-blue-400 font-semibold" : ""
                }`}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className={`hover:text-blue-400 transition ${
                  activeSection === "services"
                    ? "text-blue-400 font-semibold"
                    : ""
                }`}
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className={`hover:text-blue-400 transition ${
                  activeSection === "projects"
                    ? "text-blue-400 font-semibold"
                    : ""
                }`}
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className={`hover:text-blue-400 transition ${
                  activeSection === "skills"
                    ? "text-blue-400 font-semibold"
                    : ""
                }`}
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className={`hover:text-blue-400 transition ${
                  activeSection === "testimonials"
                    ? "text-blue-400 font-semibold"
                    : ""
                }`}
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className={`hover:text-blue-400 transition ${
                  activeSection === "contact"
                    ? "text-blue-400 font-semibold"
                    : ""
                }`}
              >
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-gray-800 border-t border-gray-700">
            <div className="px-4 py-3 space-y-3">
              <button
                onClick={() => scrollToSection("home")}
                className={`block w-full text-left py-2 hover:text-blue-400 ${
                  activeSection === "home" ? "text-blue-400 font-semibold" : ""
                }`}
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className={`block w-full text-left py-2 hover:text-blue-400 ${
                  activeSection === "about" ? "text-blue-400 font-semibold" : ""
                }`}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className={`block w-full text-left py-2 hover:text-blue-400 ${
                  activeSection === "services"
                    ? "text-blue-400 font-semibold"
                    : ""
                }`}
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className={`block w-full text-left py-2 hover:text-blue-400 ${
                  activeSection === "projects"
                    ? "text-blue-400 font-semibold"
                    : ""
                }`}
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className={`block w-full text-left py-2 hover:text-blue-400 ${
                  activeSection === "skills"
                    ? "text-blue-400 font-semibold"
                    : ""
                }`}
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className={`block w-full text-left py-2 hover:text-blue-400 ${
                  activeSection === "testimonials"
                    ? "text-blue-400 font-semibold"
                    : ""
                }`}
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className={`block w-full text-left py-2 hover:text-blue-400 ${
                  activeSection === "contact"
                    ? "text-blue-400 font-semibold"
                    : ""
                }`}
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Frontend Engineer
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
            I build modern web applications that solve real problems.
            Specializing in creating seamless user experiences.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <span className="px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-300 text-sm font-semibold">
              React.js
            </span>
            <span className="px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-300 text-sm font-semibold">
              TypeScript
            </span>
            <span className="px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-300 text-sm font-semibold">
              Next.js
            </span>
            <span className="px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-300 text-sm font-semibold">
              Tailwind CSS
            </span>
            <span className="px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-300 text-sm font-semibold">
              JavaScript
            </span>
          </div>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="/CV.IRENE MUTHOKIpdf"
              download
              className="flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition transform hover:scale-105"
            >
              <Download size={20} />
              Download Resume
            </a>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <User className="text-blue-400" size={32} />
            <h2 className="text-4xl font-bold">About Me</h2>
          </div>

          {/* Stats Cards - Smaller */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-12 max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-3 border border-gray-700 text-center transform hover:scale-105 transition">
              <Calendar className="mx-auto mb-1 text-blue-400" size={24} />
              <div className="text-xl font-bold mb-0.5 text-blue-400">
                2 Years
              </div>
              <div className="text-gray-400 text-xs">Experience</div>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-3 border border-gray-700 text-center transform hover:scale-105 transition">
              <Users className="mx-auto mb-1 text-blue-400" size={24} />
              <div className="text-xl font-bold mb-0.5 text-blue-400">5+</div>
              <div className="text-gray-400 text-xs">Nairobi Clients</div>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-3 border border-gray-700 text-center transform hover:scale-105 transition">
              <FolderGit className="mx-auto mb-1 text-blue-400" size={24} />
              <div className="text-xl font-bold mb-0.5 text-blue-400">6</div>
              <div className="text-gray-400 text-xs">Projects</div>
            </div>
          </div>

          {/* About Text */}
          <div className="space-y-4 text-gray-300 text-lg max-w-4xl mx-auto">
            <p>
              I am Irene Muthoki, a passionate developer with 2 years of
              experience building web applications that make a difference. I
              love turning complex problems into simple, beautiful, and
              intuitive solutions.
            </p>
            <p>
              Based in Nairobi, I've had the privilege of working with local
              businesses and startups, helping them establish their digital
              presence and build scalable web solutions.
            </p>
            <p>
              Currently, I'm available for freelance projects and open to
              full-time opportunities where I can contribute to meaningful
              projects and continue growing as a developer.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies,
              contributing to open source projects, and staying up-to-date with
              the latest trends in web development.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Briefcase className="text-blue-400" size={32} />
            <h2 className="text-4xl font-bold">Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition transform hover:scale-105"
                >
                  <Icon className="text-blue-400 mb-4" size={40} />
                  <h3 className="text-xl font-bold mb-3 text-blue-400">
                    {service.title}
                  </h3>
                  <p className="text-gray-300">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <FolderGit className="text-blue-400" size={32} />
            <h2 className="text-4xl font-bold">Featured Projects</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-blue-500 transition transform hover:scale-105"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-blue-400">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-700 rounded-full text-sm text-blue-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-green-400 mb-4 flex items-center gap-2">
                    <Award size={16} />
                    {project.metrics}
                  </p>
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition"
                    >
                      <Github size={20} />
                      Code
                    </a>
                    <a
                      href={project.live}
                      className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition"
                    >
                      <ExternalLink size={20} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Code className="text-blue-400" size={32} />
            <h2 className="text-4xl font-bold">Technical Skills</h2>
          </div>

          {/* Technical Skills by Category */}
          {["Frontend", "Backend", "Database", "Tools"].map((category) => (
            <div key={category} className="mb-8">
              <h3 className="text-2xl font-bold mb-4 text-blue-400">
                {category}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {technicalSkills
                  .filter((skill) => skill.category === category)
                  .map((skill, i) => (
                    <div
                      key={i}
                      className="bg-gray-800 rounded-lg p-4 border border-gray-700"
                    >
                      <div className="font-semibold text-gray-200 mb-2">
                        {skill.name}
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full border ${getLevelColor(
                          skill.level,
                        )}`}
                      >
                        {skill.level}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          ))}

          {/* Soft Skills */}
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-6">
              <MessageSquare className="text-purple-400" size={28} />
              <h3 className="text-2xl font-bold text-purple-400">
                Soft Skills
              </h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {softSkills.map((skill, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-br from-purple-900/30 to-gray-800 rounded-lg p-4 border border-purple-500/30 text-center"
                >
                  <div className="text-gray-200">{skill}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Work Together</h2>
          <p className="text-xl text-gray-300 mb-8">
            I'm currently available for freelance projects and full-time
            opportunities. Let's create something amazing together!
          </p>
          <div className="flex justify-center gap-6 flex-wrap">
            <a
              href="mailto:irenemuthoki50@gmail.com"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition transform hover:scale-105"
            >
              <Mail size={20} />
              Email Me
            </a>
            <a
              href="https://github.com/Irenemuthoki"
              className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition transform hover:scale-105"
            >
              <Github size={20} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/irene-muthoki-1076a7231/"
              className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition transform hover:scale-105"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-12">
            <Quote className="text-blue-400" size={32} />
            <h2 className="text-4xl font-bold">Client Testimonials</h2>
          </div>

          <div className="relative">
            {/* Testimonial Card */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 md:p-12 border border-gray-700 shadow-2xl">
              <Quote className="text-blue-400 mb-6" size={48} />

              <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed italic">
                "{testimonials[currentTestimonial].text}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-16 h-16 rounded-full border-2 border-blue-400"
                />
                <div>
                  <h4 className="text-white font-bold text-lg">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-blue-400">
                    {testimonials[currentTestimonial].role}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-blue-600 hover:bg-blue-700 p-3 rounded-full transition transform hover:scale-110"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-blue-600 hover:bg-blue-700 p-3 rounded-full transition transform hover:scale-110"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentTestimonial === index
                    ? "bg-blue-400 w-8"
                    : "bg-gray-600 hover:bg-gray-500"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Name/Brand */}
          <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-8">
            Irene
          </h3>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-10">
            <button
              onClick={() => scrollToSection("home")}
              className="text-gray-300 hover:text-blue-400 transition"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-gray-300 hover:text-blue-400 transition"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-gray-300 hover:text-blue-400 transition"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-gray-300 hover:text-blue-400 transition"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-gray-300 hover:text-blue-400 transition"
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-gray-300 hover:text-blue-400 transition"
            >
              Contact
            </button>
          </div>

          {/* Social Media Icons */}
          <div className="flex justify-center gap-4 mb-10">
            <a
              href="linkedin.com/in/irene-muthoki-1076a7231/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-500 hover:bg-blue-600 p-3 rounded-xl transition transform hover:scale-110"
              aria-label="Linkedin"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
            <a
              href="https://instagram.com/_irene_muthok_i"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-500 hover:bg-blue-600 p-3 rounded-xl transition transform hover:scale-110"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://github.com/Irenemuthoki"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-500 hover:bg-blue-600 p-3 rounded-xl transition transform hover:scale-110"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-gray-400 text-sm">© Irene Portfolio. 2025</p>

          {/* WhatsApp Floating Button */}
          <a
            href="https://wa.me/254705953882"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-8 right-8 bg-green-500 hover:bg-green-600 p-4 rounded-full shadow-2xl transition transform hover:scale-110 z-50"
            aria-label="WhatsApp"
          >
            <Send size={24} className="text-white" />
          </a>
        </div>
      </footer>
    </div>
  );
}
