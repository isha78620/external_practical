
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

//login
const bcrypt=require("bcryptjs");
const User=require("./models/user")
const session=require("express-session");

const app = express();

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.use(express.json());
app.use(session({
   secret:"mysecretkey",
   resave:false,
   saveUninitialized:false
}));

app.post("/register", async(req,res)=>{
    try{
        const hashpassword = await bcrypt.hash(req.body.password,10);

        const user = new User({
            name: req.body.name,
            email: req.body.email,
            password: hashpassword
        });

        await user.save();

        res.send("Registered Successfully");

    }catch(err){
        res.status(500).send(err.message);
    }
});
app.post("/login", async(req,res)=>{
    try {
        const user = await User.findOne({
            email: req.body.email
        });

        if(user && await bcrypt.compare(req.body.password,user.password)){
            req.session.userId = user._id;
            res.send("Login Successfully");
        }
        else {
            res.send("Invalid email and password");
        }
    }
    catch(err) {
        res.status(500).send(err.message);
    }
});


app.post("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send("Logout Failed");
        }

        res.clearCookie("connect.sid");
        res.send("Logout Successfully");
    });
});
const studentroute = require("./routes/studentroute");

app.use("/student", studentroute);

mongoose.connect("mongodb://localhost:27017/isha_external_db")
.then(() => console.log("connected"))
.catch((err) => console.log(err));

app.get("/", (req, res) => {
    res.send("Api running");
});

app.listen(5000, () => {
    console.log("server running at port 5000");
});
