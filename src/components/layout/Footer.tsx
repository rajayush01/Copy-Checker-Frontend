import { MapPin, Phone, Mail, Clock, Shield, Award, Code, Database, Users } from 'lucide-react';

export default function IBTechnologiesFooter() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Information */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">
              IB Technologies Group
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premier ITES organization delivering world-class Business Intelligence solutions 
              and IT services. We transform raw data into productive information for strategic 
              decision-making across multiple industries.
            </p>
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-indigo-400" />
              <span className="text-sm text-gray-400">ISO Certified</span>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p>3401 Mallory Lane</p>
                  <p>Suite #101</p>
                  <p>Franklin, TN 37067</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-indigo-400" />
                <span className="text-sm">+1 (615) 555-0123</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-indigo-400" />
                <span className="text-sm">info@ibtechnologiesgroup.com</span>
              </div>
            </div>
          </div>

          {/* Business Hours & Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white mb-4">Business Hours</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-indigo-400 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-gray-200">Office Hours:</p>
                  <p>Mon-Fri: 9:00 AM - 6:00 PM EST</p>
                  <p>Sat: 10:00 AM - 2:00 PM EST</p>
                  <p>Sun: Closed</p>
                </div>
              </div>
              <div className="text-sm space-y-1">
                <p className="font-medium text-gray-200">Core Services:</p>
                <p>• Business Intelligence Solutions</p>
                <p>• Data Analytics & Warehousing</p>
                <p>• Custom Software Development</p>
                <p>• Industry-Specific IT Solutions</p>
              </div>
            </div>
          </div>

          {/* Quick Links & Expertise */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#" className="block text-sm hover:text-indigo-400 transition-colors">
                Home
              </a>
              <a href="#about" className="block text-sm hover:text-indigo-400 transition-colors">
                About Us
              </a>
              <a href="#solutions" className="block text-sm hover:text-indigo-400 transition-colors">
                Solutions
              </a>
              <a href="#careers" className="block text-sm hover:text-indigo-400 transition-colors">
                Careers
              </a>
              <a href="#contact" className="block text-sm hover:text-indigo-400 transition-colors">
                Contact
              </a>
            </div>
            
            <div className="space-y-2 pt-4">
              <h5 className="text-sm font-medium text-gray-200">Industry Expertise:</h5>
              <a href="#insurance" className="block text-sm hover:text-indigo-400 transition-colors">
                Insurance Solutions
              </a>
              <a href="#healthcare" className="block text-sm hover:text-indigo-400 transition-colors">
                Healthcare IT
              </a>
              <a href="#financial" className="block text-sm hover:text-indigo-400 transition-colors">
                Financial Services
              </a>
              <a href="#agriculture" className="block text-sm hover:text-indigo-400 transition-colors">
                Agriculture Tech
              </a>
              <a href="#pharmaceutical" className="block text-sm hover:text-indigo-400 transition-colors">
                Pharmaceutical IT
              </a>
            </div>
            
            <div className="pt-4">
              <div className="flex items-center space-x-2 mb-2">
                <Award className="w-5 h-5 text-yellow-400" />
                <span className="text-sm font-medium text-gray-200">Expertise</span>
              </div>
              <p className="text-xs text-gray-400">
                ETL Development Specialists<br />
                Informatica & Azure Certified<br />
                Business Intelligence Leaders
              </p>
            </div>
          </div>
        </div>
      </div>

      

      {/* Bottom Bar */}
      <div className="bg-gray-950 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-400">
              <p>&copy; 2025 IB Technologies Group LLC. All rights reserved.</p>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-indigo-400 transition-colors">Data Security</a>
              </div>
            </div>
            <div className="text-xs text-gray-500 text-center lg:text-right">
              <p>Trusted by enterprises worldwide for innovative IT solutions.</p>
              <p>Building technology partnerships that drive business success.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="pb-4 bg-gray-950 text-center text-gray-400">
          <p className="text-sm md:text-lg flex items-center justify-center">
            Built with ❤️ by{" "}
            <a
              href="https://elite8digital.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center ml-1"
            >
              Elite8 Digital
              <img
                src="/elite8digital-nav.png"
                alt="Elite8 Digital Logo"
                className="h-10 md:h-12 ml-2"
              />
            </a>
          </p>
        </div>
    </footer>
  );
}