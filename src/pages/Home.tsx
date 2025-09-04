import { Link } from "react-router-dom";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { motion } from "framer-motion";

export default function Home() {
  const recentProjects = useQuery(api.projects.listProjects, {
    paginationOpts: { numItems: 3, cursor: null }
  });

  // Glow gradient for cards
  const cardGradient = "linear-gradient(135deg, rgba(5, 150, 105, 0.15) 0%, rgba(16, 185, 129, 0.1) 100%)";

  return (
    <div className="min-h-screen bg-[#fafdfb]">
      {/* Hero Section - Cosmic Emerald Gradient */}
      <section className="relative overflow-hidden py-32 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/90 via-emerald-800 to-emerald-900 text-white">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.2)_0%,_transparent_70%)]"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center"
        >
          <div className="mb-8">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-emerald-100 text-sm font-medium border border-emerald-300/20"
            >
              UI/UX Designer & Developer
            </motion.span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 font-serif leading-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-200 to-white">
            Digital Alchemy <br className="hidden md:block" />for Modern Brands
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xl md:text-2xl text-emerald-100/90 max-w-3xl mx-auto mb-12"
          >
            Transforming ideas into <span className="font-medium text-white">immersive experiences</span> through design, code, and strategic thinking.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/projects"
              className="relative overflow-hidden px-8 py-4 bg-white text-emerald-900 font-medium rounded-full hover:bg-emerald-50 transition-all duration-500 hover:shadow-xl hover:shadow-emerald-500/20 group"
            >
              <span className="relative z-10 flex items-center">
                Explore Portfolio
                <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-emerald-200 to-white opacity-0 group-hover:opacity-20 transition-opacity duration-500"></span>
            </Link>
            
            <Link
              to="/contact"
              className="relative overflow-hidden px-8 py-4 border-2 border-emerald-300 text-white font-medium rounded-full hover:bg-emerald-300/10 transition-all duration-500 hover:shadow-lg group"
            >
              <span className="relative z-10 flex items-center">
                Start a Project
                <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 h-5 w-5 group-hover:rotate-45 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
              </span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 transition-opacity duration-500"></span>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section - Glass Morphism Card */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden border border-white/20"
          >
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-12 lg:p-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-emerald-900 mb-6">
                  Crafting <span className="text-emerald-600">Digital</span> Magic
                </h2>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  I'm a <span className="font-medium text-emerald-700">designer-developer hybrid</span> who bridges the gap between aesthetic vision and technical execution. With a background in both psychology and computer science, I create interfaces that resonate emotionally while performing flawlessly.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-emerald-100 p-3 rounded-full mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Lightning Fast</h4>
                      <p className="text-gray-600">Optimized experiences that load instantly and work seamlessly</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-emerald-100 p-3 rounded-full mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Pixel Perfect</h4>
                      <p className="text-gray-600">Meticulous attention to detail in every interaction</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative min-h-[400px] bg-gradient-to-br from-emerald-100 to-emerald-50">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                <div className="absolute -left-16 top-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-emerald-200/30 blur-xl"></div>
                <div className="absolute -right-8 bottom-8 w-24 h-24 rounded-full bg-emerald-300/20 blur-xl"></div>
                <div className="h-full flex items-center justify-center p-8">
                  <div className="relative">
                    <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
                      <div className="h-full w-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white">
                        Portrait Image
                      </div>
                    </div>
                    <div className="absolute -z-10 -bottom-6 -right-6 w-32 h-32 bg-emerald-400/20 rounded-2xl rotate-12"></div>
                    <div className="absolute -z-10 -top-6 -left-6 w-24 h-24 bg-emerald-600/10 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section - 3D Card Effect */}
      <section className="py-24 bg-gradient-to-b from-emerald-50/50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-emerald-900 mb-4">
              Selected <span className="text-emerald-600">Creations</span>
            </h2>
            <p className="text-lg text-emerald-700/80 max-w-2xl mx-auto">
              Projects where design meets innovation and business objectives
            </p>
          </motion.div>
          
          {recentProjects?.page && recentProjects.page.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
              {recentProjects.page.map((project, index) => (
                <motion.div
                  key={project._id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <Link
                    to={`/projects/${project._id}`}
                    className="block h-full"
                  >
                    <motion.div 
                      whileHover={{ scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="h-full bg-white rounded-2xl overflow-hidden shadow-lg border border-white/20 relative"
                      style={{ background: cardGradient }}
                    >
                      <div className="relative overflow-hidden aspect-[4/3]">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                          <span className="text-white text-lg font-medium flex items-center">
                            View Case Study
                            <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-emerald-900 mb-2 group-hover:text-emerald-700 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-gray-600 mb-4">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="bg-emerald-100/70 text-emerald-800 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-emerald-700/80">Curating exceptional work for your eyes only</p>
            </div>
          )}
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link
              to="/projects"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-medium rounded-full hover:shadow-xl hover:shadow-emerald-400/30 transition-all duration-500 group"
            >
              <span className="mr-3">Discover More Work</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:rotate-90 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section - Floating Islands */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="absolute inset-0 bg-emerald-600"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-[800px] h-[800px] rounded-full bg-emerald-600/10 blur-3xl"></div>
        <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-emerald-400/10 blur-3xl"></div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-8">
            Ready to <span className="text-emerald-300">elevate</span> your digital presence?
          </h2>
          <p className="text-xl text-emerald-100/90 mb-12 max-w-2xl mx-auto">
            Let's collaborate to create something extraordinary that reflects your brand's essence and captivates your audience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="relative overflow-hidden px-8 py-4 bg-white text-emerald-900 font-medium rounded-full hover:bg-emerald-50 transition-all duration-500 hover:shadow-xl hover:shadow-emerald-500/30"
            >
              <span className="relative z-10">Get in Touch</span>
              <span className="absolute inset-0 bg-gradient-to-r from-emerald-200 to-white opacity-0 hover:opacity-20 transition-opacity duration-500"></span>
            </Link>
            <Link
              to="/process"
              className="relative overflow-hidden px-8 py-4 border-2 border-emerald-300 text-white font-medium rounded-full hover:bg-emerald-300/10 transition-all duration-500 hover:shadow-lg"
            >
              <span className="relative z-10">See My Process</span>
              <span className="absolute inset-0 bg-white opacity-0 hover:opacity-5 transition-opacity duration-500"></span>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}