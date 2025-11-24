import React from 'react';
import { Calendar, Clock, MapPin, Plane, ArrowRight, CheckCircle2 } from 'lucide-react';

const MyBookings = () => {
  // Mock Data for two bookings
  const bookings = [
    {
      id: 'BK-789012',
      status: 'Upcoming',
      date: '2024-06-15',
      from: 'New York (JFK)',
      to: 'London (LHR)',
      airline: 'SkyHigh Airways',
      flightNumber: 'SH-101',
      departure: '08:00 AM',
      arrival: '04:00 PM',
      duration: '8h 00m',
      price: 450,
      passenger: 'John Doe',
      class: 'Business'
    },
    {
      id: 'BK-345678',
      status: 'Completed',
      date: '2024-02-10',
      from: 'Tokyo (HND)',
      to: 'San Francisco (SFO)',
      airline: 'Global Wings',
      flightNumber: 'GW-555',
      departure: '05:00 PM',
      arrival: '10:30 AM',
      duration: '9h 30m',
      price: 890,
      passenger: 'John Doe',
      class: 'Economy'
    }
  ];

  return (
    <div className="my-bookings-page">
      <div className="container">
        <div className="page-header animate-fade-in">
          <h1 className="page-title">My Bookings</h1>
          <p className="page-subtitle">Manage your upcoming and past flights</p>
        </div>

        <div className="bookings-list">
          {bookings.map((booking, index) => (
            <div
              key={booking.id}
              className="booking-card glass-card animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="booking-header">
                <div className="booking-id-group">
                  <span className="label">Booking Ref</span>
                  <span className="value">{booking.id}</span>
                </div>
                <div className={`booking-status ${booking.status.toLowerCase()}`}>
                  {booking.status === 'Completed' ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                  {booking.status}
                </div>
              </div>

              <div className="booking-body">
                <div className="route-display">
                  <div className="city">
                    <span className="code">{booking.from.split('(')[1].replace(')', '')}</span>
                    <span className="name">{booking.from.split(' (')[0]}</span>
                    <div className="time-group">
                      <span className="time">{booking.departure}</span>
                      <span className="date-small">{new Date(booking.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                    </div>
                  </div>

                  <div className="flight-path-container">
                    <div className="flight-info-top">
                      <span className="duration">{booking.duration}</span>
                      <span className="type">{booking.class}</span>
                    </div>
                    <div className="path-visual">
                      <div className="dot start"></div>
                      <div className="line"></div>
                      <Plane size={20} className="plane-icon" />
                      <div className="line"></div>
                      <div className="dot end"></div>
                    </div>
                    <div className="flight-num">{booking.airline} • {booking.flightNumber}</div>
                  </div>

                  <div className="city text-right">
                    <span className="code">{booking.to.split('(')[1].replace(')', '')}</span>
                    <span className="name">{booking.to.split(' (')[0]}</span>
                    <div className="time-group align-right">
                      <span className="time">{booking.arrival}</span>
                      <span className="date-small">
                        {/* Assuming same day arrival for simplicity, or next day logic could be added */}
                        {new Date(booking.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="booking-footer">
                  <div className="passenger-info">
                    <div className="avatar-placeholder">
                      {booking.passenger.charAt(0)}
                    </div>
                    <div className="passenger-details">
                      <span className="label">Passenger</span>
                      <span className="value">{booking.passenger}</span>
                    </div>
                  </div>

                  <div className="action-area">
                    <div className="price-tag">
                      <span className="currency">$</span>
                      <span className="amount">{booking.price}</span>
                    </div>
                    <button className="btn btn-outline btn-sm">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
                .my-bookings-page {
                    padding: 4rem 0;
                    min-height: 90vh;
                }

                .page-header {
                    margin-bottom: 3rem;
                    text-align: center;
                }

                .page-title {
                    font-size: 2.5rem;
                    font-weight: 800;
                    color: var(--primary);
                    margin-bottom: 0.5rem;
                    letter-spacing: -0.02em;
                }

                .page-subtitle {
                    color: var(--text-secondary);
                    font-size: 1.1rem;
                }

                .bookings-list {
                    display: flex;
                    flex-direction: column;
                    gap: 2.5rem;
                    max-width: 900px;
                    margin: 0 auto;
                }

                .booking-card {
                    border-radius: var(--radius-xl);
                    overflow: hidden;
                    transition: all var(--transition-normal);
                }

                .booking-card:hover {
                    transform: translateY(-5px) scale(1.01);
                    box-shadow: var(--shadow-xl);
                }

                .booking-header {
                    background: rgba(248, 250, 252, 0.5);
                    padding: 1rem 2rem;
                    border-bottom: 1px solid rgba(226, 232, 240, 0.6);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .booking-id-group {
                    display: flex;
                    flex-direction: column;
                }

                .booking-id-group .label {
                    font-size: 0.75rem;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    color: var(--text-tertiary);
                    font-weight: 600;
                }

                .booking-id-group .value {
                    font-family: 'Monaco', 'Consolas', monospace;
                    font-weight: 600;
                    color: var(--text-main);
                    font-size: 1rem;
                }

                .booking-status {
                    padding: 0.5rem 1rem;
                    border-radius: var(--radius-full);
                    font-size: 0.875rem;
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }

                .booking-status.upcoming {
                    background-color: rgba(59, 130, 246, 0.1);
                    color: var(--primary);
                    border: 1px solid rgba(59, 130, 246, 0.2);
                }

                .booking-status.completed {
                    background-color: rgba(148, 163, 184, 0.1);
                    color: var(--text-secondary);
                    border: 1px solid rgba(148, 163, 184, 0.2);
                }

                .booking-body {
                    padding: 2rem;
                }

                .route-display {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 2.5rem;
                }

                .city {
                    display: flex;
                    flex-direction: column;
                    gap: 0.25rem;
                    min-width: 140px;
                }

                .city.text-right {
                    align-items: flex-end;
                    text-align: right;
                }

                .city .code {
                    font-size: 3rem;
                    font-weight: 800;
                    background: linear-gradient(135deg, var(--primary), var(--primary-light));
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    line-height: 1;
                    letter-spacing: -0.02em;
                }

                .city .name {
                    font-size: 0.9rem;
                    color: var(--text-secondary);
                    font-weight: 500;
                }

                .time-group {
                    margin-top: 0.5rem;
                    display: flex;
                    flex-direction: column;
                }

                .time-group.align-right {
                    align-items: flex-end;
                }

                .city .time {
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: var(--text-main);
                }

                .city .date-small {
                    font-size: 0.8rem;
                    color: var(--text-tertiary);
                }

                .flight-path-container {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 0 3rem;
                    position: relative;
                }

                .flight-info-top {
                    display: flex;
                    justify-content: space-between;
                    width: 100%;
                    margin-bottom: 0.5rem;
                    font-size: 0.8rem;
                    color: var(--text-secondary);
                    font-weight: 500;
                }

                .path-visual {
                    width: 100%;
                    display: flex;
                    align-items: center;
                    position: relative;
                    height: 40px;
                }

                .path-visual .line {
                    flex: 1;
                    height: 2px;
                    background: repeating-linear-gradient(to right, var(--border) 0, var(--border) 6px, transparent 6px, transparent 10px);
                }

                .path-visual .dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background-color: var(--primary-light);
                }

                .plane-icon {
                    color: var(--accent);
                    margin: 0 10px;
                    transform: rotate(90deg);
                    filter: drop-shadow(0 2px 4px rgba(245, 158, 11, 0.3));
                }

                .flight-num {
                    margin-top: 0.5rem;
                    font-size: 0.85rem;
                    color: var(--text-tertiary);
                    background: var(--background);
                    padding: 0.25rem 0.75rem;
                    border-radius: 1rem;
                }

                .booking-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-top: 1.5rem;
                    border-top: 1px dashed var(--border);
                }

                .passenger-info {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }

                .avatar-placeholder {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, var(--accent), var(--accent-dark));
                    color: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 700;
                    font-size: 1.2rem;
                    box-shadow: var(--shadow-md);
                }

                .passenger-details {
                    display: flex;
                    flex-direction: column;
                }

                .passenger-details .label {
                    font-size: 0.7rem;
                    color: var(--text-tertiary);
                    text-transform: uppercase;
                }

                .passenger-details .value {
                    font-weight: 600;
                    color: var(--text-main);
                }

                .action-area {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                }

                .price-tag {
                    text-align: right;
                }

                .price-tag .currency {
                    font-size: 1rem;
                    font-weight: 600;
                    color: var(--text-secondary);
                    vertical-align: top;
                }

                .price-tag .amount {
                    font-size: 1.75rem;
                    font-weight: 800;
                    color: var(--text-main);
                }

                @media (max-width: 768px) {
                    .route-display {
                        flex-direction: column;
                        gap: 2rem;
                        text-align: center;
                    }
                    
                    .city.text-right {
                        align-items: center;
                        text-align: center;
                    }
                    
                    .flight-path-container {
                        width: 100%;
                        padding: 0;
                    }
                    
                    .path-visual {
                        display: none;
                    }
                    
                    .booking-footer {
                        flex-direction: column;
                        gap: 1.5rem;
                        align-items: flex-start;
                    }
                    
                    .action-area {
                        width: 100%;
                        justify-content: space-between;
                    }
                }
            `}</style>
    </div>
  );
};

export default MyBookings;
