import { Link } from 'react-router-dom';
import { Hexagon, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white border-t border-slate-200 pt-24 pb-12">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        
        {/* Stronger Footer CTA */}
        <div className="bg-primary-600 rounded-2xl p-8 md:p-12 mb-20 flex flex-col md:flex-row items-center justify-between gap-8 shadow-elevated relative overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-400 rounded-full blur-[80px] opacity-50 -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
          
          <div className="max-w-xl relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 font-heading tracking-tight">
              Ready to automate your SEO?
            </h3>
            <p className="text-primary-100 font-normal">
              Join industry leaders who are scaling their organic acquisition with our predictive models.
            </p>
          </div>
          <div className="flex-shrink-0 w-full md:w-auto relative z-10">
            <Link to="/contact" className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-50 text-primary-700 rounded-lg font-bold text-[15px] transition-all shadow-md hover:shadow-xl flex items-center justify-center gap-2 hover-lift">
              Get Started Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2 lg:col-span-2 pr-8">
            <Link to="/" className="flex items-center gap-2.5 text-xl font-heading font-bold text-slate-900 mb-6 group">
              <div className="bg-primary-600 p-1.5 rounded-lg text-white group-hover:bg-primary-700 transition-colors shadow-sm">
                <Hexagon className="w-5 h-5" strokeWidth={2.5} />
              </div>
              <span className="tracking-tight">Exemptia</span>
            </Link>
            <p className="text-sm text-slate-500 mb-8 leading-relaxed max-w-sm">
              Enterprise-grade SEO and AI analytics infrastructure. Build, scale, and optimize your digital presence with unprecedented precision.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-100 transition-all hover-lift shadow-sm">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-100 transition-all hover-lift shadow-sm">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-100 transition-all hover-lift shadow-sm">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-6 tracking-wide">Product</h4>
            <ul className="space-y-4">
              <li><Link to="/#services" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Features</Link></li>
              <li><Link to="/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Integrations</Link></li>
              <li><Link to="/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Pricing</Link></li>
              <li><Link to="/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Changelog</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-6 tracking-wide">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/#about" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">About Us</Link></li>
              <li><Link to="/blog" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Blog</Link></li>
              <li><Link to="/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Careers</Link></li>
              <li><Link to="/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-6 tracking-wide">Legal</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Terms of Service</Link></li>
              <li><Link to="/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">&copy; {currentYear} Exemptia Digital Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-sm text-slate-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
