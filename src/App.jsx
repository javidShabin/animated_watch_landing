import Navbar from './components/Navbar';
import HeroScroll from './components/HeroScroll';
import Collection from './components/Collection';
import ProductDetails from './components/ProductDetails';
import SizeFit from './components/SizeFit';
import Benefits from './components/Benefits';
import Support from './components/Support';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-luxury-black min-h-screen text-white">
      <Navbar />
      <main>
        <HeroScroll />
        <Collection />
        <ProductDetails />
        <SizeFit />
        <Benefits />
        <Support />
      </main>
      <Footer />
    </div>
  );
}

export default App;
