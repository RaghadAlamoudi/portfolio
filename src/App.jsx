import Background from './components/Background/Background.jsx';
import Nav from './components/Nav/Nav.jsx';
import Hero from './components/Hero/Hero.jsx';
import About from './components/About/About.jsx';
import Projects from './components/Projects/Projects.jsx';
import Experience from './components/Experience/Experience.jsx';
import Recommendations from './components/Recommendations/Recommendations.jsx';
import Certifications from './components/Certifications/Certifications.jsx';
import Contact from './components/Contact/Contact.jsx';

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
        <Recommendations />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}
