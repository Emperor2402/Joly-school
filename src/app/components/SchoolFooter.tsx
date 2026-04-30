import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react';

export function SchoolFooter() {
  return (
    <footer className="bg-purple-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl mb-4 text-yellow-400">Joly College</h3>
            <p className="text-purple-200 mb-4">
              Education is the Greatest Treasure
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-yellow-400 transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                <Youtube className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg mb-4 text-yellow-400">Quick Links</h4>
            <ul className="space-y-2 text-purple-200">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Programs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Admissions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">News & Events</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg mb-4 text-yellow-400">Resources</h4>
            <ul className="space-y-2 text-purple-200">
              <li><a href="#" className="hover:text-white transition-colors">Parent Portal</a></li>
              <li><a href="#" className="hover:text-white transition-colors">School Calendar</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Policies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg mb-4 text-yellow-400">Contact Info</h4>
            <div className="space-y-3 text-purple-200">
              <div className="flex items-start gap-2">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-1" />
                <span>Elejigbo Estate, Ota, Ogun State</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <div>
                  <div>0701 355 8142</div>
                  <div>0803 847 1964</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="h-5 w-5 flex-shrink-0 mt-1" />
                <span className="text-sm">jolynurseryandprimaryschool@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-purple-700 pt-8 text-center text-purple-200">
          <p>&copy; 2026 Joly Nursery and Primary School / Joly College. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
