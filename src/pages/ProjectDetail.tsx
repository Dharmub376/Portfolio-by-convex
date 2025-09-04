import { useParams, Link } from "react-router-dom";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { motion } from "framer-motion";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = useQuery(api.projects.getProject, { 
    id: id as Id<"projects"> 
  });

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  if (!project) {
    return (
      <div className="min-h-screen py-20 bg-gradient-to-b from-emerald-50/20 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-2xl font-bold text-emerald-900 mb-4">
              Project not found
            </h1>
            <Link
              to="/projects"
              className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium group"
            >
              <svg className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Projects
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  // Function to convert Figma share link to embed URL
  const getFigmaEmbedUrl = (figmaLink: string) => {
    if (!figmaLink) return null;
    return figmaLink.replace('figma.com/file/', 'figma.com/embed?embed_host=share&url=');
  };

  const figmaEmbedUrl = project.figmaLink ? getFigmaEmbedUrl(project.figmaLink) : null;

  return (
    <div className="min-h-screen py-20 bg-gradient-to-b from-emerald-50/20 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            to="/projects"
            className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium mb-8 group"
          >
            <svg className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Projects
          </Link>
        </motion.div>

        {/* Project Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4 font-serif">
            {project.title}
          </h1>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <motion.span
                key={tag}
                whileHover={{ scale: 1.05 }}
                className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium"
              >
                {tag}
              </motion.span>
            ))}
          </div>
          <p className="text-xl text-emerald-800/90 leading-relaxed">
            {project.description}
          </p>
        </motion.div>

        {/* Project Image */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="relative overflow-hidden rounded-xl shadow-xl border border-white/20">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* Figma Embed */}
        {figmaEmbedUrl && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-bold text-emerald-900 mb-6 font-serif">
              Interactive Prototype
            </h2>
            <div className="bg-emerald-50/50 rounded-xl p-4 border border-emerald-100/50">
              <iframe
                src={figmaEmbedUrl}
                width="100%"
                height="600"
                allowFullScreen
                className="rounded-lg shadow-sm"
                title={`${project.title} Figma Prototype`}
              />
            </div>
            <p className="text-sm text-emerald-700/80 mt-3">
              Click and explore the interactive prototype
            </p>
          </motion.div>
        )}

        {/* Project Details */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8 mb-16 border border-white/20"
        >
          <h2 className="text-2xl font-bold text-emerald-900 mb-6 font-serif">
            Project Details
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-emerald-800 mb-3">Tools & Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <motion.span
                    key={tag}
                    whileHover={{ scale: 1.05 }}
                    className="bg-emerald-100/70 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-emerald-800 mb-3">Project Date</h3>
              <p className="text-emerald-800/90">
                {new Date(project.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
          
          {project.figmaLink && (
            <div className="mt-8">
              <h3 className="font-semibold text-emerald-800 mb-3">Design Files</h3>
              <motion.a
                href={project.figmaLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 5 }}
                className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium group"
              >
                View complete Figma file
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </motion.a>
            </div>
          )}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl p-12 border border-emerald-100/50"
        >
          <h2 className="text-2xl font-bold text-emerald-900 mb-4 font-serif">
            Ready to start your project?
          </h2>
          <p className="text-emerald-800/90 mb-6 max-w-2xl mx-auto">
            Let's collaborate to bring your vision to life with exceptional design and development.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-emerald-400/30 transition-all group"
          >
            Get In Touch
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}