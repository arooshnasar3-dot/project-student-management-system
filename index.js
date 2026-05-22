const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Student = require("./models/student.js");
const methodOverride = require("method-override");


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

// Database connection
main().then(() => {
    console.log("MongoDB Connected (Student Management System)");
}).catch(err => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/SMS");
}

// Index route
app.get("/students", async (req, res) => {
    let students = await Student.find();
    res.render("index.ejs", { students });
});

// New student form
app.get("/students/new", (req, res) => {
    res.render("new.ejs");
});

// Create student
app.post("/students", async (req, res) => {
    try {
        let { name, roll_no, class: studentClass, field, subjects, marks } = req.body;
        let newStudent = new Student({
            name,
            roll_no,
            class: studentClass,
            field,
            subjects: subjects ? subjects.split(",").map(s => s.trim()) : [],
            marks: marks ? JSON.parse(marks) : {}
        });

        await newStudent.save();
        console.log("Student saved successfully!");
        res.redirect("/students");
    } catch (err) {
        console.error("Error saving student:", err);
        res.status(500).send("Error saving student");
    }
});


// Edit student form
app.get("/students/:id/edit", async (req, res) => {
    let { id } = req.params;
    let student = await Student.findById(id);
    res.render("edit.ejs", { student });
});

// Update student
app.put("/students/:id", async (req, res) => {
    let { id } = req.params;
    let { name, roll_no, class: studentClass, field, subjects, marks } = req.body;

    let updatedStudent = await Student.findByIdAndUpdate(
        id,
        {
            name,
            roll_no,
            class: studentClass,
            field,
            subjects: subjects.split(",").map(s => s.trim()),
            marks: marks ? JSON.parse(marks) : {}
        },
        { runValidators: true, new: true }
    );

    console.log("Student Updated:", updatedStudent);
    res.redirect("/students");
});


// Delete student
app.delete("/students/:id", async (req, res) => {
    try {
        let { id } = req.params;
        let deletedStudent = await Student.findByIdAndDelete(id);
        console.log("Deleted Student:", deletedStudent);
        res.redirect("/students");
    } catch (err) {
        console.error("Error deleting student:", err);
        res.status(500).send("Something went wrong while deleting the student.");
    }
});

app.get("/", (req, res) => {
    res.redirect("/students");
});

app.listen(3000, () => {
    console.log("server is listening on port 3000");
});