import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  GraduationCap, 
  Users, 
  Trophy, 
  BookOpen, 
  FlaskConical, 
  Monitor, 
  Palette,
  Heart,
  ChevronRight,
  Play
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const stats = [
    { label: 'Students', value: '850+', icon: Users },
    { label: 'Pass Rate', value: '98%', icon: Trophy },
    { label: 'Teachers', value: '45+', icon: GraduationCap },
    { label: 'Programs', value: '12+', icon: BookOpen },
  ];

  const features = [
    { title: 'Academic Excellence', description: 'Consistently high performance in ECZ examinations with standard-setting results.', icon: GraduationCap },
    { title: 'STEM Education', description: 'Advanced science labs and mathematics programs preparing future innovators.', icon: FlaskConical },
    { title: 'ICT Integration', description: 'Modern computer labs and digital literacy programs for the 21st century.', icon: Monitor },
    { title: 'Boarding Facilities', description: 'Secure, modern hostels providing a nurturing home away from home.', icon: Heart },
  ];

  const news = [
    { date: 'May 15, 2024', title: 'Grade 12 Graduation Ceremony Announced', category: 'Events' },
    { date: 'May 10, 2024', title: 'Inter-School Sports Competition Victory', category: 'Sports' },
    { date: 'May 05, 2024', title: 'New Science Laboratory Commissioned', category: 'Academics' },
  ];

  return (
    <div id="home-page" className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Placeholder with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-10000 hover:scale-110"
          style={{ 
            backgroundImage: `linear-gradient(rgba(11, 61, 145, 0.7), rgba(5, 28, 61, 0.9)), url('https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')` 
          }}
        ></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-[0.3em] bg-secondary text-primary rounded-full">
              Established Excellence
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
              Shaping Zambia’s Future <br />
              <span className="text-secondary">Through Excellence</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
              Kabompo Boarding Secondary School remains a beacon of academic brilliance, discipline, and holistic development in Northwestern Province.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/admissions" className="btn-secondary w-full sm:w-auto px-8 py-4 text-lg">
                Admission Open
              </Link>
              <Link to="/about" className="group flex items-center space-x-2 text-white font-medium hover:text-secondary transition-colors">
                <span>Discover More</span>
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-2" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-gray-50 text-primary mb-4 transition-colors group-hover:bg-primary group-hover:text-white">
                  <stat.icon size={32} />
                </div>
                <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm uppercase tracking-wider text-gray-500 font-semibold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">Why Choose Kabompo?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Providing a comprehensive educational experience that balances academic rigour with character building.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-all hover:shadow-xl group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mb-6 transition-colors group-hover:bg-primary group-hover:text-white">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal Welcome Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="Principal" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-secondary p-8 rounded-3xl shadow-xl hidden md:block">
                <blockquote className="text-primary font-display font-bold text-xl italic max-w-[240px]">
                  "We don't just teach subjects; we inspire leaders of tomorrow."
                </blockquote>
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="space-y-4">
                <span className="text-primary font-bold uppercase tracking-widest text-sm">Welcome Message</span>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-primary leading-tight">Word From Our Principal</h2>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                On behalf of the staff and students of Kabompo Boarding Secondary School, it is my pleasure to welcome you to our community. For over three decades, we have been dedicated to providing a nurturing environment where academic excellence goes hand-in-hand with discipline and spiritual growth.
              </p>
              <p className="text-gray-600 leading-relaxed">
                As one of the leading schools in Northwestern Province, we pride ourselves on our state-of-the-art facilities, dedicated faculty, and a curriculum that prepares our learners for the challenges of a globalized world.
              </p>
              <div className="pt-6">
                <div className="font-display font-bold text-xl text-primary">Dr. Mwaba Chapa</div>
                <div className="text-gray-500 font-medium">School Principal, Kabompo Boarding Secondary</div>
              </div>
              <Link to="/about" className="btn-primary inline-flex items-center">
                Read Full Welcome <ChevronRight size={20} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Boarding Life Preview */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-wood.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Boarding Life Experience</h2>
              <p className="text-blue-200 text-lg">Our hostels offer more than just a place to sleep. They are communities where lifelong friendships are built and independence is nurtured.</p>
            </div>
            <Link to="/boarding" className="text-secondary font-bold flex items-center hover:underline group">
              Explore Hostels <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1555854817-5b2738a7516d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Hostel" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex items-end p-6">
                <div>
                  <h4 className="font-bold text-xl mb-1">Modern Dormitories</h4>
                  <p className="text-sm text-blue-200">Safe, clean, and spacious accommodation.</p>
                </div>
              </div>
            </div>
            <div className="aspect-[4/5] rounded-3xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1563200029-2475dc85724c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Dining" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex items-end p-6">
                <div>
                  <h4 className="font-bold text-xl mb-1">Nutritious Dining</h4>
                  <p className="text-sm text-blue-200">Balanced meals prepared with high hygiene standards.</p>
                </div>
              </div>
            </div>
            <div className="aspect-[4/5] rounded-3xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Social" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex items-end p-6">
                <div>
                  <h4 className="font-bold text-xl mb-1">Collaborative Study</h4>
                  <p className="text-sm text-blue-200">Shared learning environments for mutual success.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">Latest From Kabompo</h2>
            <Link to="/news" className="btn-primary text-sm px-6 py-2">View All News</Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {news.map((item, idx) => (
              <Link key={idx} to="/news" className="group">
                <div className="relative aspect-video rounded-3xl overflow-hidden mb-6">
                  <div className="absolute top-4 left-4 z-10 px-3 py-1 text-xs font-bold bg-secondary text-primary rounded-full">
                    {item.category}
                  </div>
                  <img 
                    src={`https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80`} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="text-gray-400 text-sm font-medium">{item.date}</span>
                <h3 className="text-xl font-bold text-primary mt-2 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-primary">
          <h2 className="text-3xl md:text-6xl font-display font-bold mb-8">Ready to Join Our Community?</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto font-medium opacity-80">
            Admissions for the upcoming academic year are now open. Secure a place at one of Zambia's finest boarding institutions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/admissions" className="btn-primary px-12 py-5 text-xl font-bold shadow-lg shadow-primary/20">
              Apply For Admission
            </Link>
            <a href="#" className="flex items-center space-x-2 font-bold hover:underline">
              <span>Download Prospectus</span>
              <BookOpen size={20} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
