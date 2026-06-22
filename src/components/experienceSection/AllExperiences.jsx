import SingleExperience from "./SingleExperience";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const experiences = [
  {
    job: "Full-Stack Developer",
    company: "Personal Projects & Technical Training",
    date: "2026 - Present",
    location: "Greater Noida, India",
    status: "Current",
    technologies: ["React.js", "Express.js", "MongoDB", "Tailwind CSS", "Docker"],
    responsibilities: [
      "Developed and deployed multiple full-stack web applications using the MERN stack.",
      "Built AI-powered solutions including MockAI with interview simulation, speech analysis, and personalized feedback.",
      "Designed secure REST APIs, authentication systems, and role-based access control.",
      "Strong foundation in Data Structures, Algorithms, and problem-solving for efficient software development.",
      "Implemented responsive designs following modern UI/UX principles",
      "Authored a research paper on \"Artificial Intelligence and Machine Learning Applications in E-Commerce Platforms\", accepted for academic publication."
    ],
    link: "https://github.com/suraj-bhanyadav0026"
  },
  {
    job: "Hackathon Participant",
    company: "AIORI-2 Physical Hackathon",
    date: "Nov 2025",
    location: "Chandigarh University, Punjab",
    status: "Completed",
    technologies: ["Go", "Docker", "REST APIs", "DNS Protocol", "Git"],
    responsibilities: [
      "Developed a high-performance DNS load balancer for scalable and resilient network systems.",
      "Implemented traffic routing, load balancing, and basic health monitoring functionalities.",
      "Collaborated with team members in a competitive hackathon environment to design and develop innovative solutions.",
      "Applied backend development and networking concepts to solve real-world infrastructure challenges.",
      "Strengthened problem-solving, teamwork, and rapid prototyping skills under time-constrained conditions."
    ],
    link: "https://github.com/suraj-bhanyadav0026/Hyperfast-DNS-Load-Balancer",
    certificateLink: "https://drive.google.com/file/d/1M6fFy-a2uIF8CY5WJWSJRhUSDNJLxuvJ/view?usp=drive_link"
  },
  {
    job: "NPTEL Certified Learner",
    company: "Education for Sustainable Development",
    date: "Jan 2026 - Apr 2026",
    location: "IIT Kharagpur (NPTEL)",
    status: "Completed",
    technologies: ["Sustainability", "Research", "Critical Thinking", "Problem Solving"],
    responsibilities: [
      "Successfully completed the NPTEL course \"Education for Sustainable Development\".",
      "Achieved Elite certification with an overall score of 85%.",
      "Developed an understanding of sustainable development principles and global challenges.",
      "Applied analytical thinking and research-based approaches to sustainability-focused topics.",
      "Strengthened problem-solving and decision-making skills through coursework and assessments."
    ],
    certificateLink: "https://drive.google.com/file/d/1j1YwCw0PyVKmABHm1iNuBvgI6TxB0Xqs/view?usp=drive_link"
  }
];

const AllExperiences = () => {
  return (
    <div className="mt-16">
      {/* Section header */}
      <motion.div
        variants={fadeIn("down", 0)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.7 }}
        className="text-center mb-12"
      >
        <h3 className="text-2xl font-bold text-white mb-4">Professional Journey</h3>
        <div className="w-20 h-1 bg-gradient-to-r from-green to-cyan mx-auto rounded-full"></div> 
      </motion.div>

      {/* Timeline layout for larger screens, stacked for mobile */}
      <div className="relative">
        {/* Timeline line - hidden on mobile */}
        <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-green via-cyan to-green rounded-full opacity-30" style={{ height: 'calc(100% - 40px)', top: '20px' }}></div>
        
        {/* Experience cards with integrated timeline dots */}
        <div className="space-y-8 lg:space-y-16">
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              variants={fadeIn(index % 2 === 0 ? "left" : "right", index * 0.2)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.3 }}
              className="relative"
            >
              {/* Timeline dot positioned relative to each card */}
              <div className="hidden lg:block absolute left-1/2 top-6 transform -translate-x-1/2 w-5 h-5 bg-green rounded-full border-4 border-gray-900 z-20 shadow-lg shadow-green/30">
                <div className="absolute inset-0 bg-green rounded-full animate-ping opacity-30"></div>
              </div>
              
              {/* Experience card with alternating layout */}
              <div className={`lg:flex lg:items-start ${
                index % 2 === 0 
                  ? 'lg:flex-row lg:justify-start' 
                  : 'lg:flex-row-reverse lg:justify-start'
              }`}>
                {/* Experience content */}
                <div className={`lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                  <SingleExperience experience={experience} index={index} />
                </div>
                
                {/* Spacer for timeline center */}
                <div className="hidden lg:block lg:w-2/12"></div>
                
                {/* Empty space on opposite side */}
                <div className="hidden lg:block lg:w-5/12"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Call to action */}
      <motion.div
        variants={fadeIn("up", 0.5)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.7 }}
        className="text-center mt-16 p-8 bg-gradient-to-r from-gray-900/50 to-black/30 backdrop-blur-sm rounded-2xl border border-green/20"
      >
        <h3 className="text-xl font-bold text-white mb-4">Let&apos;s Work Together</h3>
        <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
          I&apos;m always interested in new opportunities and exciting projects. 
          Feel free to reach out if you&apos;d like to collaborate!
        </p>
        <div className="flex justify-center gap-4">
          <a 
            href="https://github.com/suraj-bhanyadav0026" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green/10 hover:bg-green/20 text-green px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 border border-green/30"
          >
            <FaGithub />
            <span>GitHub</span>
          </a>
          <a 
            href="https://www.linkedin.com/in/suraj-bhan-yadav0026/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-cyan/10 hover:bg-cyan/20 text-cyan px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 border border-cyan/30"
          >
            <FaLinkedin />
            <span>LinkedIn</span>
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default AllExperiences;
