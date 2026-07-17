import { useRef, useEffect } from 'react';

const projects = [
  {
    title: 'Rent & Go',
    description:
      'Premium car rental platform with seamless booking, fleet showcase, and responsive multi-language support across the UAE.',
    url: 'https://rent-go.ae/',
    tags: ['Web App', 'UI/UX', 'Full-Stack'],
  },
  {
    title: 'Royal Cars',
    description:
      'Dark-themed luxury car dealership website with immersive gallery, vehicle catalog, and premium brand identity.',
    url: 'https://royal-ccrs.vercel.app/',
    tags: ['Website', 'Branding', 'Front-End'],
  },
];

export default function Portfolio() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="portfolio-section" id="portfolio" ref={sectionRef}>
      <div className="portfolio-line portfolio-line--left" />
      <div className="portfolio-line portfolio-line--right" />

      <h2 className="portfolio-heading">Our Work</h2>

      <p className="portfolio-sub">
        Explore some of the products we've built for our clients.
      </p>

      <div className="portfolio-grid-wrap">
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-card"
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <div className="portfolio-card-preview">
                <iframe
                  src={project.url}
                  title={project.title}
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms"
                />
                <div className="portfolio-card-shine" />
                <div className="portfolio-card-fade" />
              </div>

              <div className="portfolio-card-body">
                <h3 className="portfolio-card-title">{project.title}</h3>
                <p className="portfolio-card-desc">{project.description}</p>
                <div className="portfolio-card-pills">
                  {project.tags.map((tag) => (
                    <span key={tag} className="portfolio-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
