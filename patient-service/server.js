const express = require('express');
const logger = require('./middleware/logger');
const patientRoutes = require('./routes/patients');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());
app.use(logger);

// Mount routes
app.use('/patients', patientRoutes);

// Root health check
app.get('/health', (req, res) => {
    res.json({ status: "UP", service: "patient-service" });
});

app.listen(PORT, () => {
    console.log(`Patient Service running on port ${PORT}`);
});