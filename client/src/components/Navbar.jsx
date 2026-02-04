import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Logo - Absolute Position (Scrolls away) */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                padding: '2rem 4rem',
                zIndex: 100, // Above hero
                pointerEvents: 'none', // Allow clicks through empty space
                mixBlendMode: 'difference',
                color: '#fff'
            }}>
                <div className="logo" style={{ fontSize: '2rem', fontWeight: 600, letterSpacing: '0.05em', fontFamily: '"Playfair Display", serif', textTransform: 'uppercase', pointerEvents: 'auto' }}>
                    DESIGN
                </div>
            </div>

            {/* Menu Icon - Fixed Position (Stays on screen) */}
            <div style={{
                position: 'fixed',
                top: 0,
                right: 0,
                padding: '2rem 4rem',
                zIndex: 101, 
                mixBlendMode: 'difference',
                color: '#fff'
            }}>
                <div className="menu-icon" onClick={() => setIsOpen(!isOpen)} style={{ cursor: 'pointer', fontSize: '2rem' }}>
                    {isOpen ? <FiX /> : <FiMenu />}
                </div>
            </div>

            {/* Menu Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            width: '400px',
                            height: '100vh',
                            background: 'rgba(5, 5, 5, 0.95)',
                            backdropFilter: 'blur(20px)',
                            zIndex: 99,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'flex-start',
                            paddingLeft: '4rem',
                            borderLeft: '1px solid rgba(255,255,255,0.1)'
                        }}
                    >
                        <nav style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {['Work', 'Studio', 'Contact'].map((item, index) => (
                                <motion.a
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    initial={{ x: 50, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: 50, opacity: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                                    style={{
                                        color: '#fff',
                                        textDecoration: 'none',
                                        fontSize: '3rem',
                                        fontFamily: '"Playfair Display", serif',
                                        fontWeight: 400,
                                        cursor: 'pointer',
                                        display: 'block'
                                    }}
                                    whileHover={{ x: 10, fontStyle: 'italic', color: '#ccc' }}
                                >
                                    {item}
                                </motion.a>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
