import { Trophy, Award, Star } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      icon: Trophy,
      title: 'Tech Hack Runner Up',
      description: 'Secured 2nd position in the Tech Hack hackathon.',
      date: '2025',
      color: 'yellow',
    },
    {
      icon: Award,
      title: 'IEEE CS Chapter',
      description: 'Active member of the IEEE Computer Society Student Chapter.',
      date: 'Present',
      color: 'blue',
    },
    {
      icon: Star,
      title: 'College Level Hackathons ',
      description: 'Actively participated in multiple technical college level hackathons.',
      date: '2024-Present',
      color: 'purple',
    },
  ];

  const colorClasses = {
    yellow: {
      bg: 'from-yellow-500 to-orange-500',
      light: 'bg-yellow-50 dark:bg-yellow-900/20',
      text: 'text-yellow-600 dark:text-yellow-400',
    },
    blue: {
      bg: 'from-blue-500 to-cyan-500',
      light: 'bg-blue-50 dark:bg-blue-900/20',
      text: 'text-blue-600 dark:text-blue-400',
    },
    purple: {
      bg: 'from-purple-500 to-pink-500',
      light: 'bg-purple-50 dark:bg-purple-900/20',
      text: 'text-purple-600 dark:text-purple-400',
    },
    green: {
      bg: 'from-green-500 to-emerald-500',
      light: 'bg-green-50 dark:bg-green-900/20',
      text: 'text-green-600 dark:text-green-400',
    },
    red: {
      bg: 'from-red-500 to-rose-500',
      light: 'bg-red-50 dark:bg-red-900/20',
      text: 'text-red-600 dark:text-red-400',
    },
    pink: {
      bg: 'from-pink-500 to-rose-500',
      light: 'bg-pink-50 dark:bg-pink-900/20',
      text: 'text-pink-600 dark:text-pink-400',
    },
  };

  return (
    <section id="achievements" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Achievements & Awards
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Recognition and milestones achieved throughout my academic journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            const colors = colorClasses[achievement.color as keyof typeof colorClasses];

            return (
              <div
                key={index}
                className="group relative bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>

                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${colors.bg} mb-4 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <div className="relative">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    {achievement.description}
                  </p>
                  <div className={`inline-flex px-3 py-1 ${colors.light} ${colors.text} rounded-full text-sm font-medium`}>
                    {achievement.date}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full shadow-xl transform hover:scale-105 transition-transform duration-300">
            <Star className="w-6 h-6" />
            <span className="text-lg font-bold">
              Committed to excellence and continuous growth
            </span>
            <Star className="w-6 h-6" />
          </div>
        </div>
      </div>
    </section>
  );
}
