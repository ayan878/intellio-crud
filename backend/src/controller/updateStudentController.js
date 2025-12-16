import { studentModel } from "../model/student.model.js";

const updateStudentController = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, age, image } = req.body;

    const updateStudent = await studentModel.findByIdAndUpdate(id, {
      name,
      email,
      phone,
      age,
      image,
    });
    const saveStduent = await updateStudent.save();

    console.log(updateStudent);

    res
      .status(200)
      .json({ message: "Student update successfully", saveStduent });
  } catch (error) {
      console.log(error)
    res.status(500).json({ message: "Server error" });
  }
};

export default updateStudentController;
