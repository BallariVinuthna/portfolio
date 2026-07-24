import { GraduationCap, Target, Heart, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
        </div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* Left Side */}
          <div className="space-y-6">

            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I'm <span className="font-semibold text-blue-600">Ballari Vinuthna</span>, a
              B.Tech 3rd Year Computer Science student at Anurag University with a passion
              for Full Stack Development, Artificial Intelligence, and building impactful
              software solutions. I enjoy transforming innovative ideas into scalable,
              user-friendly applications that solve real-world problems.
            </p>

            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Beyond academics, I actively participate in hackathons, IEEE Computer Society
              activities, and software development internships. I have built AI-powered
              applications, full-stack web platforms, and continuously enhance my skills
              through real-world projects, certifications, and competitive programming.
            </p>

            {/* Quote */}
            <div className="border-l-4 border-blue-600 pl-4 py-2">
              <p className="text-lg italic text-blue-600 dark:text-blue-400 font-medium">
                "Transforming ideas into intelligent solutions through code and innovation."
              </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-4 pt-4">

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 text-center shadow-md">
                <h3 className="text-3xl font-bold text-blue-600">10+</h3>
                <p className="text-gray-700 dark:text-gray-300 mt-1">Projects</p>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4 text-center shadow-md">
                <h3 className="text-3xl font-bold text-purple-600">20+</h3>
                <p className="text-gray-700 dark:text-gray-300 mt-1">Technologies</p>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 text-center shadow-md">
                <h3 className="text-3xl font-bold text-green-600">5+</h3>
                <p className="text-gray-700 dark:text-gray-300 mt-1">Certifications</p>
              </div>

              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-4 text-center shadow-md">
                <h3 className="text-3xl font-bold text-orange-600">2</h3>
                <p className="text-gray-700 dark:text-gray-300 mt-1">Internships</p>
              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="grid gap-6">

            {/* Education */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-600 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Education
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Currently pursuing B.Tech in Computer Science and Engineering at
                    Anurag University, focusing on Full Stack Development, Artificial
                    Intelligence, and modern software engineering.
                  </p>
                </div>
              </div>
            </div>

            {/* Goals */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-purple-600 rounded-lg">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Career Goals
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    My goal is to become a Software Engineer specializing in Full Stack
                    Development and Artificial Intelligence while building scalable,
                    impactful products.
                  </p>
                </div>
              </div>
            </div>

            {/* Interests */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-green-600 rounded-lg">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Interests
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Full Stack Development, Artificial Intelligence, Machine Learning,
                    Competitive Programming, UI/UX Design, Hackathons, Open Source,
                    and exploring emerging technologies.
                  </p>
                </div>
              </div>
            </div>

            {/* Leadership */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-orange-600 rounded-lg">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Leadership
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Active IEEE Computer Society AU SBC Member, contributing to technical
                    events, collaborating with diverse teams, and promoting innovation
                    through student-led initiatives.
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