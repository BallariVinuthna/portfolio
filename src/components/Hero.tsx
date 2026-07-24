import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/20 dark:bg-blue-600/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/20 dark:bg-purple-600/20 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-slide-in-left">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
  <span className="block">
    Hi, I'm
  </span>

  <span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
    Ballari Vinuthna
  </span>
</h1>
            <p className="text-xl md:text-2xl font-semibold text-blue-600 dark:text-blue-400">
  B.Tech 3rd Year CSE Student
</p>

<p className="text-lg md:text-xl font-medium text-gray-600 dark:text-gray-300 mt-2">
  Full Stack Developer • AI Enthusiast • IEEE Computer Society AU SBC Member • Open to Internships
</p>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Passionate Computer Science student specializing in Full Stack Development,
Artificial Intelligence, and scalable web applications.

I build modern web applications using React, Spring Boot, Node.js,
MongoDB, and AI technologies while actively participating in hackathons,
IEEE leadership, and software development internships.
            </p>
            <div className="flex space-x-4">
            <a
  href="/BallariVinuthna_Resume.pdf"
  download="BallariVinuthna_Resume.pdf"
  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
>
  📄 Download Resume
</a>

<a
  href="#projects"
  className="px-8 py-3 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-600 dark:hover:border-blue-400 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-all duration-200 transform hover:scale-105"
>
  🚀 View Projects
</a>
              
            </div>
            <div className="flex space-x-4 pt-4">
              <a
                href="https://github.com/BallariVinuthna"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-all duration-200 transform hover:scale-110"
              >
                <Github className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              </a>
              <a
                href="https://www.linkedin.com/in/ballari-vinuthna-6664a1332/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-all duration-200 transform hover:scale-110"
              >
                <Linkedin className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              </a>
              <a
                href="mailto:vinuthnaballari@gmail.com"
                className="p-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-all duration-200 transform hover:scale-110"
              >
                <Mail className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              </a>
              <a
  href="https://leetcode.com/u/VinuthnaBallari/"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-yellow-100 dark:hover:bg-yellow-900 rounded-full transition-all duration-200 transform hover:scale-110"
>
  <span className="text-lg" aria-hidden="true">⚡</span>
  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">LeetCode</span>
</a>

<a
  href="https://www.hackerrank.com/profile/24eg105n02"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-green-100 dark:hover:bg-green-900 rounded-full transition-all duration-200 transform hover:scale-110"
>
  <span className="text-lg" aria-hidden="true">🏆</span>
  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">HackerRank</span>
</a>
            </div>
          </div>

          <div className="relative animate-slide-in-right">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl transform rotate-6 animate-float"></div>
              <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 rounded-3xl transform -rotate-3 animate-float-delayed"></div>
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-3xl p-8 flex items-center justify-center shadow-2xl animate-float-slow">
                <div className="text-center space-y-4">
                  <img
  className="w-80 h-96 md:w-[28rem] md:h-[32rem] rounded-2xl mx-auto object-cover object-top shadow-lg border-4 border-white dark:border-gray-800"
  src="/profile.jpeg"
  alt="Profile"
/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <ArrowDown className="w-6 h-6 text-gray-600 dark:text-gray-400" />
      </a>
    </section>
  );
}
