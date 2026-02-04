import React from 'react';
import { motion } from 'framer-motion';
import Aperture from './Aperture';

const Hero = () => {
    return (
        <section style={{
            height: '80vh',
            display: 'flex',
            alignItems: 'center',
            padding: '0 4rem',
            position: 'relative'
        }}>
            <div style={{ maxWidth: '800px' }}>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{
                        fontSize: '0.9rem',
                        letterSpacing: '0.2em',
                        marginBottom: '1rem',
                        textTransform: 'uppercase',
                        color: 'var(--text-secondary)'
                    }}
                >
                    Creative Technology
                </motion.p>
                <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{
                        fontSize: 'clamp(3rem, 5vw, 6rem)',
                        lineHeight: 1.1,
                        marginBottom: '2rem',
                        fontFamily: 'var(--font-main)'
                    }}
                >
                    Digital Design <br /> Production <motion.span
                        initial={{ opacity: 0, x: -20, filter: "blur(10px)" }}
                        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                        style={{ fontFamily: '"Great Vibes", cursive', fontWeight: 400, display: 'inline-block', color: '#fff', whiteSpace: 'nowrap', fontSize: '1.2em' }}
                    >
                        Studio
                    </motion.span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    style={{ maxWidth: '500px', color: 'var(--text-secondary)', lineHeight: 1.6 }}
                >
                    We join as a digital production partner for an immersive and creative expression of web design, art direction, and brand design.
                </motion.p>
            </div>
        </section>
    );
};

export default Hero;
