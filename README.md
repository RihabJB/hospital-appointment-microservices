🏥 Hospital Appointment System
 Cloud-Native Microservices Backend

📌 Project Overview
   This project implements a cloud-native Hospital Appointment System using a microservices architecture.
The system is composed of independently deployable services orchestrated with Docker Compose and exposed through an Nginx API Gateway.
The primary business flow allows patients to book appointments with doctors while validating service dependencies through inter-service REST communication.


🏗 Architecture Summary
  Microservices
  Service
  Responsibility
  Port
  Exposure
  Doctor Service
  Manage doctors
  3001
  Private
  Patient Service
  Manage patients
  3002
  Private
  Appointment Service
  Handle appointment booking
  3003
  Private
  API Gateway (Nginx)
  Single entry point & routing
  8080
  Public
  All services communicate within an internal Docker bridge network.
  Only the API Gateway is exposed externally.

  
🔁 Primary Business Flow – Appointment Creation
  Client sends POST /appointments to API Gateway (Port 8080)
  Gateway forwards request to Appointment Service
  Appointment Service:
  Validates input
  Calls Doctor Service (GET /doctors/:id)
  Calls Patient Service (GET /patients/:id)
  Creates appointment
  JSON response returned through Gateway to client

  
🧠 Architectural Principles Applied
  Microservices with clear bounded contexts
  Loose coupling via REST communication
  API Gateway routing pattern
  Docker-based service isolation
  Environment variable configuration
  Health check endpoints
  Logging middleware
  Correlation ID propagation
  Separation of public and internal network layers

  
🌐 Cloud Platform Integration
  API documentation is deployed using Firebase Hosting, demonstrating cloud-native deployment of static assets.
  Live Documentation URL:https://cnad-hospital-appointment-2026.web.app/

  
🐳 Running the System
  Prerequisites
  Node.js v18+
  Docker 24+
  Docker Compose
  Start All Services
  Bash
  docker-compose up --build
  All services will start and connect through the internal Docker network.
  API Gateway will be available at:
  http://localhost:8080
📡 API Endpoints
  Doctor Service
  GET /doctors
  GET /doctors/:id
  Patient Service
  GET /patients
  GET /patients/:id
  Appointment Service
  POST /appointments
  GET /appointments
  GET /appointments/:id
  Example Appointment Request
  Bash
  curl -X POST http://localhost:8080/appointments \
   -H "Content-Type: application/json" \
   -d '{"doctorId":1,"patientId":1,"date":"2026-03-05"}'
  🔍 Health Checks
  Each service exposes:
  GET /health
  Gateway health check:
  GET /gateway/health
  
📊 Architecture Diagram
  The architecture diagram illustrates:
  Service boundaries
  Port exposure
  Docker network isolation
  Inter-service communication
  Validation points
  Health checks
  Cloud integration
  (See architecture-diagram.png)
  
📁 Project Structure

hospital-microservices/
├── doctor-service/
├── patient-service/
├── appointment-service/
├── api-gateway/
│ └── nginx.conf
├── public/ # Firebase Hosting documentation
├── docker-compose.yml
├── firebase.json
└── README.md
