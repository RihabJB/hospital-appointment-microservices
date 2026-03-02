const express = require('express');
const axios = require('axios');
const router = express.Router();

// Environment variables (VERY IMPORTANT for Docker)
const DOCTOR_SERVICE_URL = process.env.DOCTOR_SERVICE_URL || 'http://localhost:3001';
const PATIENT_SERVICE_URL = process.env.PATIENT_SERVICE_URL || 'http://localhost:3002';

// In-memory storage (you can replace later with Firestore)
let appointments = [];
let appointmentIdCounter = 1;

// --- Helper: Fetch Doctor with retry ---
async function fetchDoctor(doctorId, retries = 2) {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            const response = await axios.get(
                `${DOCTOR_SERVICE_URL}/doctors/${doctorId}`,
                { timeout: 3000 }
            );
            return response.data.data;
        } catch (error) {
            console.warn(`Doctor fetch attempt ${attempt}/${retries} failed`);
            if (attempt === retries) throw error;
            await new Promise(r => setTimeout(r, 500 * attempt));
        }
    }
}

// --- Helper: Fetch Patient with retry ---
async function fetchPatient(patientId, retries = 2) {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            const response = await axios.get(
                `${PATIENT_SERVICE_URL}/patients/${patientId}`,
                { timeout: 3000 }
            );
            return response.data.data;
        } catch (error) {
            console.warn(`Patient fetch attempt ${attempt}/${retries} failed`);
            if (attempt === retries) throw error;
            await new Promise(r => setTimeout(r, 500 * attempt));
        }
    }
}

// POST /appointments
router.post('/', async (req, res) => {
    const { doctorId, patientId, date } = req.body;

    if (!doctorId || !patientId || !date) {
        return res.status(400).json({
            service: "appointment-service",
            error: "doctorId, patientId and date are required"
        });
    }

    try {
        // Inter-service calls
        const doctor = await fetchDoctor(doctorId);
        const patient = await fetchPatient(patientId);

        if (!doctor) {
            return res.status(404).json({
                service: "appointment-service",
                error: "Doctor not found"
            });
        }

        if (!patient) {
            return res.status(404).json({
                service: "appointment-service",
                error: "Patient not found"
            });
        }

        const appointment = {
            id: appointmentIdCounter++,
            doctorId: doctor.id,
            doctorName: doctor.name,
            patientId: patient.id,
            patientName: patient.name,
            date,
            status: "CONFIRMED",
            createdAt: new Date().toISOString()
        };

        appointments.push(appointment);

        res.status(201).json({
            service: "appointment-service",
            message: "Appointment created successfully",
            data: appointment
        });

    } catch (error) {
        console.error("Appointment creation failed:", error.message);

        if (error.code === 'ECONNREFUSED') {
            return res.status(503).json({
                service: "appointment-service",
                error: "Dependent service unavailable — please retry",
                retryAfter: 5
            });
        }

        res.status(500).json({
            service: "appointment-service",
            error: "Appointment processing failed",
            detail: error.message
        });
    }
});

// GET all appointments
router.get('/', (req, res) => {
    res.json({
        service: "appointment-service",
        count: appointments.length,
        data: appointments
    });
});

// GET appointment by id
router.get('/:id', (req, res) => {
    const appointment = appointments.find(a => a.id == req.params.id);

    if (!appointment) {
        return res.status(404).json({
            service: "appointment-service",
            error: `Appointment ${req.params.id} not found`
        });
    }

    res.json({
        service: "appointment-service",
        data: appointment
    });
});

module.exports = router;