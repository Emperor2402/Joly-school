import { Target, Eye, Heart } from "lucide-react";
import { Card } from "./ui/card";

export function MissionVision() {
  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center">
            <h2 className="text-4xl lg:text-5xl text-purple-900 mb-4">
              Our Purpose & Direction
            </h2>
            <p className="text-xl text-gray-700">
              Guided by our core beliefs and commitment to
              excellence
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 bg-white hover:shadow-xl transition-shadow border-t-4 border-purple-600">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl text-center mb-4 text-purple-900">
                Our Mission
              </h3>
              <p className="text-gray-700 text-center leading-relaxed">
                To provide faith-based, quality education that
                develops the whole child academically, morally,
                and spiritually preparing them to become
                responsible leaders and productive members of
                society.
              </p>
            </Card>

            <Card className="p-8 bg-white hover:shadow-xl transition-shadow border-t-4 border-yellow-500">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl text-center mb-4 text-purple-900">
                Our Vision
              </h3>
              <p className="text-gray-700 text-center leading-relaxed">
                To be the leading educational institution in our
                region, recognized for academic excellence,
                strong moral values, and nurturing well-rounded
                students who make positive impacts in their
                communities.
              </p>
            </Card>

            <Card className="p-8 bg-white hover:shadow-xl transition-shadow border-t-4 border-blue-600">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl text-center mb-4 text-purple-900">
                Our Core Values
              </h3>
              <p className="text-gray-700 text-center leading-relaxed">
                Excellence, Integrity, Compassion, Respect, and
                Innovation guide everything we do. We instill
                these values in our students, creating a culture
                of achievement and character.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}