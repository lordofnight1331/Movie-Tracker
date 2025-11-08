import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary/95 border-t border-white/10 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              Movie<span className="text-accent">Tracker</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Your ultimate destination for discovering movies and TV shows. Track what you want to watch and never miss a great film again.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-accent transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/movies" className="text-gray-400 hover:text-accent transition-colors text-sm">
                  Movies
                </Link>
              </li>
              <li>
                <Link to="/tv-shows" className="text-gray-400 hover:text-accent transition-colors text-sm">
                  TV Shows
                </Link>
              </li>
              <li>
                <Link to="/watchlist" className="text-gray-400 hover:text-accent transition-colors text-sm">
                  Watchlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Credits */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Powered By</h4>
            <p className="text-gray-400 text-sm mb-2">
              This product uses the TMDB API but is not endorsed or certified by TMDB.
            </p>
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent/80 transition-colors text-sm"
            >
              Visit TMDB →
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-8 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} MovieTracker. All rights reserved. Built with React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
