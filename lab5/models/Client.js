const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema({
    name: String,
    email: String,
    risk: String
});

module.exports = mongoose.model("Client", clientSchema);