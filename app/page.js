import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import TableOfContents from "./components/TableOfContents";
import AboutApp from "./components/AboutApp";
import Features from "./components/Features";
import HowToInstall from "./components/HowToInstall";
import Tips from "./components/Tips";
import WhyChoose from "./components/WhyChoose";
import Comparison from "./components/Comparison";
import Troubleshooting from "./components/Troubleshooting";
import FaqsSection from "./components/FaqsSection";
import Conclusion from "./components/Conclusion";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TableOfContents />
        <AboutApp />
        <Features />
        <HowToInstall />
        <Tips />
        <WhyChoose />
        <Comparison />
        <Troubleshooting />
        <FaqsSection limit={3} showViewMore={true} />
        <Conclusion />
      </main>
      <Footer />
    </div>
  );
}