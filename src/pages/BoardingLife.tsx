import React from 'react';
import { motion } from 'motion/react';
import { Heart, Coffee, Shield, Activity, Book, Music, Users, Sun } from 'lucide-react';

const BoardingLife = () => {
  return (
    <div id="boarding-page" className="pt-20">
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1555854817-5b2738a7516d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')` }}></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">Boarding Life</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">A home away from home where character is built and friendships are forged.</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold text-primary mb-6">Our Residential Community</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Management of boarding at Kabompo Boarding Secondary School is designed to ensure students' safety, comfort, and academic focus. We provide separate hostels for boys and girls, each managed by dedicated house parents.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: 'Secure Hostels', icon: Shield, desc: '24/7 security and controlled access.' },
                  { title: 'Balanced Meals', icon: Coffee, desc: 'Three nutritious meals served daily.' },
                  { title: 'Study Routine', icon: Book, desc: 'Structured prep time every evening.' },
                  { title: 'Guided Wellness', icon: Heart, desc: 'On-campus health center and counseling.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col p-6 bg-gray-50 rounded-2xl">
                    <item.icon className="text-primary mb-4" size={24} />
                    <h4 className="font-bold text-primary mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1563200029-2475dc85724c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Dining" className="rounded-2xl shadow-lg" />
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Study" className="rounded-2xl shadow-lg translate-y-8" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-primary text-center mb-16">A Day in the Life</h2>
          <div className="relative border-l-2 border-primary/20 ml-4 md:ml-0 md:border-l-0 md:flex md:justify-between space-y-12 md:space-y-0">
            {[
              { time: '05:30 AM', activity: 'Morning Wakeup & Prayers', icon: Sun },
              { time: '07:30 AM', activity: 'Morning Assembly', icon: Users },
              { time: '02:00 PM', activity: 'Clubs & Sports', icon: Activity },
              { time: '07:00 PM', activity: 'Supper & Social Time', icon: Coffee },
              { time: '08:00 PM', activity: 'Evening Prep (Study)', icon: Book },
            ].map((item, idx) => (
              <div key={idx} className="relative md:text-center px-8">
                <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary z-10"></div>
                <div className="md:pt-10">
                  <div className="inline-flex p-3 bg-white shadow-md rounded-xl text-primary mb-4">
                    <item.icon size={24} />
                  </div>
                  <h4 className="font-bold text-primary">{item.time}</h4>
                  <p className="text-sm text-gray-500">{item.activity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-primary text-center mb-16">Extracurricular Activities</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Football', 'Netball', 'Chess Club', 'Debate Society', 'Red Cross', 'JETs Club', 'Scripture Union', 'Drama & Music'].map((item, idx) => (
              <div key={idx} className="p-6 bg-primary/5 rounded-2xl text-center text-primary font-bold hover:bg-primary hover:text-white transition-all cursor-default">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BoardingLife;
