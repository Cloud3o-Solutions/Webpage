import React from 'react';
import { Cloud, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <Cloud className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Cloud3O
              </span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Next-gen cloud solutions provider helping startups and enterprises move to 
              GCP, AWS, or Azure with ease. Custom, scalable solutions for modern business needs.
            </p>
            <div className="flex space-x-4">
              <a 
                href="mailto:info@cloud3o.com"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a 
                href="tel:+15551234567"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5" />
              </a>
              <div className="text-gray-400">
                <MapPin className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Cloud Consulting</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Infrastructure Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Migration Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">24/7 Support</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="mailto:support@cloud3o.com" className="hover:text-white transition-colors">
                  support@cloud3o.com
                </a>
              </li>
              <li>
                <a href="mailto:info@cloud3o.com" className="hover:text-white transition-colors">
                  info@cloud3o.com
                </a>
              </li>
              <li>+1 (555) 123-CLOUD</li>
              <li>Global Remote Team</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 Cloud3O. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;