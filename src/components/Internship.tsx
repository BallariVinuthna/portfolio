import { Briefcase, Calendar, Building2, CheckCircle } from "lucide-react";

export default function Internship() {
  const internships = [
    {
      company: "SmartBridge",
      role: "Full Stack Developer Intern (MERN Stack)",
      duration: "May 2026 – June 2026",
      color: "from-blue-500 to-cyan-500",
      certificate: "/smartbridge-certificate.jpg",

      description:
        "Completed a Full Stack MERN Internship where I developed SHOPEZ, a modern E-Commerce platform integrated with a Virtual Stock Trading System. The project focused on secure authentication, responsive UI, scalable backend development, and database management.",

      achievements: [
        "Developed the SHOPEZ E-Commerce Platform using MERN Stack.",
        "Integrated a Virtual Stock Trading Platform with a $100,000 virtual wallet.",
        "Implemented secure authentication and authorization using JWT.",
        "Built responsive user interfaces using React.js.",
        "Designed REST APIs using Node.js & Express.js.",
        "Developed Admin Dashboard for product, order and user management.",
        "Used MongoDB for scalable database management.",
      ],

      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "REST APIs",
      ],
    },

    {
      company: "Alfido Tech",
      role: "Frontend Developer Intern",
      duration: "May 2026 – July 2026",
      color: "from-purple-500 to-pink-500",
      certificate: "/alfido-certificate.jpg",

      description:
        "Completed a Frontend Development Internship where I developed responsive and interactive web applications using modern frontend technologies.",

      achievements: [
        "Built a premium API-powered futuristic dashboard.",
        "Integrated REST APIs with real-time data fetching.",
        "Implemented Glassmorphism UI with Dark/Light Mode.",
        "Developed a Responsive Calculator using JavaScript.",
        "Designed a Professional Portfolio Website.",
        "Created Responsive layouts using Bootstrap 5.",
        "Worked with Fetch API, Flexbox and CSS Grid.",
      ],

      technologies: [
        "HTML5",
        "CSS3",
        "Bootstrap 5",
        "JavaScript",
        "REST APIs",
        "Fetch API",
      ],
    },
  ];

  return (
    <section
      id="internship"
      className="py-20 bg-white dark:bg-gray-800 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Internship Experience
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mt-4 mb-6"></div>

          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Practical industry experience gained through Full Stack and Frontend
            Development internships while building real-world software solutions.
          </p>

        </div>

        <div className="space-y-12">

          {internships.map((internship, index) => (

            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700"
            >

              {/* Top Color Bar */}

              <div className={`h-2 bg-gradient-to-r ${internship.color}`}></div>

              <div className="p-8">

                {/* Header */}

                <div className="flex flex-col lg:flex-row justify-between lg:items-center mb-8">

                  <div>

                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                      <Building2 className="text-blue-600" />
                      {internship.company}
                    </h3>

                    <p className="text-xl text-blue-600 font-semibold mt-2">
                      {internship.role}
                    </p>

                  </div>

                  <div className="flex items-center gap-2 mt-4 lg:mt-0 text-gray-600 dark:text-gray-400">

                    <Calendar className="w-5 h-5" />

                    {internship.duration}

                  </div>

                </div>

                {/* Description + Certificate */}

                <div className="grid lg:grid-cols-2 gap-8 items-center mb-10">

                  <div>

                    <h4 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                      Internship Overview
                    </h4>

                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {internship.description}
                    </p>

                  </div>

                  <div className="flex justify-center">

                    <a
                      href={internship.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                    >

                      <img
                        src={internship.certificate}
                        alt={`${internship.company} Internship Certificate`}
                        className="rounded-2xl shadow-xl border-2 border-gray-200 dark:border-gray-700 w-full max-w-md hover:scale-105 transition duration-300"
                      />

                    </a>

                  </div>

                </div>

                {/* Achievements */}

                <h4 className="font-bold text-xl mb-5 flex items-center gap-2">
                  <Briefcase className="text-green-600" />
                  Key Responsibilities & Achievements
                </h4>

                <ul className="space-y-3 mb-8">

                  {internship.achievements.map((item, i) => (

                    <li
                      key={i}
                      className="flex gap-3 text-gray-700 dark:text-gray-300"
                    >

                      <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />

                      <span>{item}</span>

                    </li>

                  ))}

                </ul>

                {/* Technologies */}

                <h4 className="font-bold text-xl mb-4">
                  Technologies Used
                </h4>

                <div className="flex flex-wrap gap-3">

                  {internship.technologies.map((tech, i) => (

                    <span
                      key={i}
                      className="px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-medium hover:scale-105 transition"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}