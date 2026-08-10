import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Services from "../components/Services/Services";
import Gallery from "../components/Gallery/Gallery";
import WhyChoose from "../components/WhyChoose/WhyChoose";
import FeaturedCreators from "../components/FeaturedCreators/FeaturedCreators";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import Testimonials from "../components/Testimonials/Testimonials";
import Pricing from "../components/Pricing/Pricing";
import FAQ from "../components/FAQ/FAQ";

import About from "../pages/About";
import Contact from "../pages/Contact";

import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section id="home">
        <Hero />
      </section>

      {/* SERVICES */}
      <section id="services">
        <Services />
      </section>

      {/* GALLERY */}
      <section id="gallery">
        <Gallery />
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-choose">
        <WhyChoose />
      </section>

      {/* FEATURED CREATORS */}
      <section id="creators">
        <FeaturedCreators />
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works">
        <HowItWorks />
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials">
        <Testimonials />
      </section>

      {/* PRICING */}
      <section id="pricing">
        <Pricing />
      </section>

     {/* FAQ */}
<section id="faq">
  <FAQ />
</section>

{/* ABOUT */}
<section id="about">
  <About />
</section>

{/* CONTACT */}
<section id="contact">
  <Contact />
</section>

{/* FOOTER */}
<Footer />

    </div>
  );
}

export default Home;