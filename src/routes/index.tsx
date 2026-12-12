import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import cyberCore from "../assets/cyber-core.asset.json";
import { ArrowDown, ArrowUpRight, Clapperboard, Code2, Globe2, PenTool, Menu, ShieldCheck, X } from "lucide-react";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Zark Saeed Khan Lodhi — Cybersecurity & Creativity" },
    { name: "description", content: "The personal portfolio of Zark Saeed Khan Lodhi, a BS Cyber Security student at Air University, Islamabad. Exploring security, technology, and creativity." },
    { property: "og:title", content: "Zark Saeed Khan Lodhi — Cybersecurity & Creativity" },
    { property: "og:description", content: "Exploring the intersection of cybersecurity, technology, and creativity." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const sections = ["About", "Focus", "Creative", "Projects", "Contact"];
const explorations = [
  { number: "01", title: "Understanding the invisible.", category: "CYBERSECURITY", description: "Exploring digital threats, security fundamentals, and the principles that keep systems safe.", icon: ShieldCheck },
  { number: "02", title: "Thinking like an attacker.", category: "ETHICAL HACKING", description: "Learning to question assumptions and investigate vulnerabilities responsibly, in authorized environments.", icon: Globe2 },
  { number: "03", title: "Turning ideas into experiences.", category: "WEB DEVELOPMENT", description: "Developing programming foundations and bringing creative ideas to life on the web.", icon: Code2 },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  return (
    <div className="portfolio" data-ready={ready}>
      <header className="site-header">
        <a href="#home" className="wordmark" aria-label="Zark Khan — home">ZK<span>.</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {sections.map((section) => <a key={section} href={`#${section.toLowerCase()}`}>{section}</a>)}
        </nav>
        <a href="#contact" className="header-contact">Let’s connect <ArrowUpRight size={15} /></a>
        <button className="mobile-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{sections.map((section) => <a key={section} href={`#${section.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{section}<ArrowUpRight size={20} /></a>)}</nav>}
      </header>

      <main>
        <section className="opening" id="home" aria-labelledby="main-title">
          <div className="opening-art" aria-hidden="true"><img src={cyberCore.url} alt="" width={1792} height={1008} fetchPriority="high" /><div className="art-shade" /><div className="scan-sweep" /></div>
          <div className="opening-coordinate mono">PORTFOLIO / 01 — INTRODUCTION</div>
          <div className="opening-content">
            <div className="eyebrow"><span className="status-dot" /> CURIOUS MIND. SECURITY-DRIVEN.</div>
            <h1 id="main-title">ZARK SAEED<br /><span>KHAN LODHI</span><span className="title-period">.</span></h1>
            <div className="professional-title mono"><span /> BS CYBER SECURITY STUDENT</div>
            <div className="terminal-line mono"><span className="prompt">zark@portfolio:~$</span> whoami<span className="cursor" aria-hidden="true" /></div>
            <p className="opening-description">Exploring the intersection of cybersecurity,<br className="desktop-break" /> technology, and creativity.</p>
            <a className="primary-link" href="#projects">Explore my projects <ArrowUpRight size={19} /></a>
          </div>
          <div className="art-caption mono"><span className="crosshair">+</span> CONNECTED BY CURIOSITY.<br /><span className="caption-sub">BUILT WITH PURPOSE.</span></div>
          <div className="opening-bottom"><a href="#about" className="scroll-link"><span className="scroll-icon"><ArrowDown size={15} /></span><span className="mono">SCROLL TO DISCOVER</span></a><span className="location mono">ISLAMABAD, PAKISTAN <span>33.6844° N / 73.0479° E</span></span></div>
        </section>

        <div className="discipline-strip mono"><span>CYBERSECURITY</span><span className="strip-plus">+</span><span>ETHICAL HACKING</span><span className="strip-plus">+</span><span>WEB DEVELOPMENT</span><span className="strip-plus">+</span><span>GRAPHIC DESIGN</span><span className="strip-plus">+</span><span>VIDEO EDITING</span><span className="strip-plus">+</span><span>ALWAYS LEARNING</span><span className="strip-plus">+</span></div>

        <section className="about-section section-shell" id="about" aria-labelledby="about-title">
          <div className="section-label mono"><span>01 / ABOUT ME</span><span>A MIND IN PROGRESS</span></div>
          <div className="about-grid"><div><h2 id="about-title">A curious mind.<br />A <em>secure</em> future.</h2><div className="education-note"><span className="small-cross">+</span><div><strong>Air University</strong><span>Islamabad, Pakistan</span><span className="mono">BS CYBER SECURITY · FIRST SEMESTER</span></div></div></div>
            <div className="about-copy"><p className="large-copy">I’m Zark, an aspiring cybersecurity professional with a creative approach to technology.</p><p>I am a first-semester BS Cyber Security student at Air University, Islamabad, with a growing interest in cybersecurity, ethical hacking, and web development.</p><p>I enjoy exploring digital security concepts, learning programming technologies, and developing creative technical projects. I am continuously working to strengthen my skills and expand my understanding of the cybersecurity field.</p><a className="text-link" href="#focus">Discover what drives me <ArrowUpRight size={17} /></a></div>
          </div>
          <div className="about-footnote mono"><span>NOT JUST LEARNING TECHNOLOGY.</span><span>LEARNING TO SEE IT DIFFERENTLY. <ArrowUpRight size={16} /></span></div>
        </section>

        <section className="focus-section section-shell" id="focus" aria-labelledby="focus-title"><div className="section-label mono"><span>02 / AREAS OF FOCUS</span><span>THE NEXT CHAPTER</span></div><div className="section-heading"><h2 id="focus-title">Driven by <em>curiosity.</em></h2><p>Three intersections. One evolving journey.</p></div><div className="focus-grid">{explorations.map(({ number, title, category, description, icon: Icon }) => <article className="focus-item" key={number}><div className="focus-top"><span className="mono">{number}</span><Icon size={25} strokeWidth={1.2} /></div><div className="eyebrow mono">{category}</div><h3>{title}</h3><p>{description}</p><span className="learning-label mono"><span className="status-dot" /> EXPLORING & LEARNING</span></article>)}</div></section>

        <section className="creative-section section-shell" id="creative" aria-labelledby="creative-title">
          <div className="section-label mono"><span>03 / THE CREATIVE SIDE</span><span>BEYOND THE TERMINAL</span></div>
          <div className="section-heading"><h2 id="creative-title">Designed to be <em>seen.</em></h2><p>Security protects ideas. Design and motion give them a voice.</p></div>
          <div className="creative-grid">
            <article className="creative-item"><div className="creative-visual design-visual" aria-hidden="true"><div className="artboard"><span className="handle h1" /><span className="handle h2" /><span className="handle h3" /><span className="handle h4" /><div className="shape-a" /><div className="shape-b" /></div><span className="visual-coordinate mono">LAYOUT · TYPE · COLOR</span></div><div className="creative-copy"><div className="focus-top"><span className="mono">A</span><PenTool size={24} strokeWidth={1.2} /></div><span className="project-category mono">GRAPHIC DESIGNING</span><h3>Visual identity with intent.</h3><p>Creating visuals that communicate clearly, using composition, typography, and color to give ideas a distinct identity.</p></div></article>
            <article className="creative-item"><div className="creative-visual video-visual" aria-hidden="true"><div className="timeline"><div className="track"><i style={{ width: "34%" }} /><i style={{ width: "22%" }} /><i style={{ width: "28%" }} /></div><div className="track"><i style={{ width: "18%" }} /><i style={{ width: "40%" }} /><i style={{ width: "20%" }} /></div><div className="track audio"><i style={{ width: "88%" }} /></div><span className="playhead" /></div><span className="visual-coordinate mono">CUT · PACE · STORY</span></div><div className="creative-copy"><div className="focus-top"><span className="mono">B</span><Clapperboard size={24} strokeWidth={1.2} /></div><span className="project-category mono">VIDEO EDITING</span><h3>Stories, frame by frame.</h3><p>Shaping footage into engaging stories through pacing, cuts, and visual rhythm.</p></div></article>
          </div>
        </section>

        <section className="projects-section section-shell" id="projects" aria-labelledby="projects-title">
          <div className="section-label mono"><span>04 / SELECTED PROJECTS</span><span>FROM THEORY TO PRACTICE</span></div>
          <div className="section-heading"><h2 id="projects-title">Ideas into <em>action.</em></h2><p>Explorations in security. Experiences on the web.</p></div>
          <div className="real-projects">
            <article className="featured-project blackout-project">
              <div className="project-visual blackout-visual" aria-hidden="true"><div className="vault-frame"><div className="vault-inner"><span>ACCESS RESTRICTED</span><strong>BLACKOUT</strong><div className="vault-fragments"><i /><i /><i /><i /></div><span>FOUR ROOMS. ONE FINAL VAULT.</span></div></div><span className="visual-coordinate mono">01 / THE CHALLENGE</span></div>
              <div className="project-details"><span className="project-category mono">01 / CYBERSECURITY ESCAPE ROOM</span><h3>Operation BLACKOUT</h3><p>A browser-based cybersecurity challenge that takes players through four simulated environments. Players progress by solving each room’s challenges, collecting essential key fragments, and ultimately gaining access to the final vault.</p><a className="text-link" href="https://umaima122.github.io/operation-blackout/" target="_blank" rel="noopener noreferrer">Enter Operation BLACKOUT <ArrowUpRight size={18} /></a></div>
            </article>
            <article className="featured-project phish-project">
              <div className="project-visual phish-visual" aria-hidden="true"><div className="scan-lines"><div className="scan-message"><span className="mono">MESSAGE ANALYSIS</span><div className="message-line" /><div className="message-line short" /><div className="scan-rule" /><div className="message-line" /><div className="message-line short" /><ShieldCheck size={42} strokeWidth={1} /></div><div className="scan-axis" /></div><span className="visual-coordinate mono">02 / SIGNAL IN THE NOISE</span></div>
              <div className="project-details"><span className="project-category mono">02 / AI-POWERED PHISHING DETECTION</span><h3>PhishGuard AI</h3><p>A hybrid email security solution designed to identify suspicious and potentially malicious messages. It combines machine-learning techniques with rule-based security checks for a more comprehensive approach to phishing detection.</p><a className="text-link" href="https://phishguard-ai-1-mq64.onrender.com/" target="_blank" rel="noopener noreferrer">Explore PhishGuard AI <ArrowUpRight size={18} /></a></div>
            </article>
            <article className="featured-project bluorb-project">
              <div className="project-visual bluorb-visual" aria-hidden="true"><div className="orb-system"><div className="orb-ring ring-one" /><div className="orb-ring ring-two" /><div className="orb-ring ring-three" /><div className="orb-core" /><span className="orb-node node-one" /><span className="orb-node node-two" /><span className="orb-node node-three" /></div><span className="visual-coordinate mono">03 / IDENTITY. VISIBILITY. SECURITY.</span></div>
              <div className="project-details"><span className="project-category mono">03 / IDENTITY & ENDPOINT SECURITY · ITDR / EDR</span><h3>BluOrb</h3><p>A cybersecurity dashboard focused on Identity Threat Detection & Response (ITDR) and Endpoint Detection & Response (EDR), presented through an identity- and endpoint-security-oriented interface.</p><a className="text-link" href="https://bluorb-itdr.netlify.app/dashboard" target="_blank" rel="noopener noreferrer">Open BluOrb dashboard <ArrowUpRight size={18} /></a></div>
            </article>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact" aria-labelledby="contact-title"><div className="section-label mono"><span>05 / LET’S CONNECT</span><span>GOOD IDEAS START WITH A CONVERSATION</span></div><div className="contact-grid"><h2 id="contact-title">Let’s explore<br /><em>what’s next.</em><span className="title-period">↗</span></h2><div><p>Have an idea, a learning opportunity, or an interest in cybersecurity? I’m open to meaningful conversations and growing together.</p><a className="email-link" href="mailto:zarkkhan818@gmail.com">zarkkhan818@gmail.com <ArrowUpRight size={20} /></a><span className="email-note mono">SAY HELLO. LET’S START A CONVERSATION.</span></div></div></section>
      </main>
      <footer className="site-footer"><a href="#home" className="wordmark" aria-label="Zark Khan — back to top">ZK<span>.</span></a><span className="mono">© {new Date().getFullYear()} ZARK SAEED KHAN LODHI</span><a href="#home" className="back-top mono">BACK TO TOP <ArrowUpRight size={16} /></a></footer>
    </div>
  );
}
