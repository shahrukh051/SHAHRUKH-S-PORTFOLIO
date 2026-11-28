import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' }
];

export default function Navbar({ brand }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const hero = document.getElementById('home');
      const threshold = hero ? hero.offsetHeight * 0.45 : 300;
      setVisible(window.scrollY > threshold);
    };

    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();

    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <nav id="main-nav" className={visible ? 'visible' : ''} aria-label="Primary Navigation">
      <a href="#home" className="nav-brand">
        {brand}
      </a>
      <ul>
        {NAV_LINKS.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

