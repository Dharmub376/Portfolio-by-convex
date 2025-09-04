import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function About() {
  const skills = [
    { name: "UI/UX Design", icon: "🎨", description: "Creating intuitive interfaces with pixel-perfect precision" },
    { name: "Frontend Development", icon: "💻", description: "Building responsive, accessible web experiences" },
    { name: "Motion Design", icon: "🎬", description: "Crafting engaging micro-interactions and animations" },
    { name: "Brand Identity", icon: "🖋️", description: "Developing cohesive visual brand systems" },
    { name: "User Research", icon: "🔍", description: "Uncovering insights through testing and analysis" },
    { name: "Prototyping", icon: "⚡", description: "Transforming ideas into interactive experiences" },
    { name: "Design Systems", icon: "🏗️", description: "Building scalable component libraries" },
    { name: "3D Modeling", icon: "🛸", description: "Creating immersive 3D visuals and environments" },
  ];

  const experiences = [
    {
      role: "UI/UX Designer & Developer",
      company: "Freelance",
      period: "2021 - Present",
      description: "Collaborating with startups and established businesses to create digital experiences that blend aesthetic appeal with functional excellence."
    },
    {
      role: "Frontend Developer",
      company: "Tech Company",
      period: "2019 - 2021",
      description: "Implemented responsive designs and optimized user interfaces for better performance and accessibility."
    },
    {
      role: "Graphic Designer",
      company: "Design Studio",
      period: "2017 - 2019",
      description: "Created visual identities and marketing materials for diverse clients across industries."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/20 to-white">
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-emerald-900 mb-6 font-serif">
              Crafting Digital <span className="text-emerald-600">Experiences</span>
            </h1>
            <p className="text-xl text-emerald-800/90 max-w-3xl mx-auto">
              Blending design aesthetics with technical execution to create meaningful digital products
            </p>
          </motion.div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-12 relative">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-16 items-center mb-24"
          >
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-8 font-serif">
                Hi, I'm <span className="text-emerald-600">Dharmu Bhusal</span>
              </h2>
              <div className="space-y-6 text-emerald-800/90 text-lg leading-relaxed">
                <p>
                  I'm a <span className="font-medium text-emerald-700">UI/UX designer and frontend developer</span> with a passion for creating digital experiences that are both visually stunning and functionally robust. My journey began in graphic design, evolving into a specialization in user-centered digital products.
                </p>
                <p>
                  With expertise spanning from visual design to frontend development, I bridge the gap between aesthetics and technology. I believe in <span className="font-medium text-emerald-700">design that serves a purpose</span> - every element should enhance usability while telling a brand's unique story.
                </p>
                <p>
                  When I'm not designing or coding, you'll find me exploring 3D design tools, contributing to open-source projects, or hiking in nature to recharge my creative energy.
                </p>
              </div>
            </div>
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2 relative"
            >
              <div className="bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-3xl aspect-[3/4] overflow-hidden border-8 border-white shadow-2xl">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                <div className="h-full w-full flex items-center justify-center">
                  <span className="text-emerald-800 text-lg">Professional Portrait</span>
                </div>
              </div>
              <div className="absolute -bottom-8 -left-8 bg-emerald-600/10 w-32 h-32 rounded-full -z-10 blur-xl"></div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-12 bg-emerald-900/5 relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4 font-serif">
              My <span className="text-emerald-600">Expertise</span>
            </h2>
            <p className="text-lg text-emerald-800/90 max-w-2xl mx-auto">
              Skills that help me transform ideas into exceptional digital experiences
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                whileHover={{ y: -5 }}
                className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-white/20 hover:shadow-lg transition-all"
              >
                <div className="text-4xl mb-4">{skill.icon}</div>
                <h3 className="text-lg font-bold text-emerald-900 mb-2">{skill.name}</h3>
                <p className="text-emerald-800/80 text-sm">{skill.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4 font-serif">
              Professional <span className="text-emerald-600">Journey</span>
            </h2>
            <p className="text-lg text-emerald-800/90 max-w-2xl mx-auto">
              My path through the design and development landscape
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-5 md:left-1/2 h-full w-0.5 bg-emerald-200 -translate-x-1/2"></div>
            
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}
                >
                  {/* Timeline dot */}
                  <div className={`absolute top-6 w-4 h-4 rounded-full bg-emerald-600 border-4 border-white ${index % 2 === 0 ? 'md:right-0 md:translate-x-1/2' : 'md:left-0 md:-translate-x-1/2'}`}></div>
                  
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-sm border border-white/20 hover:shadow-lg transition-all">
                    <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-end' : ''}`}>
                      <h3 className="text-xl font-bold text-emerald-900">{exp.role}</h3>
                      <p className="text-emerald-600 font-medium mb-2">{exp.company}</p>
                      <span className="text-emerald-800/70 text-sm mb-4">{exp.period}</span>
                    </div>
                    <p className="text-emerald-800/90">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-emerald-900 to-emerald-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-[800px] h-[800px] rounded-full bg-emerald-600/10 blur-3xl"></div>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 font-serif">
              Ready to bring your <span className="text-emerald-300">vision to life</span>?
            </h2>
            <p className="text-xl text-emerald-100/90 mb-12 max-w-2xl mx-auto">
              Let's collaborate to create something extraordinary that resonates with your audience.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-emerald-800 font-medium rounded-full hover:bg-emerald-100 transition-all duration-500 hover:shadow-xl hover:shadow-emerald-500/30"
            >
              <span className="mr-3">Start a Conversation</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}