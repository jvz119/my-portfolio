import Header from "./Header";
import Hero from "./Hero";
import Works from "./Works";
import Skills from "./Skills";
import About from "./About";
import Contact from "./Contact";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Works />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer>© 2026 Yasmin Seid</footer>
    </>
  );
}
