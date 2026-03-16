import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";
import { portfolioConfig } from "../config/portfolioConfig";
import heroImage from "./../assets/heroImg.png";
import aboutImage from "./../assets/aboutMe.png";
import skillsImage from "./../assets/skills.png";
import TypingTech from "./TypingTech";

export function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const navigate = useNavigate();
  const {
    header,
    navigation,
    hero,
    sections,
    about,
    projects,
    footer,
    skillsTech,
    contact,
  } = portfolioConfig;

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "skills", "contact"];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (!element) continue;

        const rect = element.getBoundingClientRect();

        if (rect.top <= 150 && rect.bottom >= 150) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-orange-100">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-pink-300/40 to-pink-400/40 rounded-full -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute top-20 right-1/4 w-48 h-48 bg-gradient-to-br from-yellow-200/30 to-yellow-300/30 rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-200/40 to-purple-300/40 rounded-full translate-y-1/3 -translate-x-1/4"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-orange-200/30 to-orange-300/30 rounded-full translate-y-1/4 translate-x-1/4"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-pink-300/80 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl border-2 border-gray-700">
                🐱
              </div>
              <div>
                <div className="font-bold text-gray-800 text-sm">
                  {header.title}
                </div>
              </div>
            </div>
            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-2 relative p-2 rounded-full">
              {navigation.map((item) => {
                const sectionId = item.href.replace("#", "");

                return (
                  <button
                    key={item.href}
                    onClick={() => {
                      setActiveSection(sectionId);
                      document
                        .getElementById(sectionId)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="relative px-5 py-2 rounded-full font-medium text-gray-800"
                  >
                    {activeSection === sectionId && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-orange-300 rounded-full border-2 border-gray-700"
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 35,
                        }}
                      />
                    )}

                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>
            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 flex flex-col gap-2 pb-4">
              {navigation.map((item) => {
                const sectionId = item.href.replace("#", "");

                return (
                  <button
                    key={item.href}
                    onClick={() => {
                      document
                        .getElementById(sectionId)
                        ?.scrollIntoView({ behavior: "smooth" });

                      setActiveSection(sectionId);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-4 py-2 text-left rounded transition-colors ${
                      activeSection === sectionId
                        ? "bg-orange-300 font-medium"
                        : "text-gray-800 hover:bg-pink-300/50"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative z-10 py-12 px-6 bg-gradient-to-b from-pink-100 to-transparent"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          {/* Left Side - Character Illustration */}
          <div className="relative order-2 md:order-1">
            <div className="relative max-w-md mx-auto">
              {/* Tech Stack Icons */}
              <div className="absolute top-0 left-8 w-14 h-14 bg-white rounded-lg shadow-lg p-2 rotate-12 border-2 border-gray-700 z-10 flex flex-col items-center justify-center">
                <div className="text-xs font-bold text-gray-600">CSS</div>
                <div className="text-2xl font-bold text-blue-500">3</div>
              </div>
              <div className="absolute top-8 left-0 w-14 h-14 bg-orange-100 rounded-lg shadow-lg p-2 -rotate-6 border-2 border-gray-700 z-10 flex flex-col items-center justify-center">
                <div className="text-xs font-bold text-gray-600">HTML</div>
                <div className="text-xl font-bold text-orange-600">5</div>
              </div>
              <div className="absolute top-20 left-20 w-12 h-12 bg-purple-100 rounded-lg shadow-lg p-2 rotate-6 border-2 border-gray-700 z-10 flex items-center justify-center">
                <div className="text-lg font-bold text-purple-700">
                  &lt;/&gt;
                </div>
              </div>
              <div className="absolute top-2 right-4 w-14 h-14 bg-cyan-100 rounded-lg shadow-lg p-2 -rotate-12 border-2 border-gray-700 z-10 flex flex-col items-center justify-center">
                <div className="text-2xl">⚛️</div>
                <div className="text-xs font-bold text-cyan-700">React</div>
              </div>

              {/* Character Image */}
              <div className="w-full max-w-sm mx-auto">
                <img
                  src={heroImage}
                  alt="Shill waving"
                  className="w-full h-auto object-cover object-top drop-shadow-lg"
                  style={{ maxHeight: "85%", clipPath: "inset(0 0 15% 0)" }}
                />
              </div>

              {/* Decorative Icons */}
              <div className="absolute top-4 right-8 text-3xl">⚙️</div>
              <div className="absolute top-24 right-4 text-2xl">🎨</div>
              <div className="absolute bottom-20 left-0 text-xl">✨</div>
              <div className="absolute bottom-10 right-12 text-xl">⭐</div>
            </div>
          </div>

          {/* Right Side - Text Content */}
          <div className="space-y-6 order-1 md:order-2">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
              {hero.lines.map((line, index) => (
                <span key={index}>
                  {line}
                  {index < hero.lines.length - 1 && <br />}
                </span>
              ))}
            </h1>
            <p className="text-lg text-gray-700">
              {hero.subText} <TypingTech />
            </p>
            <div className="flex items-center gap-4">
              <button
                className="px-8 py-3 bg-orange-300 hover:bg-orange-400 rounded-full font-bold text-gray-800 shadow-lg transition-colors border-2 border-gray-700"
                onClick={() =>
                  document
                    .getElementById(hero.scrollTarget)
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                {hero.callToAction}
              </button>
              <a
                href="/ShilpaH_SE-2.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-teal-300 hover:bg-teal-400 rounded-full font-bold text-gray-800 shadow-lg transition-colors border-2 border-gray-700 inline-block text-center"
              >
                {hero.callToAction2}
              </a>
              <div className="flex gap-2">
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">💖</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="relative z-10 py-16 px-6 bg-purple-200/60">
        <div className="max-w-6xl mx-auto">
          <div className="bg-purple-300/70 rounded-3xl p-8 md:p-12 shadow-xl border-4 border-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-pink-200/50 rounded-full -translate-y-1/2 translate-x-1/4"></div>
            <div className="absolute top-8 right-8 text-2xl z-10">❤️</div>
            <div className="absolute top-12 right-20 text-xl z-10">✨</div>

            <div className="grid md:grid-cols-3 gap-8 items-start">
              {/* Profile Picture */}
              <div className="flex justify-center md:justify-start">
                <img
                  src={aboutImage}
                  alt="Shill"
                  className="w-48 h-48 object-cover rounded-full border-4 border-purple-400 shadow-lg"
                />
              </div>

              {/* About Text and Journey */}
              <div className="md:col-span-2 space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                  {sections.about}
                </h2>
                <p className="text-gray-800 leading-relaxed">
                  {about.description}
                </p>

                {/* Horizontal Journey Stepper */}
                <div className="pt-4">
                  <div className="flex items-center justify-between max-w-xl">
                    {about.journey.map((step, index) => (
                      <>
                        <div
                          key={step.title}
                          className="flex flex-col items-center flex-1 relative"
                        >
                          <div className="w-16 h-16 rounded-lg flex items-center justify-center mb-2">
                            <span className="text-3xl">{step.icon}</span>
                          </div>
                          <div className="text-xs font-bold text-gray-800 text-center mt-1">
                            {step.title}
                          </div>
                          <div className="text-xs text-gray-600 text-center">
                            {step.subtitle}
                          </div>
                        </div>

                        {index < about.journey.length - 1 && (
                          <div className="text-2xl text-purple-400 px-2">→</div>
                        )}
                      </>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-4 right-4 flex gap-2">
              <div className="text-2xl">💜</div>
              <div className="text-xl">✨</div>
              <div className="text-lg">🌟</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="relative z-10 py-16 px-6 bg-pink-100/40"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10 text-center">
            {sections.projects}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-pink-50 rounded-3xl p-6 shadow-lg border-4 border-white transform hover:scale-105 transition-transform"
              >
                <div className="bg-white rounded-2xl p-8 mb-4 h-32 flex items-center justify-center border-2 border-gray-200">
                  <div className="text-5xl">{project.emoji}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-1">
                  {project.title}
                </h3>
                <p className="text-xs text-gray-600 mb-2">{project.tags}</p>
                <p className="text-xs text-gray-600 mb-4">
                  {project.description}
                </p>
                <button
                  type="button"
                  className="w-full bg-orange-300 hover:bg-orange-400 rounded-full py-2 font-bold text-gray-800 text-sm transition-colors border-2 border-gray-700"
                  onClick={
                    project.route ? () => navigate(project.route) : undefined
                  }
                >
                  {project.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Toolbox Section */}
      <section
        id="skills"
        className="relative z-10 py-16 px-6 bg-orange-100/60"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10 text-center">
            {sections.skills}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center md:ml-auto md:w-full md:justify-end">
            {/* Left Side - Tech Skills */}
            <div className="md:col-span-1 flex flex-col items-center gap-6">
              {/* Tech Skills - Single Line */}
              <div className="grid grid-cols-3 md:grid-cols-5 gap-12 md:gap-16 items-end justify-center">
                {skillsTech.map((skill) => (
                  <div
                    key={skill.name}
                    className="relative group flex justify-center"
                  >
                    <div
                      className={`${skill.size} ${skill.color} rounded-full flex items-center justify-center ${skill.textColor} font-bold ${skill.textSize} shadow-lg transform group-hover:scale-110 transition-transform border-2 border-gray-700 flex-shrink-0 flex-grow-0 overflow-hidden`}
                    >
                      {skill.name}
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative circles - Second Line */}
              <div className="flex justify-center gap-4 items-center">
                <div className="w-16 h-16 bg-pink-300 rounded-full shadow-lg transform hover:scale-110 transition-transform border-2 border-white"></div>
                <div className="w-12 h-12 bg-purple-200 rounded-full shadow-lg transform hover:scale-110 transition-transform border-2 border-white"></div>
                <div className="w-8 h-8 bg-orange-200 rounded-full shadow-lg transform hover:scale-110 transition-transform border-2 border-white"></div>
              </div>
            </div>

            {/* Right Side - Skills Image */}
            <div className="md:col-span-2 flex justify-center md:justify-end">
              <a
                href="/ShilpaH_SE-2.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer"
              >
                <div className="relative group w-48 h-48 md:w-64 md:h-64">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform overflow-hidden border-4 border-purple-300">
                    <img
                      src={skillsImage}
                      alt="Skills"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-orange-300 rounded-full border-2 border-white"></div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative z-10 py-16 px-6 bg-orange-200/50"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10 text-center">
            {sections.contact}
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Left Side - Form */}
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full px-5 py-3 rounded-full border-2 border-gray-700 focus:border-purple-400 focus:outline-none bg-white shadow-md"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-5 py-3 rounded-full border-2 border-gray-700 focus:border-purple-400 focus:outline-none bg-white shadow-md"
              />
              <textarea
                placeholder="Message"
                rows={4}
                className="w-full px-5 py-3 rounded-2xl border-2 border-gray-700 focus:border-purple-400 focus:outline-none resize-none bg-white shadow-md"
              ></textarea>
              <button className="w-full bg-teal-300 hover:bg-teal-400 text-gray-800 font-bold py-3 rounded-full transition-colors shadow-lg border-2 border-gray-700">
                Doesn't actually submit - just a demo! 😝
              </button>
            </div>

            {/* Right Side - Illustration */}
            <div className="relative">
              <div className="bg-purple-200/80 rounded-3xl p-8 shadow-xl border-4 border-white">
                <div className="flex justify-center mb-4">
                  <div className="relative">
                    <div className="text-8xl">📬</div>
                    <div className="absolute -top-2 -right-2 text-2xl">✉️</div>
                  </div>
                </div>
                <div className="bg-white/60 rounded-2xl p-6 text-center border-2 border-purple-300">
                  <div className="text-xl font-bold text-gray-800 mb-2">
                    Let's connect!
                  </div>
                  <p className="text-sm text-gray-600">
                    I'd love to hear from you.
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 text-4xl">🌱</div>
              <div className="absolute -top-4 -left-4 text-3xl">🌿</div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4 mt-12">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-purple-300 rounded-full flex items-center justify-center hover:bg-purple-400 transition-colors shadow-md border-2 border-gray-700"
            >
              <Github className="w-5 h-5 text-white" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-purple-300 rounded-full flex items-center justify-center hover:bg-purple-400 transition-colors shadow-md border-2 border-gray-700"
            >
              <Linkedin className="w-5 h-5 text-white" />
            </a>
            <a
              href={`mailto:${contact.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-purple-300 rounded-full flex items-center justify-center hover:bg-purple-400 transition-colors shadow-md border-2 border-gray-700"
            >
              <Mail className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-gray-800 text-white py-8 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm">{footer.author}</p>
          <p className="text-xs mt-2 text-gray-400">{footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}
