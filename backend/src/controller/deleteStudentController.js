import { studentModel } from "../model/student.model.js";

const deleteStudentController = async (req, res) => {
  try {
    const { id } = req.params;
   
    const deleteStudent = await studentModel.findOneAndDelete(id);
    // const saveStduent = await updateStudent.save();

    console.log(deleteStudent);

    res
      .status(200)
      .json({ message: "Student deleted successfully", });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

export default deleteStudentController;
