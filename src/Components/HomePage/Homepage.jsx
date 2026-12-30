import "./Homepage.css";
import { FaGithub, FaInstagram, FaLinkedin, FaCode, FaUser, FaTools, FaDatabase, FaHourglass, FaLink, FaCogs, FaMobileAlt, FaGitAlt, FaReact, FaGlobe } from "react-icons/fa";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { Link  } from "react-router-dom";


// Main Hero Section Variants
const homeVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 1, ease: "easeOut", staggerChildren: 0.2 },
    },
};

const homeChildVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// Image variant (grows from 0)
const imgVariant = {
    hidden: { opacity: 0, scale: 0 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
};


// 💡 Skills Animations
const SkillVarients = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: "easeOut",
            staggerChildren: 0.2,
        },
    },
};

const SkillItemVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.5, ease: "easeOut" },
    },
};

// 📊 Stats Animations

// Parent container variant
const statsContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            ease: "easeOut",
        },
    },
};

// Each card variant
const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};




const paragraphVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};


function Homepage() {

    const controls = useAnimation();

    useEffect(() => {
        controls.start("visible"); // Trigger animation immediately on mount
    }, [controls]);


    return (
        <main role="main" className="home-section">
            <section id="home">
                <div className="container hero-shell">
                    <motion.div
                        className="hero-copy"
                        variants={homeVariant}
                        initial="hidden"
                        animate={controls}
                    >
                        <div className="hero-kicker">Full-stack developer · Vancouver</div>
                        <motion.h1 className="hero-title" variants={homeChildVariant}>
                            Building<br />at the edge<br />of <em>ideas.</em>
                        </motion.h1>
                        <motion.p className="hero-role" variants={homeChildVariant}>
                            I’m Divyansh — a full-stack developer crafting considered digital experiences
                            with React, ASP.NET Core, and SQL Server.
                        </motion.p>
                        <motion.div className="hero-actions" variants={homeChildVariant}>
                            <Link to="/projects" className="btn btn-primary">Selected work</Link>
                            <a href="./DivyanshCV.pdf" className="btn btn-outline-light" download>Download CV</a>
                        </motion.div>
                        <motion.div className="social-media-btns d-flex" variants={homeChildVariant}>
                            <a href="https://github.com/divyansh896" aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
                            <a href="https://instagram.com/divyansh.__x" aria-label="Instagram" target="_blank" rel="noreferrer"><FaInstagram /></a>
                            <a href="https://www.linkedin.com/in/divyansh-divyansh-318a2a33a/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin /></a>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="hero-portrait"
                        variants={imgVariant}
                        initial="hidden"
                        animate={controls}
                    >
                        <img src="/profile.jpg" alt="Divyansh" />
                        <span className="portrait-caption">Developer · Designer · Creator</span>
                    </motion.div>
                </div>
            </section>

            <section id="Skills">
                <div className="container">
                    <div className="section-kicker">Capabilities</div>
                    <h2 className="editorial-heading">Technology, refined into craft.</h2>
                    <motion.div
                        className="skills-wrapper"
                        variants={SkillVarients}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.2 }}
                        id="skills"
                    >
                        {[
                            [FaReact, "React applications"],
                            [FaGlobe, "Web applications"],
                            [FaDatabase, "SQL & databases"],
                            [FaCogs, "ASP.NET Core APIs"],
                            [FaMobileAlt, ".NET MAUI"],
                            [FaGitAlt, "Git & GitHub"],
                        ].map(([Icon, label]) => (
                            <motion.div className="skill-item" variants={SkillItemVariants} key={label}>
                                <Icon />
                                <span>{label}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            <section id="snapshot">
                <div className="container">
                    <div className="section-kicker">Selected metrics</div>
                    <h2 className="editorial-heading">Experience in perspective.</h2>
                    <motion.div
                        className="snapshot-grid"
                        variants={statsContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.1 }}
                    >
                        {[
                            [FaCode, "10+", "Full-stack projects"],
                            [FaUser, "2", "Team-led projects"],
                            [FaTools, "12+", "Technologies"],
                            [FaDatabase, "6", "Databases designed"],
                            [FaLink, "3+", "REST APIs"],
                            [FaGithub, "5+", "GitHub repositories"],
                            [FaHourglass, "1000+", "Hours learning"],
                            [FaTools, "Multiple", "Developer tools"],
                        ].map(([Icon, value, label]) => (
                            <motion.div variants={cardVariants} key={label}>
                                <div className="stat-card">
                                    <Icon />
                                    <h5>{value}</h5>
                                    <p>{label}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            <section id="about">
                <div className="container about-layout">
                    <div className="about-mark" aria-hidden="true">D</div>
                    <motion.div
                        className="about-copy"
                        variants={paragraphVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.2 }}
                    >
                        <div className="section-kicker">About</div>
                        <h2 className="editorial-heading">Curiosity is my constant.</h2>
                        <p>I’m <strong>Divyansh</strong>, a full-stack developer with a diploma in Computer Programming from <strong>Niagara College</strong>.</p>
                        <p>I build responsive, scalable applications using <strong>React</strong>, <strong>ASP.NET Core</strong>, and <strong>SQL Server</strong> — balancing clean architecture with purposeful, memorable interfaces.</p>
                        <p>I enjoy complex problems, close collaboration, and turning emerging ideas into practical digital products.</p>
                    </motion.div>
                </div>
            </section>

            <section id="cta">
                <motion.div
                    className="container contact-cta"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.5 }}
                >
                    <div>
                        <div className="section-kicker">Start a conversation</div>
                        <h2>Let’s create something worth remembering.</h2>
                        <p>Web applications, APIs, or full-stack ideas — let’s give them a considered digital form.</p>
                    </div>
                    <Link to="/contact" className="btn btn-primary">Contact me</Link>
                </motion.div>
            </section>
        </main>
    );
}

export default Homepage;
