import React from 'react';

const AboutUs = () => {
    return (
        <div className="page-container">
            <div className="hero-section">
                <div className="container">
                    <h1>About SkyHigh</h1>
                    <p className="hero-subtitle">Elevating your travel experience since 2024.</p>
                </div>
            </div>

            <div className="container content-section">
                <div className="grid-layout">
                    <div className="text-content">
                        <h2>Our Mission</h2>
                        <p>
                            At SkyHigh, we believe that travel is more than just getting from point A to point B.
                            It's about the journey, the experiences, and the memories you create along the way.
                            Our mission is to make premium travel accessible, comfortable, and unforgettable for everyone.
                        </p>
                        <p>
                            We are dedicated to providing exceptional service, top-tier safety, and a seamless booking experience.
                            Whether you're traveling for business or leisure, SkyHigh is here to ensure your journey is as smooth as the clouds we fly through.
                        </p>
                    </div>
                    <div className="image-content">
                        <img src="https://images.unsplash.com/photo-1542296332-2e44a996aa0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Airplane in the sky" className="rounded-image" />
                    </div>
                </div>

                <div className="values-section">
                    <h2>Our Core Values</h2>
                    <div className="values-grid">
                        <div className="value-card">
                            <h3>Safety First</h3>
                            <p>Your safety is our top priority. We adhere to the strictest safety standards in the industry.</p>
                        </div>
                        <div className="value-card">
                            <h3>Customer Centric</h3>
                            <p>We put our customers at the heart of everything we do, ensuring a personalized experience.</p>
                        </div>
                        <div className="value-card">
                            <h3>Innovation</h3>
                            <p>We constantly innovate to bring you the latest in travel technology and comfort.</p>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .page-container {
          padding-bottom: 4rem;
        }
        
        .hero-section {
          background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80');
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

        .grid-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          margin-bottom: 6rem;
        }

        .text-content h2 {
          font-size: 2.5rem;
          color: var(--text-primary);
          margin-bottom: 1.5rem;
        }

        .text-content p {
          font-size: 1.1rem;
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .rounded-image {
          width: 100%;
          border-radius: 1rem;
          box-shadow: var(--shadow-lg);
        }

        .values-section {
          text-align: center;
        }

        .values-section h2 {
          font-size: 2.5rem;
          margin-bottom: 3rem;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .value-card {
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: var(--shadow-md);
          transition: transform 0.3s ease;
        }

        .value-card:hover {
          transform: translateY(-5px);
        }

        .value-card h3 {
          color: var(--primary);
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }

        .value-card p {
          color: var(--text-secondary);
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .grid-layout {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .hero-section h1 {
            font-size: 2.5rem;
          }
        }
      `}</style>
        </div>
    );
};

export default AboutUs;
