import Banner from "./components/Banner";
import FeaturedCategories from "./components/FeaturedCategories";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import FeaturedProduct from "./components/FeaturedProduct";
import Testimonials from "./components/Testimonials";
import WhyChooseUs from "./components/WhyChooseUs";

function App() {
  return (
    <>
      <Navbar />

      <main className="pt-15">

        <section id="home">
          <Hero />
        </section>


        <section id="categories">
          <FeaturedCategories/>
        </section>


        <section id="products">
          <FeaturedProduct />
        </section>


        <section id="offer">
          <Banner />
        </section>

        <section id="about">
          <WhyChooseUs />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="contact">
          <Footer />
        </section>

      </main>
    </>
  );
}

export default App;