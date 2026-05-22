const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  roll_no: {
    type: Number,
    required: true,
    unique: true,
  },
  class: {
    type: String,
    required: true,
  },
  field: {
    type: String,
  },
  subjects: [String],
  marks: {
    type: Map, // e.g. { "Math": 85, "Physics": 90 }
    of: Number
  }
}, { timestamps: true });   // <-- This adds createdAt & updatedAt automatically

const Student = mongoose.model("Student", studentSchema);
module.exports = Student;
