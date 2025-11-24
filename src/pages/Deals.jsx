import React from 'react';
import { Tag, Clock, ArrowRight } from 'lucide-react';

const Deals = () => {
    const deals = [
        {
            id: 1,
            destination: 'Bali, Indonesia',
            image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
            price: 599,
            originalPrice: 899,
            expiresIn: '2 days',
            description: 'Experience the magic of Bali with this exclusive offer.'
        },
        {
            id: 2,
            destination: 'Rome, Italy',
            image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
            price: 450,
            originalPrice: 750,
            expiresIn: '5 days',
            description: 'Explore the ancient ruins and delicious cuisine of Rome.'
        },
        {
            id: 3,
            destination: 'Kyoto, Japan',
            image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
            price: 780,
            originalPrice: 1200,
            expiresIn: '1 week',
            description: 'Immerse yourself in the culture and beauty of Kyoto.'
        },
        {
            id: 4,
            destination: 'Santorini, Greece',
            image: 'https://images.unsplash.com/photo-1613395877344-13d4c280d288?auto=format&fit=crop&w=800&q=80',
            price: 620,
            originalPrice: 950,
            expiresIn: '3 days',
            description: 'Relax on the stunning beaches of Santorini.'
        }
    ];

    return (
        <div className="deals-page">
            <div className="container">
                <div className="page-header">
                    <h1 className="page-title">Exclusive Deals</h1>
                    <p className="page-subtitle">Limited time offers on top destinations</p>
                </div>

                <div className="deals-grid">
                    {deals.map(deal => (
                        <div key={deal.id} className="deal-card">
                            <div className="deal-image" style={{ backgroundImage: `url(${deal.image})` }}>
                                <div className="discount-tag">
                                    <Tag size={14} />
                                    {Math.round(((deal.originalPrice - deal.price) / deal.originalPrice) * 100)}% OFF
                                </div>
                            </div>
                            <div className="deal-content">
                                <div className="deal-header">
                                    <h3>{deal.destination}</h3>
                                    <div className="price-block">
                                        <span className="original-price">${deal.originalPrice}</span>
                                        <span className="current-price">${deal.price}</span>
                                    </div>
                                </div>
                                <p className="deal-description">{deal.description}</p>
                                <div className="deal-footer">
                                    <div className="expires-in">
                                        <Clock size={16} />
                                        <span>Ends in {deal.expiresIn}</span>
                                    </div>
                                    <button className="btn btn-primary btn-sm">
                                        View Deal <ArrowRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        .deals-page {
          padding: 4rem 0;
          background-color: var(--background);
          min-height: 80vh;
        }

        .page-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .page-title {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          color: var(--text-main);
        }

        .page-subtitle {
          color: var(--text-secondary);
          font-size: 1.125rem;
        }

        .deals-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 2rem;
        }

        .deal-card {
          background: white;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          transition: transform var(--transition-normal);
          border: 1px solid var(--border);
        }

        .deal-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-xl);
        }

        .deal-image {
          height: 200px;
          background-size: cover;
          background-position: center;
          position: relative;
        }

        .discount-tag {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background-color: var(--accent);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: 0.875rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: var(--shadow-sm);
        }

        .deal-content {
          padding: 1.5rem;
        }

        .deal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .deal-header h3 {
          font-size: 1.25rem;
          font-weight: 700;
          max-width: 60%;
        }

        .price-block {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .original-price {
          text-decoration: line-through;
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .current-price {
          color: var(--primary);
          font-size: 1.5rem;
          font-weight: 700;
        }

        .deal-description {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .deal-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }

        .expires-in {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--error);
          font-size: 0.875rem;
          font-weight: 500;
        }
      `}</style>
        </div>
    );
};

export default Deals;
