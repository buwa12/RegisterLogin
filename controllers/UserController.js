const UserModel = require("../Models/UserModel");
const Register = async (req, res) => {
  const { password, Title, Phone_number, EmailAddress, isCompleted } = req.body;
  try {
    const taskExist = await UserModel.findOne({ password });
    if (taskExist) {
      return res.status(511).json({
        message: "password Already Exists",
      });
    }
    const newTask = new UserModel({
      password,
      Title,
      Phone_number,
      EmailAddress,
      isCompleted,
    });
    const result = await newTask.save();
    res.json({
      _id: result._id,
      password: result.password,
      Title: result.Title,
      Phone_number: result.Phone_number,
      EmailAddress: result.EmailAddress,
      isCompleted: result.isCompleted,
    });
  } catch (error) {
    console.log(error);
    res.status(404).json({ message: "ERROR OCCURED" });
  }
};

module.exports = {
  Register,
};
