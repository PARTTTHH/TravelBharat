import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, Download, Mail, MapPin, 
  Phone, GraduationCap, Briefcase, Award, Code2, Database, 
  Server, Globe, Sparkles, ExternalLink, ChevronRight, Layers
} from 'lucide-react';

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
  </svg>
);
import profileImg from '../developer/Parth Pungaonkar WBG.png';
import resumePdf from '../developer/Parth_Pungaonkar_Backend.pdf';

const Developer = () => {
  const skills = {
    backend: [
      "Python", "Django", "Django REST Framework (DRF)", "PostgreSQL", 
      "Neon Serverless DB", "RESTful API Design", "JWT Authentication", 
      "Role-Based Access Control (RBAC)", "MySQL"
    ],
    frontend: [
      "React.js (v19)", "JavaScript (ES6+)", "Vite", "Tailwind CSS (v4)", 
      "HTML5 / CSS3", "Axios", "React Router (v7)", "Context API"
    ],
    tools: [
      "Git & GitHub", "Render Cloud", "Vercel", "Postman", 
      "VS Code", "dj-database-url", "WhiteNoise", "Gunicorn"
    ],
    core: [
      "Data Structures & Algorithms (DSA)", "Object-Oriented Programming (OOP)", 
      "Relational Database Design (1:N & M:N)", "N+1 Query Optimization", "API Security"
    ]
  };

  const projects = [
    {
      title: "TravelBharat — Digital Tourism Encyclopedia of India",
      tagline: "Live Full-Stack Production Web Application",
      description: "A centralized, pan-India tourist destination discovery platform covering all 28 Indian States & 8 Union Territories (107 cities, 183+ verified tourist places). Built with Django REST Framework, PostgreSQL, React 19, and Tailwind CSS. Features dynamic multi-filter search, wishlists, and a dedicated admin moderation portal.",
      badges: ["Django", "DRF", "PostgreSQL", "React 19", "Tailwind CSS", "Vercel", "Render"],
      github: "https://github.com/PARTTTHH/TravelBharat",
      live: "https://travel-bharat-theta-five.vercel.app/"
    },
    {
      title: "DevConnect API Platform",
      tagline: "Stateless Backend Architecture with 29 REST Endpoints",
      description: "Robust social networking backend for developers designed across 4 modular Django apps (Auth, Profiles, Posts, Comments). Features secure JWT authentication, relational PostgreSQL schemas with cascading deletes, automated test suites, and thorough Postman API documentation.",
      badges: ["Python", "Django", "DRF", "PostgreSQL", "JWT", "Postman", "REST API"],
      github: "https://github.com/PARTTTHH/DevConnect-API"
    },
    {
      title: "pushtomain — Modern Kanban Web Application",
      tagline: "Productivity & Interactive Agile Task Workflow Manager",
      description: "A modern, highly intuitive Kanban board web application engineered for streamlined project management, visual task tracking, and agile workflows with responsive UI and dynamic state handling.",
      badges: ["JavaScript", "HTML5", "Modern CSS", "Workflow Management", "Kanban UI"],
      github: "https://github.com/PARTTTHH/pushtomain"
    },
    {
      title: "Gallery Web Application",
      tagline: "Dynamic Media Showcase & Tagged Categorization",
      description: "A responsive media gallery application built to explore and curate categorized collections with fluid transitions, optimized asset delivery, and intuitive user controls.",
      badges: ["JavaScript", "HTML5", "CSS3", "Vite", "Responsive Design"],
      github: "https://github.com/PARTTTHH/Gallery-Webapplication"
    },
    {
      title: "LeetCode & Problem Solving (DSA)",
      tagline: "Algorithmic Foundations & Core Problem Solving",
      description: "Systematic collection of solved Data Structures & Algorithms problems covering Arrays, Hash Maps, Two Pointers, Trees, and Recursion to maintain strong computer science problem-solving agility.",
      badges: ["DSA", "Python", "Java", "Algorithms", "Problem Solving"],
      github: "https://github.com/PARTTTHH/LeetCode-DSA"
    }
  ];
// bg-black/95  bg-slate-950
  return (
    <div className="w-full min-h-screen bg-black/95 text-slate-100 font-sans selection:bg-red-600 selection:text-white pb-24">
      
      <div className="bg-black/90 border-b border-neutral-800/80 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-400 hover:text-white transition-colors group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-red-500" />
            <span>Back to TravelBharat</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[11px] sm:text-xs text-neutral-400 font-medium">Available for Developer Opportunities</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-12">
        
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-neutral-900/90 via-neutral-900/50 to-neutral-950 border border-neutral-800 p-6 sm:p-10 lg:p-12 shadow-2xl">

          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-red-600/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8 lg:gap-12 text-center md:text-left">

            <div className="relative group shrink-0">
              <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden bg-gradient-to-tr from-neutral-950 via-neutral-900 to-neutral-800 border-2 border-red-500/40 shadow-2xl p-1 flex items-center justify-center">
                <img 
                  src={profileImg} 
                  alt="Parth Kiran Pungaonkar" 
                  className="w-full h-full object-cover object-top rounded-xl group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:-right-2 bg-gradient-to-r from-red-600 to-amber-600 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-lg border border-red-400/40">
                Full-Stack Dev
              </span>
            </div>

            <div className="flex-1 space-y-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/15 border border-red-500/30 text-red-400 text-xs font-bold tracking-wide uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Lead Creator of TravelBharat</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                  Parth Kiran Pungaonkar
                </h1>
                <p className="text-base sm:text-lg text-amber-400 font-medium">
                  Backend-Focused Full-Stack Developer &amp; BCA Scholar
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs sm:text-sm text-neutral-300">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-red-500" />
                  <span>Kolhapur, Maharashtra, India</span>
                </span>
                <span className="text-neutral-600 hidden sm:inline">•</span>
                <a href="mailto:parthpungaonkar@gmail.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
                  <Mail className="w-4 h-4 text-amber-400" />
                  <span>parthpungaonkar@gmail.com</span>
                </a>
                <span className="text-neutral-600 hidden sm:inline">•</span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>+91 9699865922</span>
                </span>
              </div>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-3xl pt-1">
                Passionate software developer specializing in scalable Python &amp; Django backends, 
                high-performance RESTful APIs, relational data modeling with PostgreSQL, and modern React 
                single-page applications. Dedicated to building robust software architectures, clean codebases, 
                and exceptional user experiences.
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-3">
                <a 
                  href={resumePdf} 
                  download="Parth_Pungaonkar_Backend_Resume.pdf"
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-red-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume (PDF)</span>
                </a>

                <a 
                  href="https://github.com/PARTTTHH/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white border border-neutral-700 font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
                >
                  <GithubIcon className="w-4 h-4 text-white" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-neutral-500" />
                </a>

                <a 
                  href="https://www.linkedin.com/in/parth-pungaonkar/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#0A66C2]/15 hover:bg-[#0A66C2] text-[#70b5f9] hover:text-white border border-[#0A66C2]/40 font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-neutral-400" />
                </a>
              </div>

            </div>

          </div>
        </section>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 text-center space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-red-500">36</p>
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">States &amp; UTs Engineered</p>
          </div>
          <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 text-center space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-amber-400">183+</p>
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Verified Destinations</p>
          </div>
          <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 text-center space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400">9 / 10</p>
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Internship Rating</p>
          </div>
          <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 text-center space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-sky-400">8.62</p>
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Cumulative BCA CGPA</p>
          </div>
        </section>

        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
              <Code2 className="w-7 h-7 text-red-500" />
              <span>Technical Skills &amp; Competencies</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400">
              Battle-tested tools, languages, and frameworks used in production applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
    
            <div className="p-6 rounded-2xl bg-neutral-900/70 border border-neutral-800 space-y-4 hover:border-red-500/40 transition-colors">
              <div className="flex items-center gap-2.5 text-red-400 font-bold text-base sm:text-lg">
                <Server className="w-5 h-5 text-red-500" />
                <span>Backend Engineering &amp; APIs</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.backend.map(s => (
                  <span key={s} className="px-3 py-1 rounded-lg bg-neutral-950 border border-neutral-800 text-xs font-semibold text-neutral-200">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-900/70 border border-neutral-800 space-y-4 hover:border-amber-500/40 transition-colors">
              <div className="flex items-center gap-2.5 text-amber-400 font-bold text-base sm:text-lg">
                <Globe className="w-5 h-5 text-amber-500" />
                <span>Frontend Architecture</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.frontend.map(s => (
                  <span key={s} className="px-3 py-1 rounded-lg bg-neutral-950 border border-neutral-800 text-xs font-semibold text-neutral-200">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-900/70 border border-neutral-800 space-y-4 hover:border-emerald-500/40 transition-colors">
              <div className="flex items-center gap-2.5 text-emerald-400 font-bold text-base sm:text-lg">
                <Database className="w-5 h-5 text-emerald-500" />
                <span>Cloud, Tools &amp; Databases</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map(s => (
                  <span key={s} className="px-3 py-1 rounded-lg bg-neutral-950 border border-neutral-800 text-xs font-semibold text-neutral-200">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-900/70 border border-neutral-800 space-y-4 hover:border-sky-500/40 transition-colors">
              <div className="flex items-center gap-2.5 text-sky-400 font-bold text-base sm:text-lg">
                <Layers className="w-5 h-5 text-sky-500" />
                <span>Core Computer Science</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.core.map(s => (
                  <span key={s} className="px-3 py-1 rounded-lg bg-neutral-950 border border-neutral-800 text-xs font-semibold text-neutral-200">
                    {s}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </section>

        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
              <Briefcase className="w-7 h-7 text-amber-400" />
              <span>Featured Software Projects</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400">
              End-to-end applications designed, engineered, and deployed to production.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj, idx) => (
              <div 
                key={idx}
                className="p-6 sm:p-7 rounded-2xl bg-gradient-to-b from-neutral-900/90 to-neutral-950 border border-neutral-800 hover:border-neutral-700 transition-all space-y-4 flex flex-col justify-between group shadow-xl"
              >
                <div className="space-y-3">
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold text-red-500 uppercase tracking-widest">{proj.tagline}</p>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      {proj.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {proj.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.badges.map(b => (
                      <span key={b} className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-400">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-neutral-800/80">
                  {proj.github && (
                    <a 
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                      <ChevronRight className="w-3 h-3 text-neutral-500" />
                    </a>
                  )}

                  {proj.live && (
                    <a 
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400 hover:text-red-300 transition-colors ml-auto cursor-pointer"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="p-6 sm:p-7 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-4">
            <div className="flex items-center gap-2.5 text-sky-400 font-bold text-lg">
              <GraduationCap className="w-6 h-6 text-sky-400" />
              <span>Education</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-base font-bold text-white">Bachelor of Computer Applications (BCA)</h4>
                  <p className="text-xs text-neutral-400">AICTE Approved • NEP-2020 Framework</p>
                </div>
                <span className="text-xs font-mono text-sky-400 bg-sky-950/60 px-2 py-0.5 rounded-md border border-sky-800/40 shrink-0">
                  2024 – 2027
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-300">
                Shivaji University, Kolhapur, Maharashtra
              </p>
              <div className="pt-2 text-xs text-neutral-300 space-y-1">
                <p>• <strong>Cumulative CGPA:</strong> 8.62 / 10.0 (through Semester 4)</p>
                <p>• <strong>Semester 4 SGPA:</strong> 8.86 / 10.0</p>
                <p>• <strong>Status:</strong> Currently in 5th Semester (Graduating June 2027)</p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-4">
            <div className="flex items-center gap-2.5 text-emerald-400 font-bold text-lg">
              <Award className="w-6 h-6 text-emerald-400" />
              <span>Internship Experience</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-base font-bold text-white">Full-Stack Developer Intern</h4>
                  <p className="text-xs text-neutral-400">Unified Mentor Pvt Ltd</p>
                </div>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-800/40 shrink-0">
                  June 2026 – December 2026
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-300">
                Engineered the capstone platform <strong>TravelBharat</strong> end-to-end, earning an outstanding <strong>9/10 (Excellent)</strong> evaluation score.
              </p>
              <div className="pt-2 text-xs text-neutral-300 space-y-1">
                <p>• Architected the Django + PostgreSQL backend with automated test suites.</p>
                <p>• Developed responsive React 19 interface inspired by Incredible India.</p>
                <p>• Managed production deployments on Vercel and Render cloud.</p>
              </div>
            </div>
          </div>

        </section>
        
        <section className="rounded-3xl bg-gradient-to-r from-red-950/40 via-neutral-900 to-amber-950/40 border border-neutral-800 p-8 sm:p-10 text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Let&apos;s Build Something Incredible Together
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400">
              Open to Software Engineering roles, Backend Developer internships, full-stack development, and tech collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a 
              href="mailto:parthpungaonkar@gmail.com"
              className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm flex items-center gap-2 shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Email: parthpungaonkar@gmail.com</span>
            </a>

            <a 
              href="https://www.linkedin.com/in/parth-pungaonkar/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 font-semibold text-sm flex items-center gap-2 transition-transform hover:scale-105 cursor-pointer"
            >
              <LinkedinIcon className="w-4 h-4 text-sky-400" />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
        </section>

      </div>

    </div>
  );
};

export default Developer;
