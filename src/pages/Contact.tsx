import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, GraduationCap } from 'lucide-react';

const Contact = () => {
  return (
    <div id="contact-page" className="pt-20">
      <section className="bg-primary py-24 text-white text-center">
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">Get In Touch</h1>
        <p className="text-xl text-blue-100 max-w-2xl mx-auto">We're here to answer your questions and provide support.</p>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-gray-50 p-10 rounded-3xl space-y-10">
                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-white rounded-2xl text-primary shadow-sm">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Our Location</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      Kabompo-Zambezi Road,<br />
                      Kabompo District,<br />
                      Northwestern Province, Zambia
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-white rounded-2xl text-primary shadow-sm">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Call Us</h4>
                    <p className="text-sm text-gray-500 font-medium">Main Office: +260 977 123456</p>
                    <p className="text-sm text-gray-500 font-medium">Bursar: +260 966 654321</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-white rounded-2xl text-primary shadow-sm">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Email Us</h4>
                    <p className="text-sm text-gray-500 font-medium">info@kabomposecondary.edu.zm</p>
                    <p className="text-sm text-gray-500 font-medium">admissions@kabomposecondary.edu.zm</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-white rounded-2xl text-primary shadow-sm">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Office Hours</h4>
                    <p className="text-sm text-gray-500">Mon - Fri: 08:00 - 16:30</p>
                    <p className="text-sm text-gray-500">Sat: 09:00 - 12:00 (Admissions only)</p>
                  </div>
                </div>
              </div>

              {/* Social and WhatsApp */}
              <a href="https://wa.me/260977123456" className="flex items-center justify-between p-6 bg-green-500 text-white rounded-3xl hover:bg-green-600 transition-all group">
                <div className="flex items-center">
                  <MessageSquare size={32} className="mr-4" />
                  <div>
                    <h5 className="font-bold">Chat on WhatsApp</h5>
                    <p className="text-xs opacity-80">Quick responses for parents</p>
                  </div>
                </div>
                <Send size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100">
              <h2 className="text-3xl font-display font-bold text-primary mb-8">Send Us a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Full Name</label>
                    <input type="text" className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary" placeholder="Enter your name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Email Address</label>
                    <input type="email" className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary" placeholder="email@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Subject</label>
                  <select className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary">
                    <option>General Inquiry</option>
                    <option>Admissions Question</option>
                    <option>Staff Recruitment</option>
                    <option>Bursary/Fees Information</option>
                    <option>Alumni Engagement</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Message</label>
                  <textarea rows={6} className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" className="btn-primary w-full py-5 text-lg font-bold flex items-center justify-center">
                  Submit Message <Send size={20} className="ml-3" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section Concept */}
      <section className="h-[500px] w-full bg-gray-100 relative">
        <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
          <div className="text-center space-y-4">
            <MapPin size={64} className="text-primary mx-auto opacity-20" />
            <p className="text-gray-400 font-bold uppercase tracking-widest">Interactive Campus Map Coming Soon</p>
          </div>
        </div>
        {/* Placeholder for map overlay */}
        <div className="absolute bottom-10 left-10 p-6 bg-white rounded-2xl shadow-xl border border-gray-100 max-w-xs">
          <div className="flex items-center space-x-3 mb-4">
             <div className="p-2 bg-primary text-white rounded-lg">
                <GraduationCap size={20} />
             </div>
             <span className="font-bold text-primary">Our Campus</span>
          </div>
          <p className="text-xs text-gray-500">Visit us Monday to Friday for a guided tour of our facilities and classrooms.</p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
