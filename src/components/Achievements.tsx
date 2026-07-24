import { Trophy, Award, Star } from "lucide-react";

export default function Achievements() {
  const achievements = [
    {
      icon: Trophy,
      title: "NPTEL Elite + Gold Certification",
      description:
        "Successfully completed Programming in Java offered by IIT Kharagpur through NPTEL with Elite + Gold recognition and an outstanding score of 90%.",
      date: "2025",
      color: "yellow",
      image: "/nptel-certificate.jpg",
    },
    {
      icon: Award,
      title: "Anurag University Recognition",
      description:
        "Received official recognition from Anurag University for achieving Elite + Gold in the NPTEL Programming in Java certification with a score of 90%.",
      date: "2025",
      color: "green",
      image: "/anurag-certificate.jpg",
    },
    {
      icon: Award,
      title: "IEEE Computer Society AU SBC Member",
      description:
        "Active member contributing to technical events, hackathons, workshops, and student leadership initiatives.",
      date: "Present",
      color: "blue",
    },
    {
      icon: Trophy,
      title: "Tech Hack Runner-Up",
      description:
        "Secured Runner-Up position in a college-level hackathon by developing an innovative software solution.",
      date: "2025",
      color: "purple",
    },
    {
      icon: Star,
      title: "Hackathon Participation",
      description:
        "Participated in multiple AI, Full Stack, and Software Development hackathons and technical competitions.",
      date: "2024 - Present",
      color: "pink",
    },
  ];

  const colorClasses = {
    yellow: {
      bg: "from-yellow-500 to-orange-500",
      light: "bg-yellow-50 dark:bg-yellow-900/20",
      text: "text-yellow-600 dark:text-yellow-400",
    },
    blue: {
      bg: "from-blue-500 to-cyan-500",
      light: "bg-blue-50 dark:bg-blue-900/20",
      text: "text-blue-600 dark:text-blue-400",
    },
    purple: {
      bg: "from-purple-500 to-pink-500",
      light: "bg-purple-50 dark:bg-purple-900/20",
      text: "text-purple-600 dark:text-purple-400",
    },
    green: {
      bg: "from-green-500 to-emerald-500",
      light: "bg-green-50 dark:bg-green-900/20",
      text: "text-green-600 dark:text-green-400",
    },
    pink: {
      bg: "from-pink-500 to-rose-500",
      light: "bg-pink-50 dark:bg-pink-900/20",
      text: "text-pink-600 dark:text-pink-400",
    },
  };

  return (
    <section
      id="achievements"
      className="py-20 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Achievements & Awards
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>

          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Recognition, certifications, leadership, and milestones achieved
            throughout my academic and professional journey.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {achievements.map((achievement, index) => {

            const Icon = achievement.icon;
            const colors =
              colorClasses[achievement.color as keyof typeof colorClasses];

            return (

              <div
                key={index}
                className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >

                {achievement.image && (
                  <a
                    href={achievement.image}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={achievement.image}
                      alt={achievement.title}
                      className="w-full h-56 object-cover hover:scale-105 transition duration-300"
                    />
                  </a>
                )}

                <div className="p-6">

                  <div
                    className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${colors.bg} mb-4 shadow-lg`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {achievement.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 mb-5 leading-relaxed">
                    {achievement.description}
                  </p>

                  <span
                    className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${colors.light} ${colors.text}`}
                  >
                    {achievement.date}
                  </span>

                </div>

              </div>

            );
          })}
        </div>

        {/* Bottom Banner */}

        <div className="mt-16">

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white p-8 text-center shadow-xl">

            <div className="flex justify-center mb-4">
              <Star className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold mb-3">
              Committed to Excellence & Continuous Learning
            </h3>

            <p className="text-blue-100 max-w-3xl mx-auto leading-relaxed">
              I continuously enhance my skills through certifications,
              internships, hackathons, IEEE leadership, and real-world software
              development projects to become a better Full Stack Developer and
              AI Engineer.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}