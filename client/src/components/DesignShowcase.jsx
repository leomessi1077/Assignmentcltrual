import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DesignShowcase = () => {
    
    const designs = [
        {
            _id: '1',
            title: 'Digital Design Production Studio',
            category: 'Creative Technology',
            imageUrl: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop',
            description: 'Immersive and creative expression of web design.',
            year: '2024',
            featured: true
        },
        {
            _id: '2',
            title: 'The Grid',
            category: 'Brand Identity',
            imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop',
            description: 'Structure meets chaos in this branding exercise.',
            year: '2023',
            featured: false
        },
        {
            _id: '3',
            title: 'Visual Vocabulary',
            category: 'Art Direction',
            imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
            description: 'Exhibition guidelines for the modern era.',
            year: '2023',
            featured: false
        },
        {
            _id: '4',
            title: 'Decoding Branding',
            category: 'Strategy',
            imageUrl: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2000&auto=format&fit=crop',
            description: 'Unlocking the potential of visual identity.',
            year: '2024',
            featured: true
        }
    ];

    const [hoveredIndex, setHoveredIndex] = useState(null);

    return (
        <section style={{ padding: '0 4rem 4rem 4rem' }}>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '2rem', 
                alignItems: 'start',
                position: 'relative'
            }}>
                {designs.map((item, index) => (
                    <React.Fragment key={item._id}>
                        {/* Creative Divider Line */}
                        {index > 0 && (
                            <motion.div
                                initial={{ height: 0 }}
                                whileInView={{ height: '100%' }}
                                transition={{ duration: 1, delay: index * 0.2 }}
                                style={{
                                    position: 'absolute',
                                    left: `calc(${index * 25}% - 1rem)`, 
                                    top: 0,
                                    width: '1px',
                                    background: 'linear-gradient(to bottom, transparent, #333, transparent)',
                                    height: '100%'
                                }}
                            />
                        )}

                        <DesignCard
                            item={item}
                            index={index}
                            isHovered={hoveredIndex === index}
                            isStartHover={hoveredIndex !== null}
                            onHover={() => setHoveredIndex(index)}
                            onLeave={() => setHoveredIndex(null)}
                        />
                    </React.Fragment>
                ))}
            </div>
        </section>
    );
};

const DesignCard = ({ item, index, isHovered, isStartHover, onHover, onLeave }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
            animate={{
                opacity: isStartHover && !isHovered ? 0.3 : 1, 
                scale: isHovered ? 1.02 : 1
            }}
            style={{ cursor: 'pointer', position: 'relative' }}
        >
            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px', marginBottom: '1.5rem', aspectRatio: '3/4' }}>
                <motion.div
                    initial={{ y: "100%" }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }} 
                    style={{ width: '100%', height: '100%' }}
                >
                    <motion.img
                        initial={{ scale: 1.2 }}
                        whileInView={{ scale: 1 }}
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        src={item.imageUrl}
                        alt={item.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                </motion.div>

                {/* Creative Overlay Element */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        border: '1px solid white',
                        borderRadius: '50%',
                        width: '80px',
                        height: '80px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(0,0,0,0.2)',
                        backdropFilter: 'blur(5px)'
                    }}
                >
                    <span style={{ fontSize: '0.8rem', color: 'white' }}>VIEW</span>
                </motion.div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid #333', paddingTop: '1rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 500, lineHeight: 1.2 }}>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{item.category}</p>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 'auto' }}>{item.year}</span>
            </div>
        </motion.div>
    );
};

export default DesignShowcase;
