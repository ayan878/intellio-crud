import { studentModel } from "../model/student.model.js";

const createaStudentController = async (req, res) => {
  try {
    const { name, email, phone, age, image } = req.body;

    const newStudent = new studentModel({
      name,
      email,
      phone,
      age,
      image,
    });

    const saveStduent = await newStudent.save();
    res
      .status(201)
      .json({ message: "Student register successfully", saveStduent });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export default createaStudentController;
