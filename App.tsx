
import React, { useState, useEffect } from 'react';
import { 
  Users, Calendar, Newspaper, Info, Mail, LogIn, 
  Menu, X, Search, Filter, Facebook, Twitter, 
  Linkedin, Instagram, MapPin, Phone, ArrowRight,
  TrendingUp, Award, Globe
} from 'lucide-react';
import { MOCK_ALUMNI, MOCK_EVENTS, MOCK_NEWS, MOCK_MILESTONES } from './data';
import { Alumni, Event, NewsItem } from './types';

// Simple Router Hook
const usePage = () => {
  const [page, setPage] = useState('home');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);
  return [page, setPage] as const;
};

const App: React.FC = () => {
  const [activePage, setPage] = usePage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedAlumni, setSelectedAlumni] = useState<Alumni | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navigate = (page: string) => {
    setPage(page);
    closeMenu();
  };

  // Components
  const Navbar = () => (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => navigate('home')}>
            <div className="um-maroon w-12 h-12 rounded-full flex items-center justify-center mr-3">
              <span className="text-white font-bold text-xl">UM</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-um-maroon leading-none">University of Mindanao</h1>
              <p className="text-xs text-gray-500 tracking-widest font-semibold uppercase">Alumni Network</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            {['Home', 'About', 'Directory', 'Events', 'News', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => navigate(item.toLowerCase())}
                className={`text-sm font-medium hover:text-um-maroon transition-colors ${activePage === item.toLowerCase() ? 'text-um-maroon border-b-2 border-um-maroon' : 'text-gray-600'}`}
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => navigate('login')}
              className="um-maroon text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-red-900 transition-all shadow-md"
            >
              {isLoggedIn ? 'Profile' : 'Login / Register'}
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-gray-600 focus:outline-none">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-6 space-y-4 absolute w-full shadow-xl">
          {['Home', 'About', 'Directory', 'Events', 'News', 'Contact'].map((item) => (
            <button 
              key={item}
              onClick={() => navigate(item.toLowerCase())}
              className="block w-full text-left text-gray-600 font-medium py-2"
            >
              {item}
            </button>
          ))}
          <button 
            onClick={() => navigate('login')}
            className="w-full um-maroon text-white py-3 rounded-lg font-bold"
          >
            {isLoggedIn ? 'Profile' : 'Login / Register'}
          </button>
        </div>
      )}
    </nav>
  );

  const Footer = () => (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center mb-6">
            <div className="um-gold w-10 h-10 rounded-full flex items-center justify-center mr-3">
              <span className="text-black font-bold text-lg">UM</span>
            </div>
            <span className="text-xl font-bold">UM Alumni</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Dedicated to fostering a lifelong connection between the University of Mindanao and its global alumni community.
          </p>
          <div className="flex space-x-4">
            <Facebook className="text-gray-400 hover:text-um-gold cursor-pointer" size={20} />
            <Twitter className="text-gray-400 hover:text-um-gold cursor-pointer" size={20} />
            <Instagram className="text-gray-400 hover:text-um-gold cursor-pointer" size={20} />
            <Linkedin className="text-gray-400 hover:text-um-gold cursor-pointer" size={20} />
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-bold mb-6 border-b border-gray-700 pb-2">Quick Links</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li className="hover:text-um-gold cursor-pointer" onClick={() => navigate('about')}>About Us</li>
            <li className="hover:text-um-gold cursor-pointer" onClick={() => navigate('directory')}>Alumni Directory</li>
            <li className="hover:text-um-gold cursor-pointer" onClick={() => navigate('events')}>Upcoming Events</li>
            <li className="hover:text-um-gold cursor-pointer" onClick={() => navigate('news')}>News & Stories</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-6 border-b border-gray-700 pb-2">Contact Us</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-start">
              <MapPin className="mr-3 text-um-gold shrink-0" size={18} />
              <span>Matina Campus, Davao City, Philippines 8000</span>
            </li>
            <li className="flex items-center">
              <Phone className="mr-3 text-um-gold" size={18} />
              <span>+63 (082) 297-7024</span>
            </li>
            <li className="flex items-center">
              <Mail className="mr-3 text-um-gold" size={18} />
              <span>alumni@umindanao.edu.ph</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-6 border-b border-gray-700 pb-2">Newsletter</h3>
          <p className="text-gray-400 text-xs mb-4">Stay updated with the latest from your alma mater.</p>
          <div className="flex">
            <input type="email" placeholder="Your Email" className="bg-gray-800 text-white px-4 py-2 rounded-l w-full focus:outline-none focus:ring-1 focus:ring-um-gold" />
            <button className="um-gold text-black px-4 py-2 rounded-r font-bold hover:bg-yellow-400">Join</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
        <p>&copy; {new Date().getFullYear()} University of Mindanao. All Rights Reserved. Designed with pride.</p>
      </div>
    </footer>
  );

  const HomeCounter = ({ target, label, icon: Icon }: { target: number, label: string, icon: any }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
      let start = 0;
      const duration = 2000;
      const increment = Math.ceil(target / (duration / 16));
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 16);
      return () => clearInterval(timer);
    }, [target]);
    
    return (
      <div className="text-center p-8 rounded-2xl bg-white shadow-lg border-b-4 border-um-gold hover:-translate-y-2 transition-transform">
        <div className="inline-flex items-center justify-center p-4 rounded-full bg-red-50 text-um-maroon mb-4">
          <Icon size={32} />
        </div>
        <h4 className="text-4xl font-bold text-um-maroon mb-2">{count.toLocaleString()}+</h4>
        <p className="text-gray-600 font-medium">{label}</p>
      </div>
    );
  };

  const HomePage = () => (
    <div>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e087563ef3f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
            alt="Campus" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-2xl">
            <span className="inline-block bg-um-gold text-black px-4 py-1 rounded-full text-xs font-bold mb-4 animate-bounce">
              WELCOME ALUMNI
            </span>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Mindanao’s Pride, <span className="text-um-gold">Forever Connected.</span>
            </h2>
            <p className="text-xl mb-10 text-gray-200 leading-relaxed">
              Relive your memories, celebrate your achievements, and strengthen your ties with the UM community. Together, we continue the legacy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate('directory')}
                className="um-gold text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-all flex items-center justify-center"
              >
                Join the Network <ArrowRight className="ml-2" size={20} />
              </button>
              <button 
                onClick={() => navigate('events')}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-black transition-all"
              >
                Upcoming Reunions
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <HomeCounter target={150000} label="Global Alumni" icon={Users} />
            <HomeCounter target={45} label="Alumni Chapters" icon={Globe} />
            <HomeCounter target={120} label="Annual Events" icon={Calendar} />
            <HomeCounter target={98} label="Success Rate" icon={TrendingUp} />
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-um-maroon">Upcoming Events</h2>
              <div className="h-1.5 w-24 um-gold mt-2 rounded-full"></div>
            </div>
            <button onClick={() => navigate('events')} className="text-um-maroon font-bold hover:underline flex items-center">
              View All Events <ArrowRight className="ml-1" size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {MOCK_EVENTS.filter(e => !e.isPast).slice(0, 3).map(event => (
              <div key={event.id} className="bg-white rounded-2xl overflow-hidden shadow-xl group cursor-pointer hover:shadow-2xl transition-all">
                <div className="relative h-56">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 um-maroon text-white px-3 py-1 rounded-md text-sm font-bold">
                    {event.type}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center text-gray-500 text-sm mb-3">
                    <Calendar size={16} className="mr-2" /> {new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-um-maroon transition-colors">{event.title}</h3>
                  <p className="text-gray-600 text-sm mb-6 line-clamp-2">{event.description}</p>
                  <button onClick={() => alert("Registration coming soon")} className="w-full border border-um-maroon text-um-maroon py-3 rounded-xl font-bold hover:bg-um-maroon hover:text-white transition-all">
                    Register Interest
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-24 bg-red-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-24 opacity-10 pointer-events-none">
          <Users size={300} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-um-gold">Alumni Stories</h2>
              <p className="text-gray-300 mt-2">Latest news and highlights from our community.</p>
            </div>
            <button onClick={() => navigate('news')} className="text-um-gold font-bold hover:underline flex items-center">
              Read More Stories <ArrowRight className="ml-1" size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {MOCK_NEWS.slice(0, 2).map(item => (
              <div key={item.id} className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 flex flex-col md:flex-row gap-8 hover:bg-white/20 transition-all border border-white/10">
                <div className="w-full md:w-1/3 h-48 rounded-2xl overflow-hidden shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="text-xs font-bold text-um-gold uppercase tracking-tighter">{item.category}</span>
                  <h3 className="text-2xl font-bold mt-2 mb-4 leading-tight">{item.title}</h3>
                  <p className="text-gray-300 text-sm mb-6">{item.summary}</p>
                  <button 
                    onClick={() => {setSelectedNews(item)}}
                    className="flex items-center text-um-gold font-bold hover:translate-x-2 transition-transform"
                  >
                    Read Full Story <ArrowRight className="ml-2" size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="um-maroon rounded-3xl p-12 text-center text-white relative shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-black opacity-10"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 italic">"Once a UMian, Always a UMian."</h2>
              <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
                Update your details today and don't miss out on invitations, job opportunities, and alumni benefits.
              </p>
              <button 
                onClick={() => navigate('login')}
                className="um-gold text-black px-10 py-4 rounded-xl font-bold text-lg hover:bg-yellow-400 transition-all"
              >
                Update Your Profile Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const AboutPage = () => (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-20">
          <h2 className="text-5xl font-bold text-um-maroon mb-4">Our Legacy</h2>
          <div className="h-1.5 w-24 um-gold mx-auto rounded-full"></div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-6">History & Mission</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Founded in 1946, the University of Mindanao has grown from a small college to one of the most respected institutions in the Philippines. Our Alumni Association serves as a bridge connecting thousands of graduates across the globe.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border-l-4 border-um-maroon">
                <div className="text-um-maroon"><Award size={32} /></div>
                <div>
                  <h4 className="font-bold text-lg">Mission</h4>
                  <p className="text-gray-500 text-sm">To foster lifelong relationships among alumni and provide meaningful engagement opportunities that support the University's mission.</p>
                </div>
              </div>
              <div className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border-l-4 border-um-gold">
                <div className="text-um-gold"><Globe size={32} /></div>
                <div>
                  <h4 className="font-bold text-lg">Vision</h4>
                  <p className="text-gray-500 text-sm">A globally connected community of UM alumni excelling in their fields and contributing to social transformation.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
            <img src="https://images.unsplash.com/photo-1523050335392-93851179ae22?w=800&h=1000&fit=crop" alt="UM Campus" />
          </div>
        </div>

        {/* Timeline */}
        <section className="py-16">
          <h3 className="text-3xl font-bold text-center text-um-maroon mb-16">Institutional Milestones</h3>
          <div className="relative border-l-4 border-um-maroon ml-4 md:ml-0 md:flex md:border-l-0 md:border-t-4 md:pt-12 md:space-x-8">
            {MOCK_MILESTONES.map((m, idx) => (
              <div key={idx} className="relative pl-8 md:pl-0 mb-12 md:mb-0 md:w-1/4">
                <div className="absolute -left-[22px] md:left-1/2 md:-translate-x-1/2 md:-top-[58px] w-10 h-10 um-maroon border-4 border-white rounded-full flex items-center justify-center text-white z-10">
                  <div className="w-2 h-2 bg-um-gold rounded-full"></div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-um-gold transition-colors">
                  <span className="text-um-maroon font-black text-2xl">{m.year}</span>
                  <h4 className="font-bold text-lg my-2">{m.title}</h4>
                  <p className="text-gray-500 text-sm">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );

  const DirectoryPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCourse, setFilterCourse] = useState('');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const filtered = MOCK_ALUMNI.filter(a => 
      (a.name.toLowerCase().includes(searchTerm.toLowerCase()) || a.company.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterCourse === '' || a.course.includes(filterCourse))
    );

    return (
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
            <div>
              <h2 className="text-4xl font-bold text-um-maroon">Alumni Directory</h2>
              <p className="text-gray-500">Find and connect with your former classmates.</p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-um-maroon text-white' : 'bg-gray-200 text-gray-600'}`}
              >
                <Users size={20} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-um-maroon text-white' : 'bg-gray-200 text-gray-600'}`}
              >
                <Filter size={20} />
              </button>
            </div>
          </header>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Search by name, company..." 
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-um-maroon/20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-4 top-3.5 text-gray-400" size={20} />
              <select 
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-um-maroon/20 appearance-none"
                value={filterCourse}
                onChange={(e) => setFilterCourse(e.target.value)}
              >
                <option value="">All Courses</option>
                <option value="Information Technology">IT</option>
                <option value="Accounting">Accounting</option>
                <option value="Engineering">Engineering</option>
                <option value="Business">Business</option>
              </select>
            </div>
            <div className="flex items-center justify-center text-gray-500 font-medium">
              Showing {filtered.length} results
            </div>
          </div>

          <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8' : 'space-y-4'}>
            {filtered.map(alumni => (
              <div 
                key={alumni.id} 
                onClick={() => setSelectedAlumni(alumni)}
                className={`bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all cursor-pointer group ${viewMode === 'list' ? 'flex items-center p-4' : ''}`}
              >
                <div className={`${viewMode === 'grid' ? 'h-48' : 'w-24 h-24'} shrink-0`}>
                  <img src={alumni.photo} alt={alumni.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-1">{alumni.name}</h3>
                  <p className="text-um-maroon text-sm font-semibold mb-2">{alumni.course} '{String(alumni.gradYear).slice(-2)}</p>
                  <p className="text-gray-500 text-xs mb-4 flex items-center">
                    <TrendingUp size={14} className="mr-1" /> {alumni.position} at {alumni.company}
                  </p>
                  {viewMode === 'grid' && (
                    <button className="text-um-maroon font-bold text-sm flex items-center group-hover:underline">
                      View Profile <ArrowRight size={14} className="ml-1" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const EventsPage = () => {
    const [filterType, setFilterType] = useState('All');
    
    const events = MOCK_EVENTS.filter(e => filterType === 'All' || e.type === filterType);
    const upcoming = events.filter(e => !e.isPast);
    const past = events.filter(e => e.isPast);

    return (
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-12">
            <h2 className="text-4xl font-bold text-um-maroon">Events & Gatherings</h2>
            <div className="flex flex-wrap gap-4 mt-6">
              {['All', 'Reunion', 'Webinar', 'Homecoming', 'Workshop'].map(type => (
                <button 
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${filterType === type ? 'um-maroon text-white shadow-lg' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </header>

          <section className="mb-20">
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <Calendar className="mr-2 text-um-gold" /> Upcoming Events
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {upcoming.length > 0 ? upcoming.map(event => (
                <div key={event.id} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 flex flex-col md:flex-row group">
                  <div className="w-full md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-8 flex flex-col justify-between">
                    <div>
                      <span className="bg-um-gold/20 text-um-maroon px-3 py-1 rounded text-xs font-bold uppercase mb-4 inline-block">
                        {event.type}
                      </span>
                      <h4 className="text-2xl font-bold mb-3">{event.title}</h4>
                      <p className="text-gray-500 text-sm mb-4 line-clamp-3">{event.description}</p>
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center text-gray-600 text-sm">
                          <Calendar size={16} className="mr-3 text-um-maroon" /> {new Date(event.date).toDateString()}
                        </div>
                        <div className="flex items-center text-gray-600 text-sm">
                          <MapPin size={16} className="mr-3 text-um-maroon" /> {event.location}
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => alert("Registration details will be sent to your email.")}
                      className="um-maroon text-white py-3 px-6 rounded-xl font-bold hover:bg-red-900 transition-all shadow-md active:scale-95"
                    >
                      Register Interest
                    </button>
                  </div>
                </div>
              )) : <p className="text-gray-400 italic">No upcoming events found for this filter.</p>}
            </div>
          </section>

          <section>
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <Users className="mr-2 text-um-gold" /> Past Events Gallery
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {past.map(event => (
                <div key={event.id} className="bg-gray-100 rounded-2xl overflow-hidden relative group cursor-pointer">
                  <img src={event.image} alt={event.title} className="w-full h-56 object-cover grayscale group-hover:grayscale-0 transition-all" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6 text-center">
                    <div>
                      <h4 className="text-white font-bold text-lg mb-2">{event.title}</h4>
                      <p className="text-um-gold text-sm font-bold uppercase">{event.type} Recap</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  };

  const NewsPage = () => (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <div className="lg:w-2/3">
            <h2 className="text-4xl font-bold text-um-maroon mb-12">Latest News & Stories</h2>
            <div className="space-y-12">
              {MOCK_NEWS.map(news => (
                <article key={news.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group">
                  <div className="h-96 overflow-hidden">
                    <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-10">
                    <div className="flex items-center gap-4 mb-6">
                      <span className="um-maroon text-white px-4 py-1 rounded-full text-xs font-bold uppercase">{news.category}</span>
                      <span className="text-gray-400 text-sm">{new Date(news.date).toDateString()}</span>
                    </div>
                    <h3 className="text-3xl font-bold mb-4 group-hover:text-um-maroon transition-colors">{news.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-8">{news.summary}</p>
                    <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                      <span className="text-sm font-medium text-gray-500">By {news.author}</span>
                      <button 
                        onClick={() => setSelectedNews(news)}
                        className="text-um-maroon font-bold flex items-center hover:translate-x-1 transition-transform"
                      >
                        Read Full Article <ArrowRight size={18} className="ml-2" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-1/3 space-y-12">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h4 className="text-xl font-bold mb-6 border-b-2 border-um-gold pb-2 inline-block">Categories</h4>
              <ul className="space-y-4">
                {['Achievements', 'University Updates', 'Research', 'Community', 'Success Stories'].map(cat => (
                  <li key={cat} className="flex items-center justify-between group cursor-pointer">
                    <span className="text-gray-600 group-hover:text-um-maroon transition-colors font-medium">{cat}</span>
                    <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded text-xs">12</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-um-maroon p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 opacity-10">
                <Newspaper size={120} />
              </div>
              <h4 className="text-2xl font-bold mb-4">Share Your Story</h4>
              <p className="text-gray-200 text-sm mb-8 leading-relaxed">
                Have you recently achieved something great? Or perhaps you've started a new venture? We want to hear from you!
              </p>
              <button className="w-full um-gold text-black font-bold py-3 rounded-xl hover:bg-yellow-400 transition-all">
                Submit a Feature
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => {
    const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 5000);
    };

    return (
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-16">
            <h2 className="text-4xl font-bold text-um-maroon">Get In Touch</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Our team is here to help you reconnect with the university and your fellow alumni. Reach out to us for any inquiries.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold mb-8">Send us a message</h3>
              {formStatus === 'success' ? (
                <div className="bg-green-50 text-green-700 p-8 rounded-2xl text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Info size={32} />
                  </div>
                  <h4 className="text-xl font-bold mb-2">Message Sent!</h4>
                  <p>Thank you for reaching out. We will get back to you shortly.</p>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                      <input type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-um-maroon/20 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                      <input type="email" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-um-maroon/20 outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                    <input type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-um-maroon/20 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                    <textarea rows={5} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-um-maroon/20 outline-none"></textarea>
                  </div>
                  <button type="submit" className="w-full um-maroon text-white font-bold py-4 rounded-xl hover:bg-red-900 transition-all shadow-lg active:scale-95">
                    Send Message
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-10">
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200">
                <h3 className="text-xl font-bold mb-6">Connect Directly</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="p-3 um-maroon text-white rounded-lg mr-4"><MapPin size={24} /></div>
                    <div>
                      <h4 className="font-bold">Main Office</h4>
                      <p className="text-gray-500 text-sm">Alumni Relations Center, Matina Campus, Davao City</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="p-3 um-maroon text-white rounded-lg mr-4"><Phone size={24} /></div>
                    <div>
                      <h4 className="font-bold">Phone</h4>
                      <p className="text-gray-500 text-sm">+63 (082) 297-7024 ext. 123</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="p-3 um-maroon text-white rounded-lg mr-4"><Mail size={24} /></div>
                    <div>
                      <h4 className="font-bold">Email</h4>
                      <p className="text-gray-500 text-sm">alumni.office@umindanao.edu.ph</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-64 bg-gray-200 rounded-3xl overflow-hidden relative grayscale hover:grayscale-0 transition-all cursor-pointer">
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <div className="text-center text-white">
                    <MapPin className="mx-auto mb-2 text-um-gold" size={40} />
                    <p className="font-bold">Find Us on the Map</p>
                  </div>
                </div>
                <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&h=400&fit=crop" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const LoginPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setIsLoggedIn(true);
      alert(isLogin ? "Welcome back!" : "Account created successfully!");
      navigate('home');
    };

    return (
      <div className="min-h-[70vh] flex items-center justify-center py-20 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="um-maroon p-8 text-center text-white relative">
            <div className="absolute top-0 right-0 p-4 opacity-10"><Users size={80} /></div>
            <h2 className="text-3xl font-bold mb-2">{isLogin ? 'Welcome Back' : 'Join the Network'}</h2>
            <p className="text-gray-300 text-sm">{isLogin ? 'Log in to your UM alumni portal' : 'Register to connect with fellow graduates'}</p>
          </div>
          <div className="p-10">
            <form className="space-y-6" onSubmit={handleSubmit}>
              {!isLogin && (
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                  <input type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-um-maroon/20 outline-none" placeholder="Juan Dela Cruz" />
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">University Email</label>
                <input 
                  type="email" 
                  required 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-um-maroon/20 outline-none" 
                  placeholder="juan@umindanao.edu.ph"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {!isLogin && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Graduation Year</label>
                    <input type="number" placeholder="2020" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-um-maroon/20 outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Course</label>
                    <input type="text" placeholder="BSIT" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-um-maroon/20 outline-none" />
                  </div>
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Password</label>
                <input type="password" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-um-maroon/20 outline-none" placeholder="••••••••" />
              </div>
              
              {isLogin && (
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center text-gray-500 cursor-pointer">
                    <input type="checkbox" className="mr-2 rounded text-um-maroon border-gray-300 focus:ring-um-maroon" /> Remember me
                  </label>
                  <button type="button" className="text-um-maroon font-bold hover:underline">Forgot Password?</button>
                </div>
              )}

              <button type="submit" className="w-full um-maroon text-white font-bold py-4 rounded-xl hover:bg-red-900 transition-all shadow-lg shadow-red-900/20 active:scale-95">
                {isLogin ? 'Log In' : 'Create Account'}
              </button>
            </form>
            
            <div className="mt-8 pt-8 border-t border-gray-100 text-center">
              <p className="text-gray-500 text-sm">
                {isLogin ? "Don't have an account yet?" : "Already have an account?"}
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="ml-2 text-um-maroon font-bold hover:underline"
                >
                  {isLogin ? 'Register Now' : 'Sign In'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const AlumniModal = ({ alumni, onClose }: { alumni: Alumni, onClose: () => void }) => (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm transition-all duration-300">
      <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors z-10">
          <X size={20} />
        </button>
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-1/2 h-72 md:h-auto overflow-hidden">
            <img src={alumni.photo} alt={alumni.name} className="w-full h-full object-cover" />
          </div>
          <div className="p-10 flex flex-col justify-between w-full">
            <div>
              <span className="text-um-maroon font-black uppercase text-xs tracking-widest">{alumni.course}</span>
              <h2 className="text-3xl font-bold mt-2 mb-1">{alumni.name}</h2>
              <p className="text-gray-500 mb-6 font-medium">Batch of {alumni.gradYear}</p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-sm">
                  <TrendingUp size={16} className="text-um-gold mr-3" />
                  <span className="font-bold">{alumni.position}</span> <span className="text-gray-400 mx-2">at</span> <span className="font-bold">{alumni.company}</span>
                </div>
                <div className="flex items-center text-sm">
                  <MapPin size={16} className="text-um-gold mr-3" />
                  <span>{alumni.location}</span>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm italic leading-relaxed mb-8 border-l-4 border-gray-100 pl-4">
                "{alumni.bio}"
              </p>
            </div>
            
            <div className="flex gap-4">
              <button className="flex-1 um-maroon text-white font-bold py-3 rounded-xl hover:bg-red-900 transition-all flex items-center justify-center">
                <Mail size={18} className="mr-2" /> Contact
              </button>
              <div className="flex gap-2">
                <button className="p-3 bg-gray-100 rounded-xl hover:bg-blue-100 hover:text-blue-600 transition-colors"><Linkedin size={20} /></button>
                <button className="p-3 bg-gray-100 rounded-xl hover:bg-sky-100 hover:text-sky-500 transition-colors"><Twitter size={20} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const NewsModal = ({ item, onClose }: { item: NewsItem, onClose: () => void }) => (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
        <button onClick={onClose} className="sticky top-6 float-right mr-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors z-20">
          <X size={24} />
        </button>
        <div className="p-8 md:p-12">
          <img src={item.image} alt={item.title} className="w-full h-[400px] object-cover rounded-2xl mb-10" />
          <div className="flex items-center gap-4 mb-6">
            <span className="um-maroon text-white px-4 py-1 rounded-full text-xs font-bold uppercase">{item.category}</span>
            <span className="text-gray-400 text-sm">{new Date(item.date).toDateString()}</span>
          </div>
          <h2 className="text-4xl font-bold mb-8 text-gray-900 leading-tight">{item.title}</h2>
          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-6">
            <p className="font-bold text-xl text-gray-800">{item.summary}</p>
            <p>{item.content}</p>
            <p>Donec nec justo eget felis facilisis fermentum. Aliquam porttitor mauris sit amet orci. Aenean dignissim pellentesque felis. Vivamus quis mi. Phasellus a diam. Mauris ac sem neque sed ipsum.</p>
            <p>Morbi interdum mollis sapien. Sed ac risus. Phasellus lacinia, magna a ullamcorper laoreet, lectus arcu pulvinar risus, vitae facilisis libero dolor a purus. Sed vel lacus. Mauris nibh felis, adipiscing varius, adipiscing in, lacinia vel, tellus. Suspendisse ac urna.</p>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full um-gold flex items-center justify-center font-bold text-black mr-3 uppercase">
                {item.author.charAt(0)}
              </div>
              <span className="font-bold text-gray-700">By {item.author}</span>
            </div>
            <div className="flex gap-4">
              <button className="p-2 text-gray-400 hover:text-um-maroon"><Facebook size={20} /></button>
              <button className="p-2 text-gray-400 hover:text-um-maroon"><Twitter size={20} /></button>
              <button className="p-2 text-gray-400 hover:text-um-maroon"><Linkedin size={20} /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activePage) {
      case 'home': return <HomePage />;
      case 'about': return <AboutPage />;
      case 'directory': return <DirectoryPage />;
      case 'events': return <EventsPage />;
      case 'news': return <NewsPage />;
      case 'contact': return <ContactPage />;
      case 'login': return <LoginPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
      
      {/* Modals */}
      {selectedAlumni && <AlumniModal alumni={selectedAlumni} onClose={() => setSelectedAlumni(null)} />}
      {selectedNews && <NewsModal item={selectedNews} onClose={() => setSelectedNews(null)} />}
    </div>
  );
};

export default App;
