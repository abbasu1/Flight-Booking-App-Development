import React from 'react';

const Careers = () => {
    const openings = [
        {
            id: 1,
            title: "Senior Flight Attendant",
            department: "In-Flight Services",
            location: "New York, NY",
            type: "Full-time"
        },
        {
            id: 2,
            title: "Software Engineer",
            department: "Technology",
            location: "Remote / San Francisco",
            type: "Full-time"
        },
        {
            id: 3,
            title: "Aircraft Maintenance Technician",
            department: "Operations",
            location: "Chicago, IL",
            type: "Full-time"
        },
        {
            id: 4,
            title: "Customer Support Specialist",
            department: "Customer Experience",
            location: "Remote",
            type: "Part-time"
        }
    ];

    return (
        <div className="page-container">
            <div className="hero-section">
                <div className="container">
                    <h1>Join Our Crew</h1>
                    <p className="hero-subtitle">Build your career with SkyHigh.</p>
                </div>
            </div>

            <div className="container content-section">
                <div className="intro-text">
                    <h2>Why Work With Us?</h2>
                    <p>
                        We are a team of passionate individuals dedicated to redefining the travel industry.
                        We offer competitive salaries, comprehensive benefits, and a culture that values diversity, inclusion, and growth.
                        Come fly with us!
                    </p>
                </div>

                <div className="openings-section">
                    <h2>Current Openings</h2>
                    <div className="openings-list">
                        {openings.map((job) => (
                            <div key={job.id} className="job-card">
                                <div className="job-info">
                                    <h3>{job.title}</h3>
                                    <div className="job-meta">
                                        <span className="department">{job.department}</span>
                                        <span className="separator">•</span>
                                        <span className="location">{job.location}</span>
                                        <span className="separator">•</span>
                                        <span className="type">{job.type}</span>
                                    </div>
                                </div>
                                <button className="btn btn-primary">Apply Now</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
        .page-container {
          padding-bottom: 4rem;
        }

        .hero-section {
          background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80');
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
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        .intro-text {
          text-align: center;
          margin-bottom: 4rem;
        }

        .intro-text h2 {
          font-size: 2.5rem;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
        }

        .intro-text p {
          font-size: 1.2rem;
          color: var(--text-secondary);
          line-height: 1.8;
          max-width: 800px;
          margin: 0 auto;
        }

        .openings-section h2 {
          font-size: 2rem;
          margin-bottom: 2rem;
          color: var(--text-primary);
        }

        .openings-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .job-card {
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.2s ease;
        }

        .job-card:hover {
          box-shadow: var(--shadow-md);
          border-color: var(--primary-light);
          transform: translateX(5px);
        }

        .job-info h3 {
          font-size: 1.25rem;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .job-meta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .separator {
          color: var(--text-tertiary);
        }

        .department {
          color: var(--primary);
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .job-card {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.5rem;
          }
          
          .job-card button {
            width: 100%;
          }
        }
      `}</style>
        </div>
    );
};

export default Careers;
