import { useEffect, useState } from 'react';
import ThreeBackground from './components/ThreeBackground.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import { portfolioData as fallbackData } from '../shared/portfolioData.js';

export default function App() {
  const [data, setData] = useState(fallbackData);

  useEffect(() => {
    setData(fallbackData);
    const controller = new AbortController();

    fetch('/api/portfolio', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((remoteData) => {
        if (remoteData?.hero && remoteData?.projects) {
          setData(remoteData);
        }
      })
      .catch(() => {
        // Fallback data already loaded
      });

    return () => controller.abort();
  }, [fallbackData]);

  return (
    <>
      <ThreeBackground />
      <Navbar brand={data.brand} />
      <main>
        <Hero hero={data.hero} />
        <About about={data.about} />
        <Services services={data.services} />
        <Projects projects={data.projects} />
        <Contact contact={data.contact} />
      </main>
    </>
  );
}

