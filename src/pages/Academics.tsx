import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, FlaskConical, Monitor, BookOpen, Calculator, Languages, Palette, Music } from 'lucide-react';

const Academics = () => {
  const departments = [
    { title: 'Natural Sciences', icon: FlaskConical, subjects: ['Biology', 'Physics', 'Chemistry', 'Agriculture Science'], color: 'bg-blue-500' },
    { title: 'Mathematics', icon: Calculator, subjects: ['Mathematics', 'Additional Mathematics'], color: 'bg-purple-500' },
    { title: 'Information Technology', icon: Monitor, subjects: ['Computer Studies', 'ICT Literacy'], color: 'bg-emerald-500' },
    { title: 'Languages', icon: Languages, subjects: ['English', 'Silozi', 'Luvale', 'Lunda'], color: 'bg-orange-500' },
    { title: 'Social Sciences', icon: BookOpen, subjects: ['History', 'Geography', 'Civic Education', 'Religious Education'], color: 'bg-red-500' },
    { title: 'Arts & Design', icon: Palette, subjects: ['Art & Design', 'Home Economics', 'Musical Arts'], color: 'bg-pink-500' },
  ];

  return (
    <div id="academics-page" className="pt-20">
      {/* Header */}
      <section className="relative py-24 bg-primary text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Academic Excellence</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto font-light">
            Empowering minds through a rigorous, inclusive, and future-ready curriculum designed for success.
          </p>
        </div>
      </section>

      {/* Curriculum Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-8 underline decoration-secondary decoration-4 underline-offset-8">Our Curriculum</h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Kabompo Boarding Secondary School follows the Zambia National Education Curriculum as prescribed by the Ministry of Education. Our approach integrates traditional classroom learning with practical, hands-on experiences.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                  <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-primary">
                    <h4 className="font-bold text-primary mb-2">Junior Secondary</h4>
                    <p className="text-sm">Grades 8 and 9 focus on foundational skills in core subjects, preparing students for the JSSLE.</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-accent">
                    <h4 className="font-bold text-primary mb-2">Senior Secondary</h4>
                    <p className="text-sm">Grades 10 through 12 offer specialized pathways in Sciences, Arts, and Business studies.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" alt="Learning" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">Academic Departments</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Specialized faculties dedicated to delivering top-tier educational experiences.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col h-full"
              >
                <div className={`w-14 h-14 ${dept.color} text-white rounded-2xl flex items-center justify-center mb-6`}>
                  <dept.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-6">{dept.title}</h3>
                <ul className="space-y-3 flex-grow">
                  {dept.subjects.map((sub, j) => (
                    <li key={j} className="flex items-center text-gray-500 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary mr-3"></div>
                      {sub}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">Learning Environment</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Modern infrastructure designed to support academic and practical mastery.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Science Labs', desc: 'Fully equipped for Physics, Chemistry, and Biology.', img: 'https://images.unsplash.com/photo-1532187878418-9710599cd50e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
              { name: 'Computer Lab', desc: 'High-speed internet and modern workstations.', img: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
              { name: 'School Library', desc: 'A vast collection of academic textbooks and journals.', img: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
              { name: 'Technical Workshop', desc: 'Hands-on learning for vocational and technical skills.', img: 'https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
            ].map((facility, idx) => (
              <div key={idx} className="rounded-3xl overflow-hidden group shadow-lg">
                <div className="h-48 overflow-hidden">
                  <img src={facility.img} alt={facility.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                </div>
                <div className="p-6 bg-white">
                  <h4 className="font-bold text-primary mb-2">{facility.name}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{facility.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
