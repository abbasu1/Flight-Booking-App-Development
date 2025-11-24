import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, User, ShieldCheck } from 'lucide-react';

const Booking = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { flight, ...searchParams } = location.state || {};

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            navigate('/confirmation', { state: { flight, formData } });
        }, 1500);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    if (!flight) return <div>No flight selected</div>;

    return (
        <div className="booking-page">
            <div className="container">
                <h1 className="page-title">Complete Your Booking</h1>

                <div className="booking-layout">
                    <div className="booking-form-section">
                        <form onSubmit={handleSubmit}>
                            {/* Passenger Details */}
                            <div className="card mb-4">
                                <div className="card-header">
                                    <User size={20} className="text-primary" />
                                    <h2>Passenger Details</h2>
                                </div>
                                <div className="card-body">
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>First Name</label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                required
                                                className="form-input"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Last Name</label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                required
                                                className="form-input"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="form-input"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Phone Number</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                                className="form-input"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Payment Details */}
                            <div className="card mb-4">
                                <div className="card-header">
                                    <CreditCard size={20} className="text-primary" />
                                    <h2>Payment Details</h2>
                                </div>
                                <div className="card-body">
                                    <div className="form-group mb-4">
                                        <label>Card Number</label>
                                        <input
                                            type="text"
                                            name="cardNumber"
                                            placeholder="0000 0000 0000 0000"
                                            value={formData.cardNumber}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                        />
                                    </div>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>Expiry Date</label>
                                            <input
                                                type="text"
                                                name="expiry"
                                                placeholder="MM/YY"
                                                value={formData.expiry}
                                                onChange={handleChange}
                                                required
                                                className="form-input"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>CVV</label>
                                            <input
                                                type="text"
                                                name="cvv"
                                                placeholder="123"
                                                value={formData.cvv}
                                                onChange={handleChange}
                                                required
                                                className="form-input"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary btn-lg w-full">
                                <ShieldCheck size={20} />
                                Confirm Booking (${flight.price})
                            </button>
                        </form>
                    </div>

                    {/* Sidebar Summary */}
                    <div className="booking-summary">
                        <div className="card sticky-summary">
                            <div className="card-header">
                                <h2>Flight Summary</h2>
                            </div>
                            <div className="card-body">
                                <div className="summary-flight-info">
                                    <div className="summary-route">
                                        <span className="code">{searchParams.from.substring(0, 3).toUpperCase()}</span>
                                        <div className="line"></div>
                                        <span className="code">{searchParams.to.substring(0, 3).toUpperCase()}</span>
                                    </div>
                                    <div className="summary-times">
                                        <div>
                                            <p className="label">Departure</p>
                                            <p className="value">{flight.departure}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="label">Arrival</p>
                                            <p className="value">{flight.arrival}</p>
                                        </div>
                                    </div>
                                    <div className="summary-details">
                                        <p>{flight.airline}</p>
                                        <p>{flight.flightNumber}</p>
                                        <p>{flight.duration}</p>
                                    </div>
                                </div>

                                <div className="summary-total">
                                    <span>Total Price</span>
                                    <span className="total-price">${flight.price}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .booking-page {
          padding: 3rem 0;
          background-color: var(--background);
        }

        .page-title {
          margin-bottom: 2rem;
          font-size: 2rem;
        }

        .booking-layout {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
        }

        .card-header {
          padding: 1.5rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .card-header h2 {
          font-size: 1.25rem;
          margin: 0;
        }

        .card-body {
          padding: 1.5rem;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          font-size: 0.875rem;
        }

        .form-input {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          font-size: 1rem;
          transition: border-color var(--transition-fast);
        }

        .form-input:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .sticky-summary {
          position: sticky;
          top: 100px;
        }

        .summary-route {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          font-weight: 700;
          font-size: 1.5rem;
        }

        .summary-route .line {
          flex: 1;
          height: 2px;
          background: var(--border);
          margin: 0 1rem;
          position: relative;
        }

        .summary-route .line::after {
          content: '✈';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(90deg);
          background: white;
          padding: 0 0.5rem;
          color: var(--text-secondary);
          font-size: 1rem;
        }

        .summary-times {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1.5rem;
        }

        .label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-bottom: 0.25rem;
        }

        .value {
          font-weight: 600;
        }

        .summary-details {
          padding: 1rem;
          background-color: var(--background);
          border-radius: var(--radius-md);
          margin-bottom: 1.5rem;
          font-size: 0.875rem;
          color: var(--text-secondary);
          display: flex;
          justify-content: space-between;
        }

        .summary-total {
          border-top: 1px solid var(--border);
          padding-top: 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 700;
        }

        .total-price {
          font-size: 1.5rem;
          color: var(--primary);
        }

        .w-full { width: 100%; }
        .text-right { text-align: right; }

        @media (max-width: 768px) {
          .booking-layout { grid-template-columns: 1fr; }
          .form-grid { grid-template-columns: 1fr; }
        }
      `}</style>
        </div>
    );
};

export default Booking;
