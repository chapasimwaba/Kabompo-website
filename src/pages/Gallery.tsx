import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Image as ImageIcon, Video, Filter } from 'lucide-react';

const Gallery = () => {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'campus', label: 'Campus' },
    { id: 'academic', label: 'Academic' },
    { id: 'sports', label: 'Sports' },
    { id: 'events', label: 'Events' },
  ];

  const images = [
    { id: 1, cat: 'campus', url: 'https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?w=800&q=80', title: 'Main Administration Block' },
    { id: 2, cat: 'academic', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80', title: 'Science Laboratory Session' },
    { id: 3, cat: 'sports', url: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?w=800&q=80', title: 'Annual Inter-House Sports' },
    { id: 4, cat: 'events', url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80', title: 'Prize Giving Day' },
    { id: 5, cat: 'campus', url: 'https://images.unsplash.com/photo-1555854817-5b2738a7516d?w=800&q=80', title: 'Modern Hostel Facilities' },
    { id: 6, cat: 'academic', url: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80', title: 'School Library' },
    { id: 7, cat: 'sports', url: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&q=80', title: 'Football Team Practice' },
    { id: 8, cat: 'events', url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80', title: 'Cultural Performance' },
  ];

  const filteredImages = filter === 'all' ? images : images.filter(img => img.cat === filter);

  return (
    <div id="gallery-page" className="pt-20">
      <section className="bg-primary py-24 text-white text-center">
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">Our Gallery</h1>
        <p className="text-xl text-blue-100 italic">Capturing moments of growth, achievement, and joy.</p>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-8 py-3 rounded-full font-bold text-sm transition-all ${filter === cat.id ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredImages.map(img => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="group relative aspect-square rounded-3xl overflow-hidden cursor-pointer"
                >
                  <img src={img.url} alt={img.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                    <span className="text-secondary text-xs font-bold uppercase tracking-widest mb-1">{img.cat}</span>
                    <h4 className="text-white font-bold leading-tight">{img.title}</h4>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="mt-20 text-center">
            <button className="btn-primary">Load More Images</button>
          </div>
        </div>
      </section>

      {/* Video section preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 mb-12">
            <Video className="text-primary" size={32} />
            <h2 className="text-3xl font-display font-bold text-primary">Video Highlights</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-video bg-gray-200 rounded-3xl relative group cursor-pointer overflow-hidden shadow-xl">
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80" className="w-full h-full object-cover opacity-80" alt="Video 1" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/40 group-hover:scale-110 transition-transform">
                  <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-2"></div>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 text-white text-lg font-bold">School Virtual Tour</div>
            </div>
            <div className="aspect-video bg-gray-200 rounded-3xl relative group cursor-pointer overflow-hidden shadow-xl">
              <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80" className="w-full h-full object-cover opacity-80" alt="Video 2" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/40 group-hover:scale-110 transition-transform">
                  <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-2"></div>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 text-white text-lg font-bold">Sports Day Highlights 2023</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
