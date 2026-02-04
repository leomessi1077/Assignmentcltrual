import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import DesignShowcase from '../components/DesignShowcase';

const Home = () => {
    return (
        <div className="home-page">
            <Navbar />
            <Hero />
            <div style={{ padding: '0 4rem', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '3rem', fontWeight: 400 }}>Recent Works</h2>
            </div>
            <DesignShowcase />

            <footer style={{ padding: '8rem 4rem', borderTop: '1px solid #222', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <h2 style={{
                    fontSize: 'clamp(3rem, 10vw, 12rem)',
                    lineHeight: 0.8,
                    fontFamily: '"Playfair Display", serif',
                    textTransform: 'uppercase',
                    marginBottom: '4rem',
                    opacity: 0.9
                }}>
                    Let's Talk
                </h2>
                <div style={{ display: 'flex', gap: '2rem', marginBottom: '4rem' }}>
                    <a href="#" style={{ fontSize: '1.2rem', textDecoration: 'underline' }}>Email</a>
                    <a href="#" style={{ fontSize: '1.2rem', textDecoration: 'underline' }}>Instagram</a>
                    <a href="#" style={{ fontSize: '1.2rem', textDecoration: 'underline' }}>X</a>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>© 2024 Design Studio. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Home;
