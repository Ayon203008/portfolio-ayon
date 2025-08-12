import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projectsData = [
  {
    id: 1,
    title: "UserEcho",
    img: "https://i.ibb.co/pBS4Gqx5/Screenshot-2025-08-11-174209.png",
    description:
      "UserEcho is a service review platform where users can create and manage reviews. Built with React and MongoDB.",
    link: "https://assignment-11-8708f.web.app/",
    githubLink: "https://github.com/Ayon203008/UserEcho",
    moreDetails:
      "UserEcho is a convenient platform where users can easily find and book a variety of reliable services tailored to their needs, all in one place.",
    Tecnology: "React Js, MongoDB, Tailwind CSS, Express Js, DaisyUI",
    challenge:
      "Ensuring smooth UX, reliable providers, secure payments, and real-time availability.",
    Futureplan:
      "Build a mobile app, add reviews, use AI recommendations, expand services, and enable live chat.",
  },
  {
    id: 2,
    title: "SoulMate",
    img: "https://i.ibb.co/Dh249tk/Screenshot-2025-08-11-174556.png",
    description:
      "A card component has a figure, a body part, and inside body there are title and actions parts.",
    link: "https://last-try-f6ea0.firebaseapp.com/",
    githubLink: "https://github.com/Ayon203008/soulmate",
    moreDetails:
      "Soulmate is a trusted platform where users can find their perfect life partner through personalized matchmaking, secure profiles, and easy communication.",
    Tecnology: "React Js, MongoDB, Tailwind CSS, Express Js",
    challenge:
      "Ensuring user privacy and security, creating accurate matches, building profile trust, and designing an engaging, simple UX.",
    Futureplan:
      "Add AI partner recommendations, enable video calls, offer premium memberships, launch a mobile app, and expand community features.",
  },
  {
    id: 3,
    title: "GreenNest",
    img: "https://i.ibb.co/B5LrGG1L/Screenshot-2025-08-11-175529.png",
    description:
      "A card component has a figure, a body part, and inside body there are title and actions parts.",
    link: "https://assignment-10-fba7a.web.app/",
    githubLink: "https://github.com/Ayon203008/Garden-service",
    moreDetails:
      "GreenNest is your go-to platform to easily hire professional gardeners for all your gardening needs. Whether it’s lawn care, planting, or garden maintenance, GreenNest connects you with skilled experts to keep your green space thriving and beautiful.",
    Tecnology: "React Js, MongoDB, Tailwind CSS, Express Js, DaisyUI",
    challenge:
      "Designing a user-friendly platform with efficient gardener-client matching, secure data handling, responsive design, and integrated payment methods",
    Futureplan:
      "Plan to develop a mobile app, add reviews and ratings, use AI for smarter matching, offer subscriptions with live chat, and expand service areas",
  },
];

const cardVariants = {
  rest: { scale: 1, boxShadow: "0 0 0 rgba(0,0,0,0)" },
  hover: {
    scale: 1.07,
    boxShadow: "0 8px 30px rgba(59, 130, 246, 0.7)", // blue glow on hover
    transition: { duration: 0.35, type: "spring", stiffness: 280, damping: 20 },
  },
};

const modalBackdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const modalContent = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease: "easeOut" },
  },
  exit: { opacity: 0, scale: 0.85, transition: { duration: 0.2 } },
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const openModal = (project) => setSelectedProject(project);
  const closeModal = () => setSelectedProject(null);

  return (
    <>
      <style>{`
        @keyframes borderGlow {
          0% {
            border-color: #2563eb;
            box-shadow: 0 0 10px #2563eb, 0 0 20px #1e40af;
          }
          50% {
            border-color: #1e40af;
            box-shadow: 0 0 20px #1e40af, 0 0 30px #2563eb;
          }
          100% {
            border-color: #2563eb;
            box-shadow: 0 0 10px #2563eb, 0 0 20px #1e40af;
          }
        }
      `}</style>

      <div
        id="projects"
        className="min-h-screen p-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700"
      >
        <h1 className="text-center text-6xl font-extrabold mb-24 tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-blue-600 drop-shadow-lg select-none">
          Projects
        </h1>

        <div
          className="max-w-7xl mx-auto rounded-4xl p-1"
          style={{
            borderStyle: "solid",
            borderWidth: "4px",
            animation: "borderGlow 6s ease-in-out infinite",
          }}
        >
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-12 bg-black/70 backdrop-blur-md rounded-4xl p-8 shadow-lg"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(0,0,0,0.3))",
            }}
          >
            {projectsData.map((project) => (
              <motion.div
                key={project.id}
                className="relative rounded-3xl cursor-pointer overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-gray-900 shadow-lg shadow-indigo-900/80 border border-indigo-700/30"
                variants={cardVariants}
                initial="rest"
                whileHover="hover"
                animate="rest"
                onClick={() => openModal(project)}
              >
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-56 object-cover rounded-t-3xl transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div className="p-6">
                  <h2 className="text-blue-400 text-3xl font-extrabold mb-3 tracking-wide select-none">
                    {project.title}
                  </h2>
                  <p className="text-gray-300 mb-6">{project.description}</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal(project);
                    }}
                    className="inline-block px-8 py-3 bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-900 text-white font-semibold rounded-full shadow-lg hover:from-blue-800 hover:via-indigo-800 hover:to-blue-950 transition-transform transform hover:scale-105 active:scale-95"
                  >
                    View More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-95 backdrop-blur-lg flex justify-center items-center z-50"
              variants={modalBackdrop}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={closeModal}
            >
              <motion.div
                className="relative bg-gradient-to-br from-gray-900 via-indigo-900 to-slate-900 rounded-3xl max-w-xl w-full p-8 shadow-2xl border border-blue-700/80 overflow-hidden"
                variants={modalContent}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={(e) => e.stopPropagation()}
                style={{
                  boxShadow:
                    "0 0 20px 5px rgba(37, 99, 235, 0.8), inset 0 0 15px 5px rgba(55, 65, 81, 0.6)",
                }}
              >
                <button
                  className="absolute top-5 right-5 text-blue-400 text-4xl font-bold hover:text-blue-600 transition z-20"
                  onClick={closeModal}
                  aria-label="Close modal"
                >
                  &times;
                </button>

                <h2 className="text-4xl font-extrabold mb-5 text-blue-400 tracking-wide select-none">
                  {selectedProject.title}
                </h2>
                <img
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  className="mb-8 rounded-3xl shadow-lg max-h-64 w-full object-cover border border-blue-600 z-20"
                  loading="lazy"
                />
                <p className="text-gray-300 mb-5">{selectedProject.moreDetails}</p>
                <p className="text-gray-300 mb-4 italic">
                  <strong className="text-blue-400">Challenges:</strong>{" "}
                  {selectedProject.challenge}
                </p>
                <p className="text-gray-300 mb-6 italic">
                  <strong className="text-blue-400">Future Plans:</strong>{" "}
                  {selectedProject.Futureplan}
                </p>
                <p className="text-green-400 font-semibold mb-6 select-text">
                  Technology Used: {selectedProject.Tecnology}
                </p>

                <div className="flex justify-end gap-4 flex-wrap">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="px-6 py-3 bg-gradient-to-r from-teal-600 to-green-600 text-white rounded-full font-semibold shadow-lg hover:from-teal-700 hover:to-green-700 transform hover:scale-105 transition-transform">
                      Visit Website
                    </button>
                  </a>
                  <a
                    href={selectedProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-full font-semibold shadow-lg hover:from-gray-700 hover:to-gray-800 transform hover:scale-105 transition-transform">
                      GitHub Repo
                    </button>
                  </a>
                  <button
                    onClick={closeModal}
                    className="px-6 py-3 bg-red-800 rounded-full font-semibold shadow-lg hover:bg-red-900 text-white transform hover:scale-105 transition-transform"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Projects;
