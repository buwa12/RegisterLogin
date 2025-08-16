const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const UserSchema = mongoose.Schema(
  {
    ///Project Title is an example of a data field
    // and you can add other data fields
    password: {
      type: Number,
      required: true,
      minlength: 5,
      maxlength: 50,
    },
    Title: {
      type: String,
      required: true,
    },
    Phone_number: {
      type: Number,
      required: true,
    },
    EmailAddress: {
      type: Number,
      required: true,
    },
    isCompleted: {
      type: Boolean,
      required: true,
    },
  },

  {
    timestamps: true,
  }
);

UserSchema.pre("save", async function (next) {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(this.password, salt);
    this.password = hashedPassword;
    next();
  } catch (error) {
    next(error);
  }
});
module.exports = mongoose.model("User", UserSchema);
