import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Aperture = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Aperture blades path definition
    const bladePath = "M 50 50 L 50 0 A 50 50 0 0 1 93.3 25 L 50 50";

    return (
        <motion.div
            style={{
                display: 'inline-flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '0.8em',
                height: '0.8em',
                position: 'relative',
                cursor: 'pointer',
                marginLeft: '0.02em',
                marginBottom: '0',
                verticalAlign: 'middle'
            }}
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
            onClick={() => setIsOpen(!isOpen)}
        >
            {/* The Lens Container */}
            <div style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                border: '3px solid #fff',
                overflow: 'hidden',
                backgroundColor: '#111'
            }}>
                {/* Aperture Blades */}
                {[0, 1, 2, 3, 4, 5].map((index) => (
                    <motion.div
                        key={index}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            transformOrigin: '50% 50%',
                        }}
                        animate={{ rotate: index * 60 }}
                    >
                        <motion.div
                            style={{
                                width: '100%',
                                height: '100%',
                                backgroundColor: '#fff',
                                clipPath: 'polygon(50% 50%, 100% 0, 100% 100%)', 
                                transformOrigin: '50% 50%'
                            }}
                            animate={isOpen ?
                                { rotate: -30, scale: 0.8, x: 5, y: 5 } :
                                { rotate: 0, scale: 1.1, x: 0, y: 0 }     
                            }
                            transition={{ duration: 0.4, type: 'spring' }}
                        />
                    </motion.div>
                ))}

                {/* Flash Effect - Rendered LAST to be ON TOP */}
                <motion.div
                    animate={isOpen ? { opacity: [0, 1, 0], scale: [1, 1.5, 1] } : { opacity: 0 }}
                    transition={{ duration: 0.3, times: [0, 0.2, 1] }}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 70%)',
                        zIndex: 20,
                        pointerEvents: 'none',
                        mixBlendMode: 'screen'
                    }}
                />
            </div>
        </motion.div>
    );
};

export default Aperture;
