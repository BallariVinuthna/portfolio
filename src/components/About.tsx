import { GraduationCap, Target, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I'm a passionate BTech student in my second year, constantly exploring the vast world
              of technology and innovation. My journey in engineering has been driven by curiosity
              and a desire to create meaningful solutions.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Beyond academics, I'm actively involved in various technical projects and constantly
              learning new technologies. I believe in the power of continuous learning and
              practical application of knowledge.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg">
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">5+</span>
                <span className="text-gray-700 dark:text-gray-300">Projects</span>
              </div>
              <div className="flex items-center space-x-2 bg-purple-50 dark:bg-purple-900/20 px-4 py-2 rounded-lg">
                <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">15+</span>
                <span className="text-gray-700 dark:text-gray-300">Technologies</span>
              </div>
              <div className="flex items-center space-x-2 bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-lg">
                <span className="text-2xl font-bold text-green-600 dark:text-green-400">7+</span>
                <span className="text-gray-700 dark:text-gray-300">Achievements</span>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-xl transform hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-600 dark:bg-blue-500 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Education
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Currently pursuing BTech in Computer Science, maintaining a strong academic
                    record while actively participating in technical clubs and events.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 rounded-xl transform hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-purple-600 dark:bg-purple-500 rounded-lg">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Goals
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Aspiring to become a skilled software engineer, contributing to innovative
                    projects and making a positive impact through technology.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-6 rounded-xl transform hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-green-600 dark:bg-green-500 rounded-lg">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Interests
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Web development, AI, competitive programming, and exploring emerging
                    technologies. Always eager to learn and collaborate.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
