import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

export function ContactCTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-yellow-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl text-purple-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-xl text-gray-700">
              We'd love to hear from you. Visit us or reach out today!
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow bg-white">
              <div className="w-14 h-14 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-lg mb-2 text-purple-900">Visit Us</h3>
              <p className="text-gray-700">Elejigbo Estate, Ota, Ogun State</p>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow bg-white">
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-lg mb-2 text-purple-900">Call Us</h3>
              <p className="text-gray-700">0701 355 8142</p>
              <p className="text-gray-700">0803 847 1964</p>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow bg-white">
              <div className="w-14 h-14 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-lg mb-2 text-purple-900">Email Us</h3>
              <p className="text-gray-700 text-sm break-words">jolynurseryandprimaryschool@gmail.com</p>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow bg-white">
              <div className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-lg mb-2 text-purple-900">Office Hours</h3>
              <p className="text-gray-700">Mon - Fri</p>
              <p className="text-gray-700">8:00 AM - 4:00 PM</p>
            </Card>
          </div>
          
          <div className="text-center bg-purple-900 rounded-2xl p-12 text-white">
            <h3 className="text-3xl mb-4">Ready to Join Our School Family?</h3>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
              For enquiries and registration, contact us today to schedule a school tour 
              and learn more about our programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-purple-900 text-lg px-8">
                Schedule a Visit
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-900 text-lg px-8">
                Download Brochure
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
