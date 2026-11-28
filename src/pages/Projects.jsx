import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Code2 } from 'lucide-react';

// Real projects pulled from github.com/lethavadlaLeelaKrishna
// Descriptions are derived from each repository name/language — edit freely.
const GITHUB = 'https://github.com/lethavadlaLeelaKrishna';

const projects = [
  { name: 'Kusblaks', tech: 'React + JavaScript', emoji: '🎓', category: 'Web App', desc: 'The website for the Kusblaks online software training institute.', repo: `${GITHUB}/Kusblaks` },
  { name: 'Aegon Order Management', tech: 'HTML + JavaScript', emoji: '📦', category: 'Web App', desc: 'Order management web application with a live deployment.', repo: `${GITHUB}/aegon_Order`, demo: 'https://aegon-order-management.vercel.app' },
  { name: 'Price Negotiator', tech: 'Python', emoji: '🏷️', category: 'Python', desc: 'A price negotiation tool built in Python, deployed live.', repo: `${GITHUB}/price-negotiator`, demo: 'https://price-negotiator.vercel.app' },
  { name: 'Portfolio', tech: 'React + JavaScript', emoji: '💼', category: 'Frontend', desc: 'Personal developer portfolio with a live deployment.', repo: `${GITHUB}/portifoliolk`, demo: 'https://portifolio-rho-silk-11.vercel.app' },
  { name: 'Vinayaka Ledger', tech: 'HTML', emoji: '📒', category: 'Web App', desc: 'A ledger / accounts style web application.', repo: `${GITHUB}/VinayakaLedger` },
  { name: 'Emotion Detection', tech: 'JavaScript', emoji: '😊', category: 'Web App', desc: 'A JavaScript web app for detecting emotions.', repo: `${GITHUB}/emotion-detection` },
  { name: 'CV Generator', tech: 'Python', emoji: '📄', category: 'Python', desc: 'Generates CVs / resumes using Python.', repo: `${GITHUB}/CV-Generetor` },
  { name: 'Todo App', tech: 'Python', emoji: '✅', category: 'Python', desc: 'A task / todo application built in Python.', repo: `${GITHUB}/Todo` },
  { name: 'OTP Verification', tech: 'Python', emoji: '🔐', category: 'Python', desc: 'OTP generation and verification utility in Python.', repo: `${GITHUB}/OTP` },
  { name: 'CRUD Application', tech: 'Python', emoji: '🗃️', category: 'Python', desc: 'Create, Read, Update and Delete app in Python.', repo: `${GITHUB}/Crud` },
  { name: 'Employee Management', tech: 'Python', emoji: '👨‍💼', category: 'Python', desc: 'An employee management application in Python.', repo: `${GITHUB}/Employee` },
  { name: 'E-Commerce Store', tech: 'HTML + CSS', emoji: '🛒', category: 'Frontend', desc: 'An e-commerce storefront built with HTML and CSS.', repo: `${GITHUB}/Ecom` },
  { name: 'Travelyari', tech: 'JavaScript', emoji: '✈️', category: 'Web App', desc: 'A travel / tourism themed web application.', repo: `${GITHUB}/travelyari` },
  { name: 'Villa Agent', tech: 'JavaScript', emoji: '🏡', category: 'Web App', desc: 'A villa / property listing web application.', repo: `${GITHUB}/villaAgent` },
  { name: 'Villa Project', tech: 'Web', emoji: '🏘️', category: 'Web App', desc: 'A villa / property web project.', repo: `${GITHUB}/villaProject` },
  { name: 'Constructor', tech: 'HTML', emoji: '🏗️', category: 'Frontend', desc: 'A web project built with HTML.', repo: `${GITHUB}/Constructor` },
  { name: 'Brightmore', tech: 'HTML', emoji: '💡', category: 'Frontend', desc: 'A web project built with HTML.', repo: `${GITHUB}/brightmore` },
  { name: 'Scripters', tech: 'JavaScript', emoji: '💻', category: 'Frontend', desc: 'A web project built with JavaScript.', repo: `${GITHUB}/scripters` },
  { name: 'Portfolio (1)', tech: 'HTML', emoji: '👤', category: 'Frontend', desc: 'A personal portfolio website.', repo: `${GITHUB}/Portifolio` },
  { name: 'Portfolio (2)', tech: 'CSS', emoji: '🎨', category: 'Frontend', desc: 'A portfolio website styled with CSS.', repo: `${GITHUB}/Portifolio1` },
  { name: 'Entilers', tech: 'Web', emoji: '🧩', category: 'Web', desc: 'A web project — view the source on GitHub.', repo: `${GITHUB}/entilers` },
  { name: 'Entilers Enterprise', tech: 'Web', emoji: '🏢', category: 'Web', desc: 'A web project — view the source on GitHub.', repo: `${GITHUB}/entilersent` },
];

const Projects = () => {
  return (
    <div className="bg-site min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-xs font-semibold text-white tracking-widest uppercase">Projects</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-4">Real Projects. Real Skills.</h1>
            <p className="text-white/75 text-lg">
              A collection of projects from my GitHub — built the same practical, hands-on way we teach at Kusblaks.
              Every project links straight to its source code, and to a live demo where one is deployed.
            </p>
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all"
            >
              <Code2 className="w-5 h-5" /> View GitHub Profile
            </a>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              transition={{ delay: (idx % 3) * 0.08 }}
              className="rounded-3xl overflow-hidden border border-white/40 bg-site hover:shadow-2xl hover:border-white transition-all group bubble-hover"
            >
              <div className="aspect-video bg-gradient-to-br from-[#b8860b] to-[#8a6d0b] flex items-center justify-center text-7xl relative overflow-hidden">
                <span className="group-hover:scale-110 transition-transform">{proj.emoji}</span>
                <div className="absolute inset-0 bg-[#111111]/0 group-hover:bg-white/15 transition-all" />
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="p-7">
                <span className="inline-block text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/10 text-white uppercase tracking-wider mb-3">{proj.category}</span>
                <h3 className="text-xl font-bold text-white mb-2">{proj.name}</h3>
                <p className="text-sm text-white/75 mb-4 leading-relaxed">{proj.desc}</p>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-white">{proj.tech}</span>
                  <div className="flex items-center gap-4">
                    {proj.demo && (
                      <a
                        href={proj.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm font-semibold text-white hover:gap-2.5 transition-all"
                      >
                        Live <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <a
                      href={proj.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-semibold text-white hover:gap-2.5 transition-all"
                    >
                      Code <Code2 className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-site py-16 border-t border-white/40">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Build Projects Like These</h2>
          <p className="text-white/75 text-lg mb-8">Join our courses and start building real-world projects today.</p>
          <Link to="/courses" className="btn-gold bubble-hover px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all inline-flex items-center gap-2">
            <ArrowRight className="w-5 h-5" /> Explore Courses
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Projects;
