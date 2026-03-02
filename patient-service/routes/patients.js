const express = require('express');
const router = express.Router();

// In-memory patient store
let patients = [
    { id: 1, name: "Sara", age: 22, condition: "Checkup" },
    { id: 2, name: "Omar", age: 35, condition: "Dermatology consultation" },
    { id: 3, name: "Lina", age: 28, condition: "Neurology follow-up" },
];

// GET all patients
router.get('/', (req, res) => {
    res.json({
        service: "patient-service",
        count: patients.length,
        data: patients
    });
});

// GET patient by ID
router.get('/:id', (req, res) => {
    const patient = patients.find(p => p.id == req.params.id);

    if (!patient) {
        return res.status(404).json({
            service: "patient-service",
            error: `Patient with id ${req.params.id} not found`
        });
    }

    res.json({
        service: "patient-service",
        data: patient
    });
});

// Health check
router.get('/health', (req, res) => {
    res.json({
        status: "UP",
        service: "patient-service",
        timestamp: new Date().toISOString()
    });
});

module.exports = router;