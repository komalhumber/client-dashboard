const Client = require("../models/Client");


// ======================
// HOME PAGE
// ======================
exports.home = (req, res) => {
    res.render("pages/home");
};


// ======================
// CLIENT LIST PAGE
// ======================
exports.list = async (req, res) => {
    try {
        const clients = await Client.find();
        res.render("pages/clients", { clients });
    } catch (error) {
        res.send("Error loading clients");
    }
};


// ======================
// CLIENT DETAILS PAGE
// ======================
exports.details = async (req, res) => {
    try {
        const client = await Client.findById(req.params.id);
        res.render("pages/details", { client });
    } catch (error) {
        res.send("Client not found");
    }
};