import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

const SignUp = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate signup
        setTimeout(() => {
            navigate('/');
        }, 1000);
    };

    return (
        <div className="auth-page">
            <div className="container">
                <div className="auth-card">
                    <div className="auth-header">
                        <h1>Create Account</h1>
                        <p>Join SkyHigh today and start your journey.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Full Name</label>
                            <div className="input-wrapper">
                                <User size={20} className="input-icon" />
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Email Address</label>
                            <div className="input-wrapper">
                                <Mail size={20} className="input-icon" />
                                <input
                                    type="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <div className="input-wrapper">
                                <Lock size={20} className="input-icon" />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Confirm Password</label>
                            <div className="input-wrapper">
                                <Lock size={20} className="input-icon" />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary w-full mt-4">
                            Create Account <ArrowRight size={20} />
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p>Already have an account? <Link to="/login">Sign in</Link></p>
                    </div>
                </div>
            </div>
            <style jsx>{`
        :root {
          --primary: #3b82f6; /* Blue-500 */
          --text-main: #1f2937; /* Gray-800 */
          --text-secondary: #6b7280; /* Gray-500 */
        }

        .auth-page {
          padding: 4rem 0;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-image: url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          position: relative;
        }

        .auth-page::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(8px);
        }

        .container {
          position: relative;
          z-index: 1;
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .auth-card {
          background: rgba(255, 255, 255, 0.95);
          padding: 3rem;
          border-radius: 24px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          width: 100%;
          max-width: 480px;
          border: 1px solid rgba(255, 255, 255, 0.5);
          backdrop-filter: blur(10px);
          animation: slideUp 0.5s ease-out;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .auth-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .auth-header h1 {
          font-size: 2.25rem;
          margin-bottom: 0.75rem;
          color: var(--text-main);
          font-weight: 800;
          letter-spacing: -0.025em;
        }

        .auth-header p {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .input-wrapper {
          position: relative;
          transition: transform 0.2s;
        }

        .input-wrapper:focus-within {
          transform: translateY(-2px);
        }

        .input-icon {
          position: absolute;
          left: 1.25rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-secondary);
          transition: color 0.2s;
        }

        .input-wrapper:focus-within .input-icon {
          color: var(--primary);
        }

        .input-wrapper input {
          width: 100%;
          padding: 1rem 1rem 1rem 3.5rem;
          border: 2px solid transparent;
          background-color: #f1f5f9;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.2s;
        }

        .input-wrapper input:focus {
          outline: none;
          background-color: white;
          border-color: var(--primary);
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
        }

        .btn-primary {
          padding: 1rem;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          letter-spacing: 0.025em;
          box-shadow: 0 10px 15px -3px rgba(59, 130, 246, 0.3);
          transition: all 0.3s;
          background-color: var(--primary);
          color: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 25px -5px rgba(59, 130, 246, 0.4);
        }

        .auth-footer {
          margin-top: 2.5rem;
          text-align: center;
          font-size: 1rem;
          color: var(--text-secondary);
          padding-top: 1.5rem;
          border-top: 1px solid rgba(0,0,0,0.05);
        }

        .auth-footer a {
          color: var(--primary);
          font-weight: 700;
          margin-left: 0.25rem;
        }

        .auth-footer a:hover {
          text-decoration: underline;
        }
      `}</style>
        </div>
    );
};

export default SignUp;
