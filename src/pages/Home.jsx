import { FaShoppingCart } from "react-icons/fa";
import Hero from "../components/home/Hero";
import OfferBanner from "../components/home/OfferBanner";
import ProductQualityBanner from "../components/home/ProductQualityBanner";
import FeatureProductItems from "../components/layout/FeatureProduct";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import Button from "../components/ui/Button";

const Home = () => {
  return (
    <div className="">
      {/* header */}
      <header>
        <Navbar />
      </header>
      {/* main section */}
      <main className="container mx-auto grid grid-cols-12 gap-3 md:py-3 py-2 px-2 md:px-3 lg:py-4 lg:px-4">
        {/* left section */}
        <aside className="hidden lg:flex lg:col-span-2">
          <Sidebar />
        </aside>
        {/* main content */}
        <section className="col-span-12 lg:col-span-10 space-y-3 md:space-y-4">
          <Hero />
          <OfferBanner />
          <FeatureProductItems />
          <ProductQualityBanner />

          
        </section>
      </main>
      {/* footer */}
      <footer></footer>
    </div>
  );
};

export default Home;
