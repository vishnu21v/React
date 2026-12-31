import React from "react";
import useViewportVisibility from "./hooks/useViewportVisibility";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Certificates from "./components/Certificates";
import { useScrollReveal } from "./hooks/useScrollReveal";

function App() {

  useScrollReveal();

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero className="section" />
        <About className="section" />
        <Skills className="section" />
        <Experience className="section" />
        <Certificates className="section" />
        <Contact className="section" />
      </main>
      <Footer />
    </div>
  );
}

export default App;
