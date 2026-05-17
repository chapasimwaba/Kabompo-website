import React from 'react';
import { motion } from 'motion/react';
import { History, Target, Eye, ShieldCheck, Award, Users } from 'lucide-react';

const About = () => {
  const values = [
    { title: 'Excellence', description: 'Striving for the highest standards in everything we do.', icon: Award },
    { title: 'Discipline', description: 'Fostering self-control and respect for rules and others.', icon: ShieldCheck },
    { title: 'Innovation', description: 'Embracing new ideas and technologies in education.', icon: Target },
    { title: 'Community', description: 'Building a strong, supportive network of learners and staff.', icon: Users },
  ];

  return (
    <div id="about-page" className="pt-20">
      {/* Page Header */}
      <section className="relative py-24 bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            About Our School
          </motion.h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto font-light">
            A legacy of excellence since 1982, dedicated to nurturing the next generation of Zambian leaders.
          </p>
        </div>
      </section>

      {/* History Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 bg-primary/5 text-primary rounded-full font-bold text-sm">
                <History size={18} className="mr-2" /> Our Heritage
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">Decades of Educational Brilliance</h2>
              <p className="text-gray-600 leading-relaxed italic border-l-4 border-secondary pl-6 text-lg">
                "Kabompo Boarding Secondary School was established with a clear mandate: to provide top-tier education to the children of the Northwestern Province and beyond."
              </p>
              <p className="text-gray-600 leading-relaxed">
                Founded in 1982, the school started as a modest local institution but quickly gained a reputation for its strict discipline and academic rigour. Over the years, it has transformed into a premier boarding facility, attracting students from all ten provinces of Zambia.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we stand as a model for STEM education and character development, having produced thousands of professionals including doctors, engineers, and public servants who are contributing to the nation's growth.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-lg transform translate-y-8">
                <img src="https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="History 1" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
                <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="History 2" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center mb-8 shadow-xl shadow-primary/20">
                <Eye size={40} />
              </div>
              <h3 className="text-3xl font-display font-bold text-primary mb-6">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To be a world-class center of educational excellence that produces globally competitive, innovative, and ethically grounded leaders for the transformation of society.
              </p>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-secondary text-primary rounded-full flex items-center justify-center mb-8 shadow-xl shadow-secondary/20">
                <Target size={40} />
              </div>
              <h3 className="text-3xl font-display font-bold text-primary mb-6">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To provide a high-quality, holistic education through rigorous academic programs, character building, and innovative teaching that empowers every learner to reach their full potential.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">The guiding principles that shape our school culture and student life.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div key={i} className="text-center p-8 rounded-3xl bg-gray-50 hover:bg-primary hover:text-white transition-all duration-300 group">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white text-primary mb-6 shadow-sm group-hover:bg-white/10 group-hover:text-white">
                  <v.icon size={32} />
                </div>
                <h4 className="text-xl font-bold mb-3">{v.title}</h4>
                <p className="text-sm opacity-80">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Anthem */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12">Our School Anthem</h2>
          <div className="space-y-8 text-xl font-light italic leading-relaxed text-blue-100">
            <p>
              "Oh Kabompo Boarding, our beacon of light,<br />
              In the heart of the North, you shine so bright.<br />
              With wisdom and courage, we stand as one,<br />
              Until our mission on earth is done."
            </p>
            <p>
              "Excellence, discipline, our motto we hold,<br />
              Nurturing spirits, both brave and bold.<br />
              God bless our school, God bless our land,<br />
              Forever united, together we stand."
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
