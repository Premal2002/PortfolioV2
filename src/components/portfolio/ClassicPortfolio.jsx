import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Experience from "./Experience";
import Projects from "./Projects";
import Credentials from "./Credentials";
import Contact from "./Contact";
import Footer from "./Footer";
import { Toaster } from "../ui/toaster";
import ScrollToTop from "./ScrollToTop";
import ScrollProgress from "./Scrollprogress";

// The original editorial portfolio, kept intact at /classic.
export default function ClassicPortfolio({ isDark, toggleTheme }) {
  return (
    <div className="App bg-brand-bg min-h-screen">
      <ScrollProgress />
      <Header isDark={isDark} onToggleTheme={toggleTheme} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <Toaster />
    </div>
  );
}
