import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { authService } from '../services/authService';
import styles from './Login.module.css'; // Reusing login styles

const ForgotPassword = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            await authService.forgotPassword(email);
            setIsSubmitted(true);
        } catch (err) {
            setError('Failed to process request. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isSubmitted) {
        return (
            <div className={styles.page}>
                <div className={styles.card}>
                    <div className={styles.hero} style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
                        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                            <CheckCircle size={48} color="white" />
                        </div>
                        <h1 className={styles.heroTitle}>Check your email</h1>
                        <p className={styles.heroSubtitle}>
                            We've sent password reset instructions to {email}
                        </p>
                    </div>
                    <div className={styles.form}>
                        <Link to="/login" className={styles.btnPrimary} style={{ textDecoration: 'none', textAlign: 'center' }}>
                            <ArrowLeft size={20} />
                            <span>Return to Login</span>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <div className={styles.hero}>
                    <h1 className={styles.heroTitle}>Forgot Password?</h1>
                    <p className={styles.heroSubtitle}>
                        Enter your email or user ID to reset your password
                    </p>
                </div>

                <div className={styles.form}>
                    {error && (
                        <div className={styles.errorAlert}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className={styles.formSpace}>
                        <div>
                            <label className={styles.label}>Email or User ID</label>
                            <div className={styles.relative}>
                                <div className={styles.iconWrapper}>
                                    <Mail size={20} className={styles.icon} />
                                </div>
                                <input
                                    type="text"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={styles.input}
                                    placeholder="Enter your email"
                                    required
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className={styles.btnPrimary}
                            disabled={isLoading}
                        >
                            <span>{isLoading ? "Sending..." : "Reset Password"}</span>
                            <ArrowRight size={20} />
                        </button>

                        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                            <Link to="/login" className={styles.forgotLink} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                <ArrowLeft size={16} />
                                <span>Back to Login</span>
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
