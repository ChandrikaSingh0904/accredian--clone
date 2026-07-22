import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Companies from "./components/Companies";
import Features from "./components/Features";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      < Hero />
     <Companies/>
     <Features/>
     <Stats/>
     < Testimonials/>
     <FAQ/>
     <CTA/>
     <Footer/>


    </main>
  );
}