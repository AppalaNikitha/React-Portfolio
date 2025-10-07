import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  const frontendSkills = [
    "React",
    "Javascript",
    "Bootstrap",
    "TailwindCSS",
    "HTML",
  ];

  const backendSkills = ["Node.js", "Python", "AWS", "Firebase", "MongoDB", "MySQL"];

  return (
    <>
      <style>
        {`
          @keyframes glowing-border {
            0% {
              box-shadow: 0 0 5px rgba(59, 130, 246, 0.5);
            }
            50% {
              box-shadow: 0 0 20px rgba(59, 130, 246, 0.8), 0 0 30px rgba(59, 130, 246, 0.5);
            }
            100% {
              box-shadow: 0 0 5px rgba(59, 130, 246, 0.5);
            }
          }
          
          .glowing-card {
            /* Applying Tailwind classes directly in JSX is better, but this demonstrates the custom CSS */
            transition: all 0.3s ease-in-out;
            animation: glowing-border 4s infinite alternate;
          }

          .glowing-card:hover {
            transform: translateY(-4px); /* A slightly more noticeable lift on hover */
            box-shadow: 0 10px 30px rgba(59, 130, 246, 0.7); /* Stronger shadow on hover */
            animation-play-state: paused; /* Pause the continuous glow when hovered */
          }
        `}
      </style>

      <section
        id="about"
        className="min-h-screen flex items-center justify-center py-20 relative overflow-hidden" // Added relative and overflow-hidden for containing effects
      >
        <RevealOnScroll>
          <div className="max-w-4xl mx-auto px-6 relative z-10">
            {" "}
            <h2 className="text-4xl md:text-5xl font-extrabold mb-12 text-center tracking-tight">
              <span className="bg-gradient-to-r from-teal-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                Unveiling My Journey
              </span>
            </h2>
            {/* Main Card with glowing effect */}
            <div className="rounded-2xl p-8 md:p-12 border border-blue-500/30 shadow-2xl bg-gray-900/70 backdrop-blur-sm glowing-card">
              {/* Skills Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Frontend Skills */}
                <div className="rounded-xl p-6 bg-gray-800/50 border border-white/10 shadow-lg hover:border-teal-400 transition-all hover:-translate-y-1">
                  <h3 className="text-2xl font-bold mb-5 text-teal-400 flex items-center">
                    Frontend Mastery
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {frontendSkills.map((tech, key) => (
                      <span
                        key={key}
                        className="bg-teal-400/10 text-teal-300 py-1.5 px-4 rounded-lg text-sm font-medium border border-teal-400/30 
                          hover:bg-teal-400/20 hover:text-white transition-all duration-300 transform hover:scale-105"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Backend Skills */}
                <div className="rounded-xl p-6 bg-gray-800/50 border border-white/10 shadow-lg hover:border-indigo-400 transition-all hover:-translate-y-1">
                  <h3 className="text-2xl font-bold mb-5 text-indigo-400 flex items-center">
                    Backend Engineering
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {backendSkills.map((tech, key) => (
                      <span
                        key={key}
                        className="bg-indigo-400/10 text-indigo-300 py-1.5 px-4 rounded-lg text-sm font-medium border border-indigo-400/30 
                          hover:bg-indigo-400/20 hover:text-white transition-all duration-300 transform hover:scale-105"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Education and Experience */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
              {/* Education */}
              <div className="p-8 rounded-2xl border border-white/10 bg-gray-900/50 shadow-xl hover:border-cyan-400 transition-all hover:-translate-y-1">
                <h3 className="text-2xl font-bold mb-5 text-cyan-400 flex items-center">
                  Education & Foundation
                </h3>
                <ul className="list-none text-gray-300 space-y-4">
                  <li className="p-2 border-l-4 border-cyan-400 pl-4 bg-gray-800/30 rounded">
                    <p className="font-semibold text-white">
                      Bachelor of Technology (B.Tech) in CSE (Data Science)
                    </p>
                    <p className="text-sm text-gray-400">
                      Keshav Memorial Institute of Technology (2022-2025)
                    </p>
                  </li>
                  <li className="p-2 border-l-4 border-cyan-400 pl-4 bg-gray-800/30 rounded">
                    <p className="font-semibold text-white">
                      Diploma in Electrical and Electronics Engineering
                    </p>
                    <p className="text-sm text-gray-400">
                      Government Polytechnic College, Medchal (2019-2022)
                    </p>
                  </li>

                  {/* Secondary Schooling */}
                  <li className="p-2 border-l-4 border-cyan-400 pl-4 bg-gray-800/30 rounded">
                    <p className="font-semibold text-white">
                      Central Board of Secondary Education (CBSE)
                    </p>
                    <p className="text-sm text-gray-400">
                      Kendriya Vidyalaya, Picket (2009-2019)
                    </p>
                  </li>
                </ul>
              </div>

              {/* Work Experience */}
              <div className="p-8 rounded-2xl border border-white/10 bg-gray-900/50 shadow-xl hover:border-purple-400 transition-all hover:-translate-y-1">
                <h3 className="text-2xl font-bold mb-5 text-purple-400 flex items-center">
                  Professional Trajectory
                </h3>
                <div className="space-y-6 text-gray-300">
                  {/* Job 1 */}
                  <div className="p-4 border-l-4 border-purple-400 bg-gray-800/30 rounded">
                    <h4 className="font-extrabold text-white">
                      Full-Stack Developer Intern
                      <span className="block text-sm font-normal text-white">
                        Edpace (Edorace Pvt. Ltd.) | Remote
                      </span>
                      <span className="block text-sm font-normal text-gray-400">
                        May 2025 - Present
                      </span>
                    </h4>

                    <p className="text-sm mt-2 text-gray-200">
                      Developed a scalable food ordering platform with role-based modules, secure payments, 
                      optimized APIs, and responsive design using React.js, React Native, Node.js, and Firebase.
                    </p>
                  </div>

                  {/* Job 2 */}
                  <div className="p-4 border-l-4 border-purple-400 bg-gray-800/30 rounded">
                    <h4 className="font-extrabold text-white">
                       Salesforce Developer Intern
                      <span className="block text-sm font-normal text-white">
                        Salesforce | Remote
                      </span>
                      <span className="block text-sm font-normal text-gray-400">
                        October 2023 - November 2023
                      </span>
                    </h4>

                    <p className="text-sm mt-2 text-gray-200">
                      Completed advanced Salesforce Trailhead modules and gained hands-on experience in Apex, LWC, API integrations, and CRM workflow customization using Salesforce CRM, VS Code, and CLI.
                    </p>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </>
  );
};