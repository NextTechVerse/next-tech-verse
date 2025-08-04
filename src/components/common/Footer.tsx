import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Github, Youtube } from 'lucide-react';
import Logo from '../ui/Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Logo className="mb-6" />
            <p className="text-gray-400 mb-6">
              Exploring the frontiers of technology and innovation to shape a better future.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/category/products" className="text-gray-400 hover:text-primary-300 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/category/innovation" className="text-gray-400 hover:text-primary-300 transition-colors">
                  Innovation
                </Link>
              </li>
              <li>
                <Link to="/category/research" className="text-gray-400 hover:text-primary-300 transition-colors">
                  Research
                </Link>
              </li>
              <li>
                <Link to="/category/technology" className="text-gray-400 hover:text-primary-300 transition-colors">
                  Technology
                </Link>
              </li>
              <li>
                <Link to="/category/news" className="text-gray-400 hover:text-primary-300 transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link to="/category/ai" className="text-gray-400 hover:text-primary-300 transition-colors">
                  Artificial Intelligence
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-300 transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-300 transition-colors">
                  API Reference
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-300 transition-colors">
                  Knowledge Base
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-300 transition-colors">
                  Tutorials
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-300 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-300 transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-300 transition-colors">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-300 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-300 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-300 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 mt-8 border-t border-gray-800 text-center sm:text-left sm:flex sm:justify-between">
          <p className="text-gray-500">
            &copy; {new Date().getFullYear()} Next Tech Verse. All rights reserved.
          </p>
          <p className="text-gray-500 mt-2 sm:mt-0">
            Designed with ❤️ for the future of technology
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;