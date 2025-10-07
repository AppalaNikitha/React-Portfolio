import { RevealOnScroll } from "../RevealOnScroll";

export const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative"
    >
      <RevealOnScroll>
        <div className="text-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-right">
            Hello, I'm Nikitha Appala
          </h1>

          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto text-center">
            I'm a developer who bridges creativity with technology — designing intuitive interfaces, architecting scalable backends, and experimenting with AI to create digital solutions that inspire and empower.
          </p>

          <div className="flex justify-center space-x-6 pt-4">
              
              {/* Primary Button: Liquid Effect */}
              <a
                href="#projects"
                className="
                  group relative inline-flex items-center justify-center overflow-hidden
                  bg-blue-600 text-white text-lg py-3 px-10 rounded-full font-bold tracking-widest uppercase
                  transition-all duration-300 shadow-xl shadow-blue-500/40 hover:shadow-blue-400/60
                "
              >
                {/* Liquid Effect Element */}
                <span className="absolute h-0 w-0 rounded-full bg-cyan-400 opacity-10 transition-all duration-500 ease-out group-hover:h-56 group-hover:w-56"></span>
                <span className="relative z-10">Explore Projects</span>
              </a>


            <a
                href="#contact"
                className="
                  text-lg py-3 px-10 rounded-full font-bold tracking-widest uppercase
                  border-2 border-cyan-400 text-cyan-400 
                  transition-all duration-300 hover:text-white hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-400/40
                "
              >
                Connect Now
              </a>
            </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};