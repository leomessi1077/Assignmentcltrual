const express = require('express');
const router = express.Router();
const Design = require('../models/Design');

// Get all designs
router.get('/', async (req, res) => {
    try {
        const designs = await Design.find();
        
        if (designs.length === 0) {
            const mockDesigns = [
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
                    imageUrl: 'https://images.unsplash.com/photo-1600508774638-e6b2803b9b4f?q=80&w=2574&auto=format&fit=crop',
                    description: 'Unlocking the potential of visual identity.',
                    year: '2024',
                    featured: true
                }
            ];
            return res.json(mockDesigns);
        }
        res.json(designs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a design 
router.post('/', async (req, res) => {
    const design = new Design(req.body);
    try {
        const newDesign = await design.save();
        res.status(201).json(newDesign);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
