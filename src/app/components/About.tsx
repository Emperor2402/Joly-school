export function About() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1599689868384-59cb2b01bb21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBjaGlsZHJlbiUyMHJlYWRpbmclMjBib29rc3xlbnwxfHx8fDE3Nzc0NjQ0ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Students learning"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>

            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl text-purple-900">
                Welcome to Joly School
              </h2>
              <div className="text-xl text-green-700 font-semibold">
                Great News for Parents & Guardians
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                At Joly Nursery and Primary School, we are
                committed to nurturing young minds and shaping
                future leaders through quality education rooted
                in strong values. Our institution serves
                students from Creche through Senior Secondary
                School, providing a comprehensive educational
                journey in a safe and supportive environment.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Located in the heart of Elejigbo Estate, Ota,
                Ogun State, we have been a pillar of educational
                excellence in our community, combining academic
                rigor with character development to prepare
                students for success in an ever-changing world.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}