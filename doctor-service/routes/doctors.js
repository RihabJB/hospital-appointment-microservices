const express = require('express');
const router = express.Router();
const doctors = [
    { id: 1, name: "Dr. Ahmed", specialization: "Cardiology", available: true },
    { id: 2, name: "Dr. Sara", specialization: "Dermatology", available: true },
    { id: 3, name: "Dr. Youssef", specialization: "Neurology", available: false },
];
// GET all products
router.get('/', (req, res) => {
    res.json({ service: "doctor-service", data: doctors });
});
// GET single product
router.get('/:id', (req, res) => {
    const doctor = doctors.find(p => p.id == req.params.id);
    if (!doctor) {
        return res.status(404).json({ error: `Product ${req.params.id} not found` });
    }
    res.json({ service: "doctor-service", data: doctor });
});
// Health check — required by any real service
router.get('/health', (req, res) => {
    res.json({ status: "UP", service: "doctor-service", timestamp: new Date() });
});
module.exports = router;