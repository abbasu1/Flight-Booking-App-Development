import React from 'react';

const Press = () => {
    const newsItems = [
        {
            id: 1,
            date: "October 15, 2024",
            title: "SkyHigh Announces New International Routes",
            snippet: "We are excited to expand our network with direct flights to Tokyo, Paris, and Sydney starting next month.",
            category: "Expansion"
        },
        {
            id: 2,
            date: "September 22, 2024",
            title: "SkyHigh Voted Best Airline for Customer Service",
            snippet: "Travelers have spoken! SkyHigh has been awarded the prestigious 'Best Customer Service' award for 2024.",
            category: "Awards"
        },
        {
            id: 3,
            date: "August 10, 2024",
            title: "Introducing Our New Sustainable Fuel Initiative",
            snippet: "SkyHigh is committed to a greener future. We are launching a new initiative to use 50% sustainable aviation fuel by 2030.",
            category: "Sustainability"
        }
    ];

    return (
        <div className="page-container">
            <div className="hero-section">
                <div className="container">
                    <h1>Press Room</h1>
                    <p className="hero-subtitle">Latest news and updates from SkyHigh.</p>
                </div>
            </div>

            <div className="container content-section">
                <div className="press-grid">
                    <div className="main-content">
                        <h2>Latest News</h2>
                        <div className="news-list">
                            {newsItems.map((item) => (
                                <div key={item.id} className="news-item">
                                    <div className="news-meta">
                                        <span className="news-date">{item.date}</span>
                                        <span className="news-category">{item.category}</span>
                                    </div>
                                    <h3>{item.title}</h3>
                                    <p>{item.snippet}</p>
                                    <a href="#" className="read-more">Read Full Story &rarr;</a>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="sidebar">
                        <div className="sidebar-widget">
                            <h3>Media Contact</h3>
                            <p>For press inquiries, please contact:</p>
                            <div className="contact-info">
                                <strong>Sarah Jones</strong>
                                <span>Head of Communications</span>
                                <a href="mailto:press@skyhigh.com">press@skyhigh.com</a>
                            </div>
                        </div>

                        <div className="sidebar-widget">
                            <h3>Media Kit</h3>
                            <p>Download our official logos, photos, and executive bios.</p>
                            <button className="btn btn-outline full-width">Download Media Kit</button>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .page-container {
          padding-bottom: 4rem;
        }

        .hero-section {
          background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80');
          background-size: cover;
          background-position: center;
          color: white;
          padding: 6rem 0;
          text-align: center;
          margin-bottom: 4rem;
        }

        .hero-section h1 {
          font-size: 3.5rem;
          margin-bottom: 1rem;
          font-weight: 800;
        }

        .hero-subtitle {
          font-size: 1.5rem;
          opacity: 0.9;
        }

        .content-section {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        .press-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 4rem;
        }

        .main-content h2 {
          font-size: 2rem;
          margin-bottom: 2rem;
          color: var(--text-primary);
          border-bottom: 2px solid var(--border);
          padding-bottom: 1rem;
        }

        .news-list {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        .news-item {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .news-meta {
          display: flex;
          gap: 1rem;
          font-size: 0.875rem;
          align-items: center;
        }

        .news-date {
          color: var(--text-tertiary);
        }

        .news-category {
          background: var(--bg-secondary);
          color: var(--text-secondary);
          padding: 0.25rem 0.75rem;
          border-radius: 1rem;
          font-weight: 500;
        }

        .news-item h3 {
          font-size: 1.5rem;
          color: var(--text-primary);
          font-weight: 700;
        }

        .news-item p {
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .read-more {
          color: var(--primary);
          font-weight: 600;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .read-more:hover {
          text-decoration: underline;
        }

        .sidebar {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .sidebar-widget {
          background: var(--bg-secondary);
          padding: 2rem;
          border-radius: 1rem;
        }

        .sidebar-widget h3 {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        .sidebar-widget p {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .contact-info a {
          color: var(--primary);
          text-decoration: none;
        }

        .full-width {
          width: 100%;
        }

        @media (max-width: 768px) {
          .press-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
      `}</style>
        </div>
    );
};

export default Press;
