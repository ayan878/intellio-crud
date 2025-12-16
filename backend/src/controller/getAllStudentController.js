import { studentModel } from "../model/student.model.js";

const getAllStudentController = async (req, res) => {
  try {
      const students = await studentModel.find();
    res.status(200).json({ message: "Data successfully fetch", students });
  } catch (error) {
      console.log(error)
    res.status(500).json({ message: error });
  }
};

export default getAllStudentController;
