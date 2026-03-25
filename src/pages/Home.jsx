import Hero from "../components/home/Hero";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";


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
            <Sidebar/>
        </aside>
        {/* main content */}
        <section className="col-span-12 lg:col-span-10">
            <Hero/>
        </section>
      </main>
      {/* footer */}
      <footer></footer>
    </div>
  );
};

export default Home;
