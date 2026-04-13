const express = require('express');
const router = express.Router();

// ✅ DEBUG LINE (VERY IMPORTANT)
console.log("✅ API file loaded");

const { Flat } = require('../database/db');

// ✅ POST API (Create)
router.post('/flats', async (req, res) => {
    try {
        const data = await Flat.create(req.body);
        res.status(201).json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});


// ✅ GET API (All)
router.get('/flats', async (req, res) => {
    try {
        const data = await Flat.findAll({
            where: { deleted_at: null }
        });
        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});


// ✅ GET BY ID
router.get('/flats/:id', async (req, res) => {
    try {
        const data = await Flat.findOne({
            where: {
                id: req.params.id,
                deleted_at: null
            }
        });

        if (!data) {
            return res.status(404).json({ message: 'Not found' });
        }

        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;