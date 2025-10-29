import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { BanquetHall } from './components/BanquetHall';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <About />
      <Menu />
      <BanquetHall />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
