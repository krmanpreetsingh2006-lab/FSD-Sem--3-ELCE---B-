import mongoose from "mongoose";
const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true
    },
    department: {
        type: String,
        required: [true, "Department is required"],
        trim: true
    },
    salary: {
        type: Number,
        required: [true, "Salary is required"],
        min: 0
    },
},
    {
        timestamps: true
    },
);
export default Employee = mongoose.model("Employee", employeeSchema);