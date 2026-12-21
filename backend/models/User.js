const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    profilePhoto: {
      type: String,
      default: "",
    },
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      default: "",
    },

    location: {
      type: String,
      default: "",
    },

    jobTitle: {
      type: String,
      default: "",
    },

    about: {
      type: String,
      default: "",
    },
    resetPasswordToken: {
       type: String,
       default: null,
    },

    resetPasswordExpires: {
       type: Date,
       default: null,
    },
  },
  
  {
    timestamps: true,
  },
  
);

const User = mongoose.model("User", userSchema);

module.exports = User;