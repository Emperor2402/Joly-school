import { Phone, Mail, MapPin } from "lucide-react";
import { Button } from "./ui/button";

export function SchoolHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900">
      <div className="absolute inset-0 opacity-20">
        <img
          src="/src/imports/WhatsApp_Image_2026-04-29_at_1.04.59_PM.jpeg"
          alt="Students in classroom"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center text-white space-y-8">
          <div className="inline-block bg-yellow-500 text-purple-900 px-6 py-2 rounded-full text-lg font-semibold mb-4">
            Now Enrolling
          </div>

          <h1 className="text-5xl lg:text-7xl tracking-tight">
            JOLY NURSERY, PRIMARY AND COLLEGE
          </h1>

          <p className="text-2xl lg:text-3xl text-purple-100 italic max-w-3xl mx-auto">
            "Education is the Greatest Treasure"
          </p>

          <div className="text-xl lg:text-2xl text-white/90">
            Junior and Senior Secondary School
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-600 text-purple-900 text-lg px-8"
            >
              Contact Us
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-purple-900 text-lg px-8"
            >
              Learn More
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 pt-12 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-lg">
              <MapPin className="h-6 w-6 text-yellow-400 flex-shrink-0" />
              <span className="text-left">
                Elejigbo Estate, Ota, Ogun State
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-lg">
              <Phone className="h-6 w-6 text-yellow-400 flex-shrink-0" />
              <div className="text-left">
                <div>0803 847 1964</div>
                <div>0701 355 8142</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-lg">
              <Mail className="h-6 w-6 text-yellow-400 flex-shrink-0" />
              <span className="text-left text-sm">
                jolynurseryandprimaryschool@gmail.com
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}