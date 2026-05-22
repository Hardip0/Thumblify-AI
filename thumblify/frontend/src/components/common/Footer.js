import React from 'react';
import { Link } from 'react-router-dom';
import { FiZap, FiTwitter, FiGithub, FiInstagram, FiYoutube } from 'react-icons/fi';

const Footer = () => {
  const links = {
    Product: [
      { label: 'Generator', href: '/generator' },
      { label: 'Dashboard', href: '/dashboard' }
    ],
    Company: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Blog', href: '#' }
    ],
    Legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' }
    ]
  };

  const socials = [
    { icon: FiTwitter, href: '#', label: 'Twitter' },
    { icon: FiYoutube, href: '#', label: 'YouTube' },
    { icon: FiInstagram, href: '#', label: 'Instagram' },
    { icon: FiGithub, href: '#', label: 'GitHub' }
  ];

  return (
    <footer className="border-t border-white/5 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl btn-gradient flex items-center justify-center">
                <FiZap className="text-white" />
              </div>
              <span className="font-display font-800 text-xl text-white">
                Thumb<span className="gradient-text">lify</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm font-body leading-relaxed max-w-xs">
              AI-powered YouTube thumbnail generator that helps creators stand out with professional, eye-catching thumbnails in seconds.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socials.map(s => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className="w-9 h-9 rounded-xl glass-light flex items-center justify-center text-gray-400 hover:text-white hover:border-primary-500/30 transition-all"
                >
                  <s.icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="font-display font-600 text-white text-sm mb-4">{group}</h4>
              <ul className="space-y-3">
                {items.map(item => (
                  <li key={item.label}>
                    <Link to={item.href}
                      className="text-gray-400 hover:text-white text-sm font-body transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm font-body">
            © {new Date().getFullYear()} Thumblify AI. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-gray-500 text-xs font-body">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
