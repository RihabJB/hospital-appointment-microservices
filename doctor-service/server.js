const express = require('express');
const logger = require('./middleware/logger');
const doctorRoutes = require('./routes/doctors');
const app = express();
const PORT = process.env.PORT || 3001;
app.use(express.json());
app.use(logger);
// Mount routes
app.use('/doctors', doctorRoutes);
// Root health
app.get('/health', (req, res) => {
    res.json({ status: "UP", service: "doctor-service" });
});
app.listen(PORT, () => {
    console.log(`Doctor Service running on port ${PORT}`);
});