const express = require("express");
const router = express.Router();

const clientController = require("../controllers/clientController");


// ======================
// ROUTES
// ======================

// Home Page
router.get("/", clientController.home);

// Clients List Page
router.get("/clients", clientController.list);

// Client Details Page
router.get("/clients/:id", clientController.details);


module.exports = router;