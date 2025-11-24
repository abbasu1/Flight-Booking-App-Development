import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, MapPin, Users } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useState({
        from: '',
        to: '',
        date: '',
        passengers: 1
    });

    const handleSearch = (e) => {
        e.preventDefault();
        navigate('/results', { state: searchParams });
    };

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Discover Your Next <br />
                            <span className="text-gradient">Adventure</span>
                        </h1>
                        <p className="hero-subtitle">
                            Premium flights to over 500 destinations worldwide.
                            Experience comfort and luxury at 30,000 feet.
                        </p>
                    </div>

                    <div className="search-card">
                        <form onSubmit={handleSearch} className="search-form">
                            <div className="form-group">
                                <label>From</label>
                                <div className="input-wrapper">
                                    <MapPin size={20} className="input-icon" />
                                    <input
                                        type="text"
                                        placeholder="New York (JFK)"
                                        value={searchParams.from}
                                        onChange={(e) => setSearchParams({ ...searchParams, from: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>To</label>
                                <div className="input-wrapper">
                                    <MapPin size={20} className="input-icon" />
                                    <input
                                        type="text"
                                        placeholder="London (LHR)"
                                        value={searchParams.to}
                                        onChange={(e) => setSearchParams({ ...searchParams, to: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Date</label>
                                <div className="input-wrapper">
                                    <Calendar size={20} className="input-icon" />
                                    <input
                                        type="date"
                                        value={searchParams.date}
                                        onChange={(e) => setSearchParams({ ...searchParams, date: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Passengers</label>
                                <div className="input-wrapper">
                                    <Users size={20} className="input-icon" />
                                    <select
                                        value={searchParams.passengers}
                                        onChange={(e) => setSearchParams({ ...searchParams, passengers: e.target.value })}
                                    >
                                        {[1, 2, 3, 4, 5, 6].map(num => (
                                            <option key={num} value={num}>{num} Passenger{num > 1 ? 's' : ''}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary search-btn">
                                <Search size={20} />
                                Search Flights
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Popular Destinations */}
            <section className="destinations-section">
                <div className="container">
                    <h2 className="section-title">Popular Destinations</h2>
                    <div className="destinations-grid">
                        {[
                            { city: 'Paris', country: 'France', price: '$450', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80' },
                            { city: 'Tokyo', country: 'Japan', price: '$890', image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80' },
                            { city: 'Dubai', country: 'UAE', price: '$650', image: 'https://images.unsplash.com/photo-1512453979798-5ea932a23644?auto=format&fit=crop&w=800&q=80' },
                            { city: 'New York', country: 'USA', price: '$320', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80' }
                        ].map((dest, index) => (
                            <div key={index} className="destination-card">
                                <div className="destination-image" style={{ backgroundImage: `url(${dest.image})` }}>
                                    <div className="destination-overlay">
                                        <span className="destination-price">from {dest.price}</span>
                                    </div>
                                </div>
                                <div className="destination-info">
                                    <h3>{dest.city}</h3>
                                    <p>{dest.country}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <style>{`
        .hero {
          background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          min-height: 600px;
          display: flex;
          align-items: center;
          position: relative;
          padding: 4rem 0;
        }

        .hero-content {
          max-width: 600px;
          margin-bottom: 3rem;
          color: white;
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }

        .text-gradient {
          background: linear-gradient(to right, #60a5fa, #a78bfa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          opacity: 0.9;
          line-height: 1.6;
        }

        .search-card {
          background: white;
          padding: 2rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-xl);
        }

        .search-form {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)) auto;
          gap: 1.5rem;
          align-items: end;
        }

        .form-group label {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          color: var(--text-secondary);
        }

        .input-wrapper input,
        .input-wrapper select {
          width: 100%;
          padding: 0.875rem 1rem 0.875rem 3rem;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          font-size: 1rem;
          transition: all var(--transition-fast);
          background-color: var(--background);
        }

        .input-wrapper input:focus,
        .input-wrapper select:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
          background-color: white;
        }

        .search-btn {
          height: 50px;
          font-size: 1.1rem;
        }

        .destinations-section {
          padding: 5rem 0;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 3rem;
          text-align: center;
        }

        .destinations-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .destination-card {
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: white;
          box-shadow: var(--shadow-md);
          transition: transform var(--transition-normal);
          cursor: pointer;
        }

        .destination-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-xl);
        }

        .destination-image {
          height: 250px;
          background-size: cover;
          background-position: center;
          position: relative;
        }

        .destination-overlay {
          position: absolute;
          bottom: 1rem;
          right: 1rem;
          background: rgba(0,0,0,0.7);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          backdrop-filter: blur(4px);
        }

        .destination-price {
          color: white;
          font-weight: 600;
          font-size: 0.875rem;
        }

        .destination-info {
          padding: 1.5rem;
        }

        .destination-info h3 {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }

        .destination-info p {
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 2.5rem; }
          .search-form { grid-template-columns: 1fr; }
          .search-btn { width: 100%; }
        }
      `}</style>
        </div>
    );
};

export default Home;
