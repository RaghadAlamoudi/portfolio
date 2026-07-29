import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard.jsx';
import { PROJECTS } from '../../data/projects.js';
import { fadeUp, stagger, viewportConfig } from '../../motion/variants.js';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.p className="sectionLabel" variants={fadeUp}>
            Projects
          </motion.p>
          <motion.h2 className="sectionTitle" variants={fadeUp}>
            Selected work
          </motion.h2>
          <motion.p className="sectionIntro" variants={fadeUp}>
            Click any card to read the full write-up and open the repo.
          </motion.p>
        </motion.div>

        {/* Cards carry their own whileInView so each one animates as it
            arrives, rather than the whole grid firing at once. */}
        <div className={styles.grid}>
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
