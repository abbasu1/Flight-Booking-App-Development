import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Clock, ArrowRight, Filter } from 'lucide-react';

const SearchResults = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const searchParams = location.state || { from: 'New York', to: 'London', date: '2024-05-20', passengers: 1 };

    // Mock Data
    const flights = [
        {
            id: 1,
            airline: 'SkyHigh Airways',
            flightNumber: 'SH-101',
            departure: '08:00 AM',
            arrival: '04:00 PM',
            duration: '8h 00m',
            price: 450,
            stops: 'Non-stop'
        },
        {
            id: 2,
            airline: 'Oceanic Airlines',
            flightNumber: 'OA-815',
            departure: '10:30 AM',
            arrival: '08:45 PM',
            duration: '10h 15m',
            price: 380,
            stops: '1 Stop'
        },
        {
            id: 3,
            airline: 'Global Wings',
            flightNumber: 'GW-202',
            departure: '06:15 PM',
            arrival: '06:30 AM',
            duration: '7h 15m',
            price: 520,
            stops: 'Non-stop'
        },
        {
            id: 4,
            airline: 'Air Connect',
            flightNumber: 'AC-404',
            departure: '01:00 PM',
            arrival: '11:30 PM',
            duration: '10h 30m',
            price: 320,
            stops: '1 Stop'
        }
    ];

    const handleSelect = (flight) => {
        navigate('/booking', { state: { flight, ...searchParams } });
    };

    return (
        <div className="results-page">
            <div className="bg-header">
                <div className="container">
                    <div className="search-summary">
                        <h1>{searchParams.from} to {searchParams.to}</h1>
                        <p>{new Date(searchParams.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} • {searchParams.passengers} Passenger(s)</p>
                    </div>
                </div>
            </div>

            <div className="container main-layout">
                <aside className="filters">
                    <div className="filter-card">
                        <div className="filter-header">
                            <Filter size={18} />
                            <h3>Filters</h3>
                        </div>

                        <div className="filter-group">
                            <h4>Stops</h4>
                            <label><input type="checkbox" defaultChecked /> Non-stop</label>
                            <label><input type="checkbox" defaultChecked /> 1 Stop</label>
                            <label><input type="checkbox" defaultChecked /> 2+ Stops</label>
                        </div>

                        <div className="filter-group">
                            <h4>Airlines</h4>
                            <label><input type="checkbox" defaultChecked /> SkyHigh Airways</label>
                            <label><input type="checkbox" defaultChecked /> Oceanic Airlines</label>
                            <label><input type="checkbox" defaultChecked /> Global Wings</label>
                        </div>

                        <div className="filter-group">
                            <h4>Price Range</h4>
                            <input type="range" min="200" max="1000" className="range-slider" />
                            <div className="price-labels">
                                <span>$200</span>
                                <span>$1000</span>
                            </div>
                        </div>
                    </div>
                </aside>

                <div className="results-list">
                    {flights.map(flight => (
                        <div key={flight.id} className="flight-card">
                            <div className="flight-info">
                                <div className="airline-info">
                                    <div className="airline-logo"></div>
                                    <div>
                                        <h4>{flight.airline}</h4>
                                        <span className="flight-number">{flight.flightNumber}</span>
                                    </div>
                                </div>

                                <div className="route-info">
                                    <div className="time-loc">
                                        <span className="time">{flight.departure}</span>
                                        <span className="code">{searchParams.from.substring(0, 3).toUpperCase()}</span>
                                    </div>

                                    <div className="duration-bar">
                                        <span className="duration">{flight.duration}</span>
                                        <div className="line">
                                            <div className="dot start"></div>
                                            <div className="dot end"></div>
                                        </div>
                                        <span className="stops">{flight.stops}</span>
                                    </div>

                                    <div className="time-loc">
                                        <span className="time">{flight.arrival}</span>
                                        <span className="code">{searchParams.to.substring(0, 3).toUpperCase()}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flight-price">
                                <span className="price">${flight.price}</span>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => handleSelect(flight)}
                                >
                                    Select <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        .bg-header {
          background-color: #1e293b;
          color: white;
          padding: 3rem 0;
          margin-bottom: 2rem;
        }

        .search-summary h1 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .search-summary p {
          color: #94a3b8;
        }

        .main-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 2rem;
          padding-bottom: 4rem;
        }

        .filter-card {
          background: white;
          padding: 1.5rem;
          border-radius: var(--radius-lg);
          border: 1px solid var(--border);
          position: sticky;
          top: 100px;
        }

        .filter-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border);
        }

        .filter-group {
          margin-bottom: 1.5rem;
        }

        .filter-group h4 {
          font-size: 0.875rem;
          margin-bottom: 0.75rem;
        }

        .filter-group label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
          color: var(--text-secondary);
          cursor: pointer;
        }

        .range-slider {
          width: 100%;
        }

        .price-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-top: 0.5rem;
        }

        .results-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .flight-card {
          background: white;
          border-radius: var(--radius-lg);
          border: 1px solid var(--border);
          padding: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: transform var(--transition-fast), box-shadow var(--transition-fast);
        }

        .flight-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-light);
        }

        .flight-info {
          display: flex;
          align-items: center;
          gap: 3rem;
          flex: 1;
        }

        .airline-info {
          display: flex;
          align-items: center;
          gap: 1rem;
          min-width: 180px;
        }

        .airline-logo {
          width: 40px;
          height: 40px;
          background-color: var(--background);
          border-radius: 50%;
        }

        .flight-number {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .route-info {
          display: flex;
          align-items: center;
          gap: 2rem;
          flex: 1;
        }

        .time-loc {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .time {
          font-weight: 700;
          font-size: 1.125rem;
        }

        .code {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .duration-bar {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          min-width: 120px;
        }

        .duration {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .line {
          width: 100%;
          height: 2px;
          background-color: var(--border);
          position: relative;
        }

        .dot {
          width: 8px;
          height: 8px;
          background-color: var(--border);
          border-radius: 50%;
          position: absolute;
          top: -3px;
        }

        .dot.start { left: 0; }
        .dot.end { right: 0; }

        .stops {
          font-size: 0.75rem;
          color: var(--primary);
        }

        .flight-price {
          padding-left: 2rem;
          border-left: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.5rem;
          min-width: 150px;
        }

        .price {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-main);
        }

        @media (max-width: 768px) {
          .main-layout { grid-template-columns: 1fr; }
          .filters { display: none; }
          .flight-card { flex-direction: column; gap: 1.5rem; }
          .flight-info { flex-direction: column; gap: 1.5rem; width: 100%; }
          .route-info { width: 100%; justify-content: space-between; }
          .flight-price { width: 100%; border-left: none; border-top: 1px solid var(--border); padding-left: 0; padding-top: 1rem; flex-direction: row; justify-content: space-between; align-items: center; }
        }
      `}</style>
        </div>
    );
};

export default SearchResults;
