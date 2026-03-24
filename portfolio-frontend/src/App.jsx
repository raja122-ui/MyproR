import { Navbar, Hero, About, Skills, Services, Projects, Reviews, Contact, Footer, MatrixRain } from './components';
import HackerScene from './components/ThreeBackground';
import './styles/global.css';
import './styles/components.css';

function App() {
  return (
    <div className="app">
      <div className="scanlines"></div>
      <div className="glitch-overlay"></div>
      <MatrixRain />
      <HackerScene />
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
