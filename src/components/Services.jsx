import { useEffect, useRef, useState } from 'react';

const servicesData = [
  {
    title: 'Web Development',
    description:
      'E-Commerce, Digital Platforms, Portfolio, scalable websites built for performance and business growth.',
    image: '/image.png_2K_202607140044 1.png',
    bullets: [
      'Admin Dashboards',
      'Responsive Design',
      'SEO Optimized',
      'Fast Loading',
      'CMS Integration',
    ],
  },
  {
    title: 'UI/UX Design',
    description: 'Creating intuitive and engaging digital experiences.',
    image: '/Two_iPhones_showing_fitness_app_202607140257 1.png',
    bullets: [
      'User Research',
      'Wireframing',
      'Interactive Prototypes',
      'Design Systems',
    ],
  },
  {
    title: 'Maintenance & Support',
    description:
      'Keeping your products secure, updated, and running smoothly.',
    image: '/Customer Service 1.png',
    bullets: [
      'Performance Optimization',
      'Security Updates',
      'Bug Fixes',
      'Technical Support',
    ],
  },
  {
    title: 'Software Optimization',
    description: 'Software tailored to your unique business needs.',
    image: '/Group 103.png',
    bullets: [
      'Business Automation',
      'Management Systems',
      'Internal Tools',
      'API Integrations',
    ],
  },
];

export default function Services() {
  const cardsRef = useRef([]);
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const cardObserver = new IntersectionObserver(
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
      if (card) cardObserver.observe(card);
    });

    return () => cardObserver.disconnect();
  }, []);

  return (
    <section
      className={`services-section ${isVisible ? 'visible' : ''}`}
      id="services"
      ref={sectionRef}
    >
      {/* Section Header */}
      <div className="services-header">
        <div className="services-title-wrapper">
          <span className="services-title-line" />
          <h2 className="services-title">What We Do</h2>
          <span className="services-title-line" />
        </div>
        <p className="services-subtitle">
          Everything you need to bring your ideas to life.
        </p>
      </div>

      {/* Services Cards Container */}
      <div className="services-container">
        {servicesData.map((service, index) => {
          const isEven = index % 2 === 1;
          return (
            <div
              key={service.title}
              className={`services-card ${isEven ? 'services-card-reverse' : ''}`}
              ref={(el) => (cardsRef.current[index] = el)}
            >
              {/* Text Content */}
              <div className="services-card-content">
                <h3 className="services-card-title">{service.title}</h3>
                <p className="services-card-desc">{service.description}</p>
                <ul className="services-card-bullets">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="services-bullet-item">
                      <span className="services-bullet-check">✓</span>
                      <span className="services-bullet-text">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Graphic/Illustration Container */}
              <div className="services-card-graphic">
                <div className="services-graphic-bg-circle" />
                <img
                  src={service.image}
                  alt={service.title}
                  className="services-graphic-img"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
