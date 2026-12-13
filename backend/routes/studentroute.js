
const express = require("express");
const router = express.Router();

const Student = require("../models/student");

// CREATE
router.post("/add", async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.send("Added Successfully");
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// READ
router.get("/", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

//update

router.put("/update/:id",async(req,res)=>{
    try{
        await Student.findByIdAndUpdate(
            req.params.id,
            req.body
        )
        res.send("updated done");
    }catch(err){
        res.status(500).send(err.message);
    }

})

router.delete("/delete/:id",async(req,res)=>{
    try{
        await Student.findByIdAndDelete(req.params.id);
        res.send("deleted done");
    }catch(err){
        res.status(500).send(err.message);
    }
});
module.exports = router;
