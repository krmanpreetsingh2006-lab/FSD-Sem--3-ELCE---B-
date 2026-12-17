import Employee from "./models/employee.js";

// Add New Employee

export const createEmployee = async (req, res) => {
    try {
        const employee = await Employee.create(req.body);
        res.status(201).json(employee);
    }catch (error) {
        res.status(400).json({ message: error.message });
    }
}

// Get All Employees
// GET /api/v1/employees
export const getEmployees = async(req,res) => {
    try{
        const employees = await Employee.find();
        res.status(200).json({
        data: {
            employees: employees,
            message: "All employees retrieved successfully",
        },
    });
    }catch(error){
        res.status(404).json({ message: error.message });
    }
}

// Get Employee By ID
// GET /api/v1/employees/:id
export const getEmployeeById = async(req,res) => {
    try{
        const employee = await Employee.findById(req.params.id);
        if(!employee){
            return res.status(404).json({ message: "Employee not found" });
        }
        res.status(200).json(employee);
    }catch(error){
        res.status(404).json({ message: error.message });
    }
}

// Update Employee
// PUT /api/v1/employees/:id
export const updateEmployee = async(req,res) => {
    try{
        const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if(!employee){
            return res.status(404).json({ message: "Employee not found" });
        }
        res.status(200).json(employee);
    }catch(error){
        res.status(400).json({ message: error.message });
    }
}

// Delete Employee
// DELETE /api/v1/employees/:id
export const deleteEmployee = async(req,res) => {
    try{
        const employee = await Employee.findByIdAndDelete(req.params.id);
        if(!employee){
            return res.status(404).json({ message: "Employee not found" });
        }
        res.status(200).json({ message: "Employee deleted successfully" });
    }catch(error){
        res.status(404).json({ message: error.message });
    }
}