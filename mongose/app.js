
import mongoose from "mongoose";
import connectDB from "./connect.js";
import StudentModel from "./modules/Student.js";

const createStudent = async () => {
    await connectDB();

    const newStudent = await StudentModel.create({
        name: "Parth K",
        email: "pdk@gmail.com",
        age: 22,
        course: "Full Stack With Js",
        password: "hashedPassword"
    });

    console.log("Student Created");
};

createStudent();

const fetchAllStudents = async () => {
    await connectDB();

    const studentsData = await StudentModel.find();
    console.log("All students", studentsData);
};

fetchAllStudents();

const updateStudent = async (id) => {
    await connectDB();

    const studentsData = await StudentModel.findByIdAndUpdate(id, {
        age: 21,
        course: "Full Stack With Js"
    });

    console.log("Upadted data");
};

// updateStudent("6b3494b91c85799c02566755");

const deleteStudent = async (id) => {
    await connectDB();

    const studentsData = await StudentModel.findByIdAndDelete(id);
    console.log("Deletd Data !");
};

// deleteStudent("6b3490ed8b0630f1623e5015");
