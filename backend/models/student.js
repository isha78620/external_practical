
const mongoose = require("mongoose");

const studentschema = new mongoose.Schema({
    name: String,
    email: String,
    course: String,
    age: Number
});

module.exports = mongoose.model("Student", studentschema);
