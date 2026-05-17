import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Linkedin, GraduationCap, Users } from 'lucide-react';

const Staff = () => {
  const [filter, setFilter] = useState('all');

  const staff = [
    { id: 1, name: 'Dr. Mwaba Chapa', role: 'Principal', dept: 'Leadership', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', bio: 'PhD in Educational Leadership with 20 years experience.' },
    { id: 2, name: 'Mrs. Grace Kalaba', role: 'Vice Principal', dept: 'Leadership', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80', bio: 'Expert in curriculum development and student discipline.' },
    { id: 3, name: 'Mr. Peter Banda', role: 'Head of Department', dept: 'Sciences', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80', bio: 'Senior Physics and Mathematics educator.' },
    { id: 4, name: 'Ms. Sarah Phiri', role: 'Senior Teacher', dept: 'Languages', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80', bio: 'Passionate about English Literature and Creative Writing.' },
    { id: 5, name: 'Mr. Kelvin Mumba', role: 'Coach & PE Head', dept: 'Sports', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80', bio: 'Former professional player dedicated to youth athletics.' },
    { id: 6, name: 'Mrs. Janet Lungu', role: 'Senior Teacher', dept: 'Social Sciences', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80', bio: 'Civic Education specialist and Debate Society patron.' },
    { id: 7, name: 'Mr. David Zulu', role: 'ICT Coordinator', dept: 'Sciences', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80', bio: 'Bridging the digital divide through tech-focused learning.' },
    { id: 8, name: 'Ms. Alice Mutale', role: 'Guidance Counselor', dept: 'Leadership', image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&q=80', bio: 'Dedicated to student mental health and career guidance.' },
  ];

  const filteredStaff = filter === 'all' ? staff : staff.filter(s => s.dept === filter);

  return (
    <div id="staff-page" className="pt-20">
      <section className="bg-primary py-24 text-white text-center">
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Our Faculty & Staff</h1>
        <p className="text-xl text-blue-100 max-w-2xl mx-auto">Meet the dedicated professionals shaping the minds of tomorrow.</p>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {['all', 'Leadership', 'Sciences', 'Languages', 'Social Sciences', 'Sports'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${filter === f ? 'bg-secondary text-primary shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredStaff.map(member => (
              <motion.div 
                key={member.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group"
              >
                <div className="aspect-[4/5] relative">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                    <button className="p-3 bg-white text-primary rounded-full hover:bg-secondary transition-colors shadow-lg"><Mail size={20} /></button>
                    <button className="p-3 bg-white text-primary rounded-full hover:bg-secondary transition-colors shadow-lg"><Linkedin size={20} /></button>
                  </div>
                </div>
                <div className="p-8 text-center">
                  <span className="text-secondary text-[10px] uppercase tracking-[0.2em] font-bold mb-2 block">{member.role}</span>
                  <h3 className="text-xl font-display font-bold text-primary mb-2">{member.name}</h3>
                  <div className="flex items-center justify-center space-x-2 text-gray-400 text-xs font-medium mb-4">
                    <Users size={14} /> <span>{member.dept} Department</span>
                  </div>
                  <p className="text-gray-500 text-xs italic leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership message section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-white rounded-3xl p-12 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">Committed to Excellence</h2>
                <p className="text-lg text-blue-100 leading-relaxed font-light">
                  Our teaching staff comprises over 45 highly qualified educators, with over 30% holding master's degrees in their respective fields. We maintain a teacher-student ratio of 1:19 for personalized attention.
                </p>
                <div className="mt-10 flex gap-12">
                  <div>
                    <div className="text-4xl font-display font-bold text-secondary">45+</div>
                    <div className="text-sm font-bold uppercase tracking-widest opacity-60">Faculty</div>
                  </div>
                  <div>
                    <div className="text-4xl font-display font-bold text-secondary">15+</div>
                    <div className="text-sm font-bold uppercase tracking-widest opacity-60">Admin Staff</div>
                  </div>
                  <div>
                    <div className="text-4xl font-display font-bold text-secondary">100%</div>
                    <div className="text-sm font-bold uppercase tracking-widest opacity-60">Qualified</div>
                  </div>
                </div>
              </div>
              <div className="aspect-video bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                <div className="text-center">
                  <GraduationCap size={64} className="text-secondary mx-auto mb-4" />
                  <p className="font-bold text-sm">Join Our Academic Faculty</p>
                  <a href="#" className="text-secondary text-xs hover:underline block mt-2">View Open Positions</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Staff;
