import { Code2, Database, Palette, Globe } from 'lucide-react';

export default function Skills() {
  const skills = [
    {
      icon: Code2,
      title: 'Programming',
      skills: ['Python', 'Java', 'C', 'JavaScript'],
      color: 'blue',
    },
    {
      icon: Globe,
      title: 'Web Development',
      skills: ['React', 'Node.js', 'HTML/CSS', 'TypeScript'],
      color: 'purple',
    },
    {
      icon: Database,
      title: 'Database',
      skills: ['MySQL', 'MongoDB'],
      color: 'green',
    },
    {
      icon: Palette,
      title: 'Design',
      skills: ['Tailwind', 'Bootstrap'],
      color: 'pink',
    },
  ];

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    green: 'from-green-500 to-green-600',
    pink: 'from-pink-500 to-pink-600',
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A diverse set of skills acquired through projects, coursework, and self-learning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="group perspective-1000"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:rotate-1">
                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl from-blue-500 to-purple-500"></div>

                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${colorClasses[skill.color as keyof typeof colorClasses]} mb-4 shadow-md transform group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {skill.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {skill.skills.map((item, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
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

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-center shadow-2xl transform hover:scale-105 transition-transform duration-300">
          <h3 className="text-2xl font-bold text-white mb-4">
            Always Learning, Always Growing
          </h3>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Technology evolves rapidly, and so do I. Committed to continuous learning and
            staying updated with the latest trends and best practices.
          </p>
        </div>
      </div>
    </section>
  );
}
