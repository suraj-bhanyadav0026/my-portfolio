import ProjectsText from "./ProjectsText";
import SingleProject from "./SingleProject";
import ComingSoonProject from "./ComingSoonProject";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const ProjectsMain = () => {
  return (
    <div
      id="projects"
      className="w-full max-w-screen-xl mx-auto px-2 sm:px-4 py-10 sm:py-20"
    >
      <motion.div
        variants={fadeIn("top", 0.05)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.7 }}
      >
        <ProjectsText />
      </motion.div>

      <div className="flex flex-col gap-20 sm:gap-32 w-full max-w-6xl mx-auto mt-16">
        <motion.div
          variants={fadeIn("right", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="MockAI"
            year="Mar 2026"
            align="right"
            image="/images/mockai.png"
            link="https://github.com/suraj-bhanyadav0026/MockAI-"
          />
        </motion.div>

        <motion.div
          variants={fadeIn("left", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="Multi-Branch Admin"
            year="Jan 2026"
            align="left"
            image="/images/multibranch.jpg"
            link="https://github.com/suraj-bhanyadav0026/Multi-Branch-Administration-Platform"
          />
        </motion.div>

        <motion.div
          variants={fadeIn("right", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="AI Task Platform"
            year="Oct 2025"
            align="right"
            image="/images/website-img-2.webp"
            link="https://github.com/suraj-bhanyadav0026/AI-Task-platform"
          />
        </motion.div>

        <motion.div
          variants={fadeIn("left", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="MINUTEMART"
            year="Dec 2024"
            align="left"
            image="/images/website-img-4.jpg"
            link="https://e-commerce-click-cart.vercel.app/"
          />
        </motion.div>

        <motion.div
          variants={fadeIn("right", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="CareerPilot"
            year="Sept 2024"
            align="right"
            image="/images/website-img-2.webp"
            link="https://github.com/suraj-bhanyadav0026/career-pilot"
          />
        </motion.div>

        <motion.div
          variants={fadeIn("left", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="AgnaYI CRM"
            year="Aug 2024"
            align="left"
            image="/images/website-img-1.jpg"
            link="https://github.com/suraj-bhanyadav0026/AgnaYI-CRM"
          />
        </motion.div>

        <motion.div
          variants={fadeIn("right", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="Real-Estate CRM"
            year="Jul 2024"
            align="right"
            image="/images/website-img-4.jpg"
            link="https://github.com/suraj-bhanyadav0026/Real-Estate-CRM"
          />
        </motion.div>

        <motion.div
          variants={fadeIn("left", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="Employee Directory"
            year="Jun 2024"
            align="left"
            image="/images/website-img-3.jpg"
            link="https://github.com/suraj-bhanyadav0026/Employee-Directory-System"
          />
        </motion.div>

        <motion.div
          variants={fadeIn("right", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="Interactive Wall Calendar"
            year="May 2024"
            align="right"
            image="/images/website-img-1.jpg"
            link="https://interactive-wall-calendar-jet.vercel.app/"
          />
        </motion.div>

        <motion.div
          variants={fadeIn("left", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="Netflix Mirror"
            year="Apr 2024"
            align="left"
            image="/images/website-img-2.webp"
            link="https://suraj-bhanyadav0026.github.io/Netfix_Mirror/"
          />
        </motion.div>

        <motion.div
          variants={fadeIn("right", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="Login Page"
            year="Jan 2024"
            align="right"
            image="/images/website-img-3.jpg"
            link="https://github.com/suraj-bhanyadav0026/FSD_Final_EXAM"
          />
        </motion.div>

        <motion.div
          variants={fadeIn("left", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="English Growth Tracker"
            year="Dec 2023"
            align="left"
            image="/images/website-img-1.jpg"
            link="https://english-growth-tracker.vercel.app/"
          />
        </motion.div>

        <motion.div
          variants={fadeIn("right", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="Todo List App"
            year="Nov 2023"
            align="right"
            image="/images/website-img-4.jpg"
            link="https://suraj-bhanyadav0026.github.io/TodoListApp/"
          />
        </motion.div>

        <motion.div
          variants={fadeIn("left", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          <SingleProject
            name="Restaurant Landing Page"
            year="Oct 2023"
            align="left"
            image="/images/website-img-2.webp"
            link="https://suraj-bhanyadav0026.github.io/React-restaurant-landing-page-main/"
          />
        </motion.div>
      </div>

      <motion.div
        variants={fadeIn("up", 0.15)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.5 }}
        className="mt-20"
      >
        <ComingSoonProject />
      </motion.div>
    </div>
  );
};

export default ProjectsMain;