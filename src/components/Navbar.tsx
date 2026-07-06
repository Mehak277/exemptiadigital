import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hexagon } from 'lucide-react';
import { cn } from '../utils/cn';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/#about' },
    { name: 'Services', path: '/#services' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled ? 'glass py-4' : 'bg-transparent py-6 border-b border-transparent'
    )}>
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 text-xl font-heading font-bold text-slate-900 group">
            <div className="bg-slate-950 p-1.5 rounded-lg text-white group-hover:bg-slate-800 transition-colors">
              <Hexagon className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <span className="tracking-tight">Exemptia</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-8 mr-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-slate-900",
                    location.pathname === link.path ? "text-slate-900" : "text-slate-500"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            
            <div className="flex items-center gap-4 border-l border-slate-200 pl-8">
              <Link 
                to="/contact" 
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-md text-sm font-bold transition-all shadow-sm hover:shadow-primary-500/30 hover-lift"
              >
                Subscribe
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass-card m-4 rounded-xl p-4 flex flex-col gap-2 animate-fade-in border-t-0">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className="text-sm font-medium text-slate-700 p-3 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="h-px bg-slate-100 my-2"></div>
          <Link 
            to="/contact" 
            className="bg-primary-600 text-white p-3 rounded-lg text-center text-sm font-bold mt-2 shadow-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Subscribe
          </Link>
        </div>
      )}
    </header>
  );
}
