import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, Tag, ArrowRight, Search, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const News = () => {
  const posts = [
    {
      id: 1,
      title: 'Academic Milestone: Kabompo Boarding Ranks Top in NW Province',
      excerpt: 'We are proud to announce that our Grade 12 results for the previous academic year have placed us at the summit of Northwestern Province performance charts...',
      date: 'May 18, 2024',
      author: 'Admin',
      category: 'Academics',
      image: 'https://images.unsplash.com/photo-1523050335456-c38466a066a7?w=800&q=80'
    },
    {
      id: 2,
      title: 'New State-of-the-Art Science Block Commissioned',
      excerpt: 'The Ministry of Education officially commissioned our new science complex earlier this week. The facility includes three advanced laboratories...',
      date: 'May 12, 2024',
      author: 'A. Banda',
      category: 'Academics',
      image: 'https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?w=800&q=80'
    },
    {
      id: 3,
      title: 'Kabompo Warriors Win Regional Football Championship',
      excerpt: 'Our school football team, the Kabompo Warriors, displayed incredible sportsmanship and skill to clinching the regional cup after a tense final...',
      date: 'May 05, 2024',
      author: 'Sports Dept',
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?w=800&q=80'
    },
    {
      id: 4,
      title: 'Parent-Teacher Consultative Meeting Scheduled',
      excerpt: 'Notice to all parents and guardians: The termly PTA meeting will be held on the 2nd of June at the school main hall starting 08:30 hours...',
      date: 'April 28, 2024',
      author: 'PTA Secretary',
      category: 'Announcements',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80'
    }
  ];

  return (
    <div id="news-page" className="pt-20">
      <section className="bg-primary pt-16 pb-32 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/10 -skew-x-12 translate-x-1/4"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">News & Announcements</h1>
          <p className="text-xl text-blue-100 max-w-2xl">The latest updates, stories, and information from our school community.</p>
        </div>
      </section>

      <section className="py-24 bg-white -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-12">
              {posts.map((post, idx) => (
                <motion.article 
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group grid grid-cols-1 md:grid-cols-5 gap-8 items-start"
                >
                  <div className="md:col-span-2 aspect-[4/3] rounded-3xl overflow-hidden shadow-lg">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="md:col-span-3 space-y-4">
                    <div className="flex items-center space-x-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full">{post.category}</span>
                      <span className="flex items-center"><Calendar size={14} className="mr-1" /> {post.date}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-primary group-hover:text-accent transition-colors leading-tight">
                      <Link to={`/news`}>{post.title}</Link>
                    </h2>
                    <p className="text-gray-500 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <Link to={`/news`} className="inline-flex items-center font-bold text-primary hover:text-secondary transition-colors underline-offset-4 hover:underline">
                      Read Full Article <ArrowRight size={18} className="ml-2" />
                    </Link>
                  </div>
                </motion.article>
              ))}

              <div className="pt-12 border-t flex justify-center">
                <nav className="flex items-center space-x-2">
                  <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary text-white font-bold">1</button>
                  <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 font-bold transition-colors">2</button>
                  <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 font-bold transition-colors">3</button>
                  <span className="px-2">...</span>
                  <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 font-bold transition-colors">6</button>
                </nav>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-12">
              {/* Search */}
              <div className="bg-gray-50 p-6 rounded-3xl">
                <h4 className="font-bold text-primary mb-4 flex items-center">
                  <Search size={18} className="mr-2" /> Search News
                </h4>
                <div className="relative">
                  <input type="text" placeholder="Search articles..." className="w-full p-4 pr-12 rounded-2xl border-0 focus:ring-2 focus:ring-primary text-sm" />
                  <Search className="absolute right-4 top-4 text-gray-400" size={18} />
                </div>
              </div>

              {/* Categories */}
              <div className="space-y-4">
                <h4 className="font-bold text-primary mb-6 border-l-4 border-secondary pl-3">Categories</h4>
                {['Academics', 'Sports', 'Announcements', 'Events', 'Counseling', 'Alumni'].map(cat => (
                  <a key={cat} href="#" className="flex items-center justify-between p-4 rounded-2xl hover:bg-primary hover:text-white transition-all group">
                    <span className="font-bold text-sm text-gray-500 group-hover:text-white">{cat}</span>
                    <TrendingUp size={14} className="opacity-30 group-hover:opacity-100" />
                  </a>
                ))}
              </div>

              {/* Trending Posts */}
              <div>
                <h4 className="font-bold text-primary mb-6 border-l-4 border-secondary pl-3">Trending</h4>
                <div className="space-y-6">
                  {[1, 2, 3].map(i => (
                    <a key={i} href="#" className="flex gap-4 group">
                      <div className="w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-gray-200">
                        <img src={`https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?w=200&q=80`} alt="Trend" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-primary leading-snug group-hover:text-accent line-clamp-2">Importance of STEM in Modern Zambia</h5>
                        <span className="text-[10px] text-gray-400 font-bold uppercase">1.2k Views</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Notice Board */}
              <div className="bg-accent/10 p-6 rounded-3xl border-2 border-accent/20 border-dashed">
                <h4 className="font-bold text-accent mb-4">Notice Board</h4>
                <ul className="space-y-3 text-xs font-medium text-gray-600">
                  <li className="flex items-start"><ArrowRight size={12} className="mr-2 mt-1 shrink-0" /> Term 2 Begins - Jan 20th</li>
                  <li className="flex items-start"><ArrowRight size={12} className="mr-2 mt-1 shrink-0" /> Mock Exams - June 10th</li>
                  <li className="flex items-start"><ArrowRight size={12} className="mr-2 mt-1 shrink-0" /> Science Fair - Aug 15th</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;
