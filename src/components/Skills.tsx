import {
  Code2,
  Database,
  Globe,
  Brain,
  Wrench,
} from "lucide-react";

export default function Skills() {
  const skills = [
    {
      icon: Code2,
      title: "Programming Languages",
      skills: [
        "Java",
        "Python",
        "C",
        "JavaScript",
        "TypeScript",
      ],
      color: "blue",
    },
    {
      icon: Globe,
      title: "Frontend Development",
      skills: [
        "React.js",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap",
      ],
      color: "purple",
    },
    {
      icon: Database,
      title: "Backend & Database",
      skills: [
        "Node.js",
        "Express.js",
        "Spring Boot",
        "MongoDB",
        "MySQL",
      ],
      color: "green",
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      skills: [
        "Generative AI",
        "Prompt Engineering",
        "OpenAI API",
        "Groq API",
      ],
      color: "pink",
    },
    {
      icon: Wrench,
      title: "Tools & Technologies",
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "Postman",
        "REST APIs",
      ],
      color: "orange",
    },
  ];

  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    green: "from-green-500 to-green-600",
    pink: "from-pink-500 to-pink-600",
    orange: "from-orange-500 to-orange-600",
  };

  return (
    <section
      id="skills"
      className="py-20 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Skills & Technologies
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>

          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Technical skills developed through internships, full-stack projects,
            hackathons, IEEE activities, certifications, and continuous learning.
          </p>
        </div>

        {/* Skills Grid */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <div
                key={index}
                className="group"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">

                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300"></div>

                  <div
                    className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${
                      colorClasses[
                        skill.color as keyof typeof colorClasses
                      ]
                    } mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    {skill.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {skill.skills.map((item, i) => (
                      <span
                        key={i}
                        className="px-3 py-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-blue-100 dark:hover:bg-gray-600 transition-colors duration-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}

        <div className="mt-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-10 text-center shadow-2xl hover:scale-[1.02] transition-all duration-300">
          <h3 className="text-3xl font-bold text-white mb-4">
            Passionate About Building Intelligent Solutions 🚀
          </h3>

          <p className="text-blue-100 max-w-3xl mx-auto text-lg leading-relaxed">
            I enjoy building scalable web applications, exploring Artificial
            Intelligence, solving real-world problems, and continuously improving
            my technical expertise through internships, hackathons, IEEE
            activities, certifications, and innovative software projects.
          </p>
        </div>

      </div>
    </section>
  );
}