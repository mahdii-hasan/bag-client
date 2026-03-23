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
      <main className="container mx-auto grid grid-cols-12 gap-4 py-4">
        {/* left section */}
        <aside className="col-span-2">
            <Sidebar/>
        </aside>
        {/* main content */}
        <section className="col-span-10">main contain</section>
      </main>
      {/* footer */}
      <footer></footer>
    </div>
  );
};

export default Home;
