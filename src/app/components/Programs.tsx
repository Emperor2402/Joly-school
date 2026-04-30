import { Baby, Blocks, BookOpen, GraduationCap } from 'lucide-react';
import { Card } from './ui/card';

const programs = [
  {
    icon: Baby,
    title: 'Creche',
    description: 'A nurturing environment for our youngest learners, focusing on early childhood development and foundational skills.',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Blocks,
    title: 'Nursery',
    description: 'Playful learning experiences that build social skills, creativity, and prepare children for formal education.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: BookOpen,
    title: 'Primary (Grade 1-6)',
    description: 'Comprehensive curriculum following Western standards, building strong academic foundations and critical thinking skills.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: GraduationCap,
    title: 'Junior & Senior Secondary',
    description: 'Advanced studies preparing students for higher education and successful careers through rigorous academic programs.',
    color: 'from-yellow-500 to-orange-500',
  },
];

export function Programs() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl text-purple-900 mb-4">
              Our Programs
            </h2>
            <p className="text-xl text-gray-700">
              Comprehensive education from Creche to Senior Secondary School
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programs.map((program, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all hover:-translate-y-1">
                <div className={`w-16 h-16 bg-gradient-to-br ${program.color} rounded-xl flex items-center justify-center mb-4`}>
                  <program.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl mb-3 text-purple-900">{program.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{program.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
