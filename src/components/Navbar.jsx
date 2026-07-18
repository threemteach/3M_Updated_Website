import { useState, useEffect } from 'react';

const navItems = [
  {
    label: 'Home',
    href: '#home',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" />
      </svg>
    ),
  },
  {
    label: 'Portfolio',
    href: '#work',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    label: 'About Us',
    href: '#about',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: 'Process',
    href: '#process',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <line x1="6.5" y1="10" x2="6.5" y2="14" />
        <line x1="17.5" y1="10" x2="17.5" y2="14" />
        <line x1="10" y1="6.5" x2="14" y2="6.5" />
        <line x1="10" y1="17.5" x2="14" y2="17.5" />
      </svg>
    ),
  },
];

export default function Navbar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleNavClick = (index) => {
    setActiveIndex(index);
  };

  const getContainerPath = (index) => {
    const W = 320, H = 84, R = 24;
    const topY = R, botY = H - R;
    
    // Total width is 320. Padding is 24px on left and right.
    // Available width for 4 items is 272.
    // Center of item i is 24 + 68 * i + 34 = 58 + 68 * i.
    const cx = 58 + 68 * index;

    return [
      `M ${R},${topY}`,
      `L ${Math.max(R, cx - 44)},${topY}`,
      `C ${cx - 28},${topY} ${cx - 24},49 ${cx - 15},54`,
      `C ${cx - 6},56 ${cx + 6},56 ${cx + 16},54`,
      `C ${cx + 28},49 ${cx + 24},${topY} ${Math.min(W - R, cx + 44)},${topY}`,
      `L ${W - R},${topY}`,
      `A ${R},${R} 0 0 1 ${W},${topY + R}`,
      `L ${W},${botY}`,
      `A ${R},${R} 0 0 1 ${W - R},${H}`,
      `L ${R},${H}`,
      `A ${R},${R} 0 0 1 0,${botY}`,
      `L 0,${topY + R}`,
      `A ${R},${R} 0 0 1 ${R},${topY}`,
      'Z',
    ].join('\n');
  };

  /* ===== Desktop Navbar ===== */
  if (!isMobile) {
    return (
      <>
        <div className="mobile-logo" />
        <nav className="navbar-wrapper">
          <div className="navbar">
            <a href="#" className="logo" aria-label="3M Home">
              <img src="/White.svg" alt="3M Logo" className="logo-img" />
            </a>

            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="nav-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <a href="#contact" className="nav-btn">
              Contact
            </a>
          </div>
        </nav>
      </>
    );
  }

  /* ===== Mobile Bottom Nav ===== */
  return (
      <>
        <div className="mobile-logo" />
        <a href="#contact" className="mobile-contact-btn">Contact</a>
        <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <div
          className="bottom-nav-container"
          style={{
            '--bubble-index': activeIndex,
            '--total-items': navItems.length,
          }}
        >
          <svg className="bottom-nav-bg" viewBox="0 0 320 84" preserveAspectRatio="none">
            <path
              className="bottom-nav-bg-path"
              d={getContainerPath(activeIndex)}
              fill="#ffffff"
              stroke="#302451"
              strokeWidth="1"
            />
          </svg>

          <div className="bottom-nav-bubble">
            <span className="bottom-nav-icon">{navItems[activeIndex].icon}</span>
          </div>

          {navItems.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`bottom-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleNavClick(index)}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="bottom-nav-icon" style={isActive ? { visibility: 'hidden' } : {}}>{item.icon}</span>
                <span className="bottom-nav-label">{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
