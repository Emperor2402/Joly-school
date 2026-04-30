import { Check } from "lucide-react";

const features = [
  "Faith-based quality education",
  "Conducive and safe learning environment",
  "Qualified and caring teachers",
  "Western curriculum",
  "Affordable school fees",
  "Small class sizes for personalized attention",
  "Modern facilities and resources",
  "Strong moral and character development",
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl mb-6">
                Why Choose Joly School?
              </h2>
              <p className="text-xl text-purple-100 mb-8">
                We provide more than just education—we create a
                foundation for lifelong success through our
                commitment to excellence and holistic
                development.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="h-4 w-4 text-purple-900" />
                    </div>
                    <span className="text-lg">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1599689868384-59cb2b01bb21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBjaGlsZHJlbiUyMHJlYWRpbmclMjBib29rc3xlbnwxfHx8fDE3Nzc0NjQ0ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Children reading"
                className="rounded-lg shadow-xl col-span-2"
              />
              <img
                src="https://images.unsplash.com/photo-1559574145-e00f0e267d6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVtZW50YXJ5JTIwc2Nob29sJTIwcGxheWdyb3VuZHxlbnwxfHx8fDE3Nzc0NjQ0ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="School playground"
                className="rounded-lg shadow-xl"
              />
              <img
                src="https://images.unsplash.com/photo-1758685733926-00cba008215b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVycyUyMGhlbHBpbmclMjBzdHVkZW50c3xlbnwxfHx8fDE3Nzc0NjQ0ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Teacher helping students"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}