import Background from './components/Background/Background.jsx';
import Nav from './components/Nav/Nav.jsx';
import Hero from './components/Hero/Hero.jsx';
import About from './components/About/About.jsx';
import Projects from './components/Projects/Projects.jsx';
import Experience from './components/Experience/Experience.jsx';
import Certifications from './components/Certifications/Certifications.jsx';
import Contact from './components/Contact/Contact.jsx';

/* ------------------------------------------------------------------
   RECOMMENDATIONS SECTION
   Not live yet. To enable it:
     1. Uncomment the import below and the <Recommendations /> tag in
        the markup, between <Certifications /> and <Contact />.
     2. Add the quotes to the RECOMMENDATIONS array in
        src/data/recommendations.js.
     3. Add { id: 'recommendations', label: 'Recommendations' } to
        NAV_LINKS in src/data/navLinks.js.
   Nothing else needs to change.
------------------------------------------------------------------ */
// import Recommendations from './components/Recommendations/Recommendations.jsx';

export default function App() {
  return (
    <>
      <Background />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Certifications />
        {/* <Recommendations /> */}
        <Contact />
      </main>
    </>
  );
}
