import React from "react";
import { Link } from "react-scroll";

const Navbar = () => {
  const links = (
    <>
      <Link
        to="home"
        smooth={true}
        duration={500}
        offset={-80}
        className="cursor-pointer text-gray-300 hover:text-white"
      >
        <li className="mx-6 relative group">
          <a
            href="#home"
            className="text-gray-300 hover:text-white transition-colors duration-300 font-medium"
          >
            Home
            <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
          </a>
        </li>
      </Link>

      <Link
        to="about"
        smooth={true}
        duration={500}
        offset={-80}
        className="cursor-pointer text-gray-300 hover:text-white"
      >
        <li className="mx-6 relative group">
          <a
            href="#about"
            className="text-gray-300 hover:text-white transition-colors duration-300 font-medium"
          >
            About Me
            <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
          </a>
        </li>
      </Link>

    

      <Link
        to="skills"
        smooth={true}
        duration={500}
        offset={-80}
        className="cursor-pointer text-gray-300 hover:text-white"
      >
        <li className="mx-6 relative group">
          <a
            href="#skills"
            className="text-gray-300 hover:text-white transition-colors duration-300 font-medium"
          >
            Skills
            <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
          </a>
        </li>
      </Link>

      <Link
        to="projects"
        smooth={true}
        duration={500}
        offset={-80}
        className="cursor-pointer text-gray-300 hover:text-white"
      >
        <li className="mx-6 relative group">
          <a
            href="#projects"
            className="text-gray-300 hover:text-white transition-colors duration-300 font-medium"
          >
            Projects
            <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
          </a>
        </li>
      </Link>
        <Link
        to="connect"
        smooth={true}
        duration={500}
        offset={-80}
        className="cursor-pointer text-gray-300 hover:text-white"
      >
        <li className="mx-6 relative group">
          <a
            href="#connect"
            className="text-gray-300 hover:text-white transition-colors duration-300 font-medium"
          >
            Connect Me
            <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
          </a>
        </li>
      </Link>
    </>
  );

  return (
    <div className="bg-gray-900/90 backdrop-blur-md shadow-2xl sticky top-0 z-50 border-b border-cyan-600">
      <div className="navbar max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="navbar-start">
          <h1 className="text-4xl font-serif font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 tracking-widest cursor-pointer hover:scale-110 transition-transform duration-300">
            Ayon
          </h1>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 flex items-center">{links}</ul>
        </div>

        <div className="navbar-end">
          <Link
            to="connect"
            smooth={true}
            duration={500}
            offset={-80}
            className="cursor-pointer"
          >
            <a
              className="btn bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-700 text-white font-semibold rounded-full px-6 py-2 shadow-lg hover:brightness-110 hover:scale-105 transition transform duration-300"
            >
              Contact Me
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
