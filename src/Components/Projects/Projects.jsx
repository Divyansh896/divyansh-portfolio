import { motion, useAnimation } from "framer-motion";
import ProjectNiaCrm from "./ProjectNiaCrm";
import ProjectNCR from "./ProjectNCR";
import ProjectGymManagement from "./ProjectGymManagement";
import ProjectCreativeTales from "./ProjectCreativeTales";
import { useEffect } from "react";

// You can import more personal projects here later

function Projects() {
  const controls = useAnimation();

    useEffect(() => {
        controls.start("visible"); // Trigger animation immediately on mount
    }, [controls]);

  return (
    <main id="projects" className="projects-editorial">
      <div className="container">
        {/* Page introduction establishes the visual and editorial hierarchy. */}
        <motion.div
          className="projects-intro"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          exit={{opacity:0, y:-30}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="projects-kicker">Selected work · 2024—2026</span>
          <h2>Systems shaped<br />by <em>purpose.</em></h2>
          <p>
            A collection of projects I’ve contributed to — both as a team lead and as an independent developer.
            Each project reflects my focus on clean architecture, modern design, and scalable development.
          </p>
        </motion.div>

        {/* Team-led projects use the same card system as independent work. */}
        <section className="mb-5" aria-label="Team Projects">
          <motion.h3
            className="projects-section-title"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <span>01</span> Team projects
          </motion.h3>

          <ProjectNiaCrm />
          <ProjectNCR />
          <ProjectCreativeTales />
        </section>

        <hr />

        {/* Independent projects remain grouped without introducing a second layout. */}
        <section aria-label="Personal Projects">
          <motion.h3
            className="projects-section-title"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <span>02</span> Independent work
          </motion.h3>

          <ProjectGymManagement />
          {/* Add more solo project components below */}
        </section>
      </div>
    </main>
  );
}

export default Projects;
