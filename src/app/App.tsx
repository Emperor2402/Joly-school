import { SchoolHero } from './components/SchoolHero';
import { About } from './components/About';
import { MissionVision } from './components/MissionVision';
import { Programs } from './components/Programs';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ContactCTA } from './components/ContactCTA';
import { SchoolFooter } from './components/SchoolFooter';

export default function App() {
  return (
    <div className="min-h-screen">
      <SchoolHero />
      <About />
      <MissionVision />
      <Programs />
      <WhyChooseUs />
      <ContactCTA />
      <SchoolFooter />
    </div>
  );
}
