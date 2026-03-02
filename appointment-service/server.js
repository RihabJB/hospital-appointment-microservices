const express = require('express');
const logger = require('./middleware/logger');
const appointmentRoutes = require('./routes/appointments');

const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());
app.use(logger);

app.use('/appointments', appointmentRoutes);

// Root health check
app.get('/health', (req, res) => {
    res.json({ status: "UP", service: "appointment-service" });
});

app.listen(PORT, () => {
    console.log(`Appointment Service running on port ${PORT}`);
});