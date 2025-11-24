import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, Home, Printer } from 'lucide-react';

const Confirmation = () => {
    const location = useLocation();
    const { flight, formData } = location.state || {};

    if (!flight) return <div>No booking found</div>;

    const bookingRef = Math.random().toString(36).substring(2, 8).toUpperCase();

    return (
        <div className="confirmation-page">
            <div className="container">
                <div className="success-card">
                    <div className="success-icon">
                        <CheckCircle size={64} color="white" />
                    </div>
                    <h1>Booking Confirmed!</h1>
                    <p className="subtitle">Thank you for booking with SkyHigh. Your flight is all set.</p>

                    <div className="booking-ref">
                        <span>Booking Reference:</span>
                        <span className="ref-code">{bookingRef}</span>
                    </div>

                    <div className="confirmation-details">
                        <div className="detail-group">
                            <h3>Passenger</h3>
                            <p>{formData.firstName} {formData.lastName}</p>
                            <p>{formData.email}</p>
                        </div>

                        <div className="detail-group">
                            <h3>Flight</h3>
                            <p>{flight.airline} - {flight.flightNumber}</p>
                            <p>{flight.departure} - {flight.arrival}</p>
                        </div>
                    </div>

                    <div className="action-buttons">
                        <Link to="/" className="btn btn-primary">
                            <Home size={20} />
                            Back to Home
                        </Link>
                        <button className="btn btn-outline" onClick={() => window.print()}>
                            <Printer size={20} />
                            Print Ticket
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
        .confirmation-page {
          padding: 4rem 0;
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .success-card {
          background: white;
          padding: 3rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-xl);
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
          position: relative;
          overflow: hidden;
        }

        .success-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 6px;
          background: var(--success);
        }

        .success-icon {
          width: 100px;
          height: 100px;
          background-color: var(--success);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 2rem;
          box-shadow: 0 10px 20px rgba(16, 185, 129, 0.3);
        }

        .success-card h1 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          color: var(--text-main);
        }

        .subtitle {
          color: var(--text-secondary);
          font-size: 1.125rem;
          margin-bottom: 2rem;
        }

        .booking-ref {
          background-color: var(--background);
          padding: 1.5rem;
          border-radius: var(--radius-md);
          margin-bottom: 2rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .ref-code {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: 2px;
          color: var(--primary);
        }

        .confirmation-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          text-align: left;
          margin-bottom: 3rem;
          padding: 2rem;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
        }

        .detail-group h3 {
          font-size: 0.875rem;
          text-transform: uppercase;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
          letter-spacing: 1px;
        }

        .detail-group p {
          font-weight: 500;
          margin-bottom: 0.25rem;
        }

        .action-buttons {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }

        @media (max-width: 600px) {
          .confirmation-details { grid-template-columns: 1fr; text-align: center; }
          .action-buttons { flex-direction: column; }
        }
      `}</style>
        </div>
    );
};

export default Confirmation;
