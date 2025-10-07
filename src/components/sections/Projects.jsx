import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
  return (
    <>
      <style>
        {`
          .glowing-border-card {
            position: relative;
            z-index: 10; /* Ensure content is above pseudo-element */
            border: 1px solid rgba(255, 255, 255, 0.05); /* Very subtle base border */
          }

          /* New: Subtle pulsating border effect */
          .glowing-border-card::before {
            content: "";
            position: absolute;
            inset: -1px; /* Slightly larger than the card */
            border-radius: 0.8rem; /* Match the rounded-xl */
            background: radial-gradient(400px at var(--mouse-x) var(--mouse-y), rgba(59, 130, 246, 0.4), transparent 50%);
            opacity: 0;
            transition: opacity 0.5s;
            pointer-events: none; /* Allows clicks to pass through */
            z-index: -1;
          }

          .glowing-border-card:hover::before {
            opacity: 1; /* Show the glow on hover */
          }

          /* New: Pulsating shadow for the main project card */
          @keyframes border-pulse {
              0% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.3); }
              50% { box-shadow: 0 0 15px rgba(52, 211, 242, 0.6), 0 0 25px rgba(59, 130, 246, 0.4); }
              100% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.3); }
          }
          .project-card-pulse:nth-child(odd) {
            animation: border-pulse 4s ease-in-out infinite alternate;
          }
          .project-card-pulse:nth-child(even) {
            animation: border-pulse 4s ease-out infinite alternate-reverse;
          }
        `}
      </style>

      <section
        id="projects"
        className="min-h-screen flex items-center justify-center py-20 bg-gray-950 relative overflow-hidden" // Deeper background and overflow hidden
      >
        {/* Subtle background mesh/grid effect */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;charset=utf8,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200L30%2030L60%200z%22%20fill%3D%22none%22%20stroke%3D%22rgba(59,130,246,0.08)%22%20stroke-width%3D%221%22%2F%3E%3Cpath%20d%3D%22M60%2060L30%2030L0%2060z%22%20fill%3D%22none%22%20stroke%3D%22rgba(59,130,246,0.08)%22%20stroke-width%3D%221%22%2F%3E%3C%2Fsvg%3E')] opacity-30"></div>

        <RevealOnScroll>
          <div className="max-w-6xl mx-auto px-6 relative z-20"> {/* Increased max-width and Z-index */}
            
            {/* Heading: More prominent and glowing */}
            <h2 className="text-5xl font-extrabold mb-12 tracking-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent text-center block">
                Engineering Showcase
              </span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"> {/* Changed to 3 columns */}
              
              {/* Project Card Component - Repeated */}
              {[
                { title: "CVMap-AI", desc: "An AI-powered platform for interview question prediction (CVPredict), automated resume creation (CVGen), and intelligent resume evaluation (CVScore)—empowering students with data-driven insights.", techs: ["Python", "NLP", "AWS", "Machine Learning", "Node.js", "Flask"], link: "https://github.com/AppalaNikitha/Updated-CVMap-AI" },
                { title: "Hand Gesture Recognition", desc: "A real-time system using a hybrid CNN-LSTM model with MediaPipe for landmark detection, enabling accurate classification for sign language and human-computer interaction.", techs: ["Python", "TensorFlow", "Flask", "CNN", "LSTM"], link: "https://github.com/AppalaNikitha/Hand-Gesture-Recognition" },
                { title: "AI-driven Music Generator", desc: "An AI music generation project utilizing LSTM-based deep learning models to compose original music from MIDI data, blending technology and creativity in automated composition.", techs: ["Python", "TensorFlow", "LSTM", "MIDI"], link: "https://github.com/AppalaNikitha/Music-Generator" },
                { title: "Food Delivery Web App (Prototype)", desc: "A responsive web app prototype featuring product browsing, cart management, and a checkout system with delivery options, offering a seamless user experience across devices.", techs: ["HTML5", "CSS3", "Bootstrap", "JavaScript"], link: "https://github.com/AppalaNikitha/Food-Delivery" },
                { title: "Quiz Management System", desc: "A robust Java/MySQL system supporting teacher and student roles for quiz creation, progress tracking, and automated certificate generation with detailed scores.", techs: ["Java", "JDBC", "MySQL", "Role-Based Auth"], link: "https://github.com/AppalaNikitha/Quiz-Application/tree/master" },
                { title: "Portfolio (React)", desc: "This responsive, component-based personal portfolio, built with React and Tailwind CSS, efficiently showcases my full-stack skills and project experience with modern design.", techs: ["React", "TailwindCSS", "JavaScript"], link: "https://github.com/AppalaNikitha/Portfolio-React" }
              ].map((project, index) => (
                <div 
                  key={index}
                  className={`
                    p-6 rounded-2xl bg-gray-800/60 backdrop-blur-sm shadow-xl transition-all duration-300
                    hover:-translate-y-2 hover:border-cyan-400/50
                    glowing-border-card project-card-pulse
                  `}
                >
                  <h3 className="text-2xl font-bold mb-3 text-cyan-400"> {project.title}</h3>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed min-h-24">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4 mt-2 border-t border-white/5 pt-4">
                    {project.techs.map((tech, key) => (
                      <span
                        key={key}
                        className="
                          bg-indigo-500/10 text-indigo-300 py-1 px-3 
                          rounded-md text-xs font-medium
                          hover:bg-indigo-500/30 transition-colors
                        "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-start items-center pt-2">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        text-blue-400 font-semibold group flex items-center space-x-1
                        hover:text-cyan-300 transition-colors text-sm
                      "
                    >
                      <span>View Code</span> 
                      <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
              
            </div>
            
            {/* Call to Action for more work */}
            <div className="mt-16 text-center">
                <a
                  href="https://github.com/AppalaNikitha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    border-2 border-white/20 text-white text-lg py-3 px-8 rounded-full font-medium
                    transition-all duration-300 hover:text-cyan-400 hover:border-cyan-400
                    hover:bg-cyan-400/10 shadow-lg
                  "
                >
                  See All Repositories on GitHub →
                </a>
            </div>

          </div>
        </RevealOnScroll>
      </section>
    </>
  );
};