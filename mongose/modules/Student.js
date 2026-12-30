
import mongoose from "mongoose";
import bcrypt from "bcrypt";

const studentSchemaDefinition = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        min: 18
    },
    course: {
        type: String,
        default: "Node JS"
    },
    password: {
        type: String,
        required: true
    }
});

// Pre hook
studentSchemaDefinition.pre("save", async function () {
    console.log("Before Save");
    this.name = this.name.toUpperCase();
    this.password = await bcrypt.hash(this.password, 10);
});

// Post hook
studentSchemaDefinition.post("save", function (savedStudent) {
    console.log("student saved successfully");
    console.log("student data", savedStudent);
});

const StudentModel = mongoose.model("Student", studentSchemaDefinition);

export default StudentModel;
