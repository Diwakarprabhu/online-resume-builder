// ================================
// IMPORTS
// ================================

const jwt = require("jsonwebtoken");
const User = require("./models/User");
const bcrypt = require("bcryptjs");
const express = require("express");
const mongoose = require("mongoose");
const Resume = require("./models/resume");
const cors = require("cors");
const nodemailer = require("nodemailer");
const crypto = require("crypto");

require("dotenv").config();

// ================================
// CONFIGURATION
// ================================

const app = express();
const PORT = process.env.PORT || 5000;

const JWT_SECRET =
  process.env.JWT_SECRET || "resumecraft_secret_key_2026";

// Gmail Email Configuration
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ================================
// MIDDLEWARE
// ================================

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://online-resume-builder-tau.vercel.app"
    ],
    credentials: true
}));

app.use(express.json({ limit: "10mb" }));

// ================================
// JWT AUTHENTICATION
// ================================

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access denied! Token required.",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, JWT_SECRET);

    req.userId = decoded.userId;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token!",
    });
  }
};

// ================================
// MONGODB CONNECTION
// ================================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Atlas Connected Successfully!");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error);
  });

// ================================
// HOME API
// ================================

app.get("/", (req, res) => {
  res.send("ResumeCraft Backend is Running!");
});

// ================================
// TEST API
// ================================

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "My First API is Working!",
  });
});

// ================================
// PROTECTED API
// ================================

app.get("/api/protected", verifyToken, (req, res) => {
  res.json({
    success: true,
    message: "Welcome! Token verified successfully.",
    userId: req.userId,
  });
});

// ================================
// REGISTER API
// ================================

app.post("/api/register", async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required!",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters!",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered!",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({
      success: true,
      message: "Registration successful!",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);

    res.status(500).json({
      success: false,
      message: "Registration failed!",
    });
  }
});

// ================================
// LOGIN API
// ================================

app.post("/api/login", async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required!",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid password!",
      });
    }

    const token = jwt.sign(
      { userId: user._id },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful!",
      token: token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Login failed!",
    });
  }
});

// ================================
// GET PROFILE API
// ================================

app.get("/api/profile", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        location: user.location,
        jobTitle: user.jobTitle,
        about: user.about,
        profilePhoto: user.profilePhoto,
      },
    });
  } catch (error) {
    console.error("Profile fetch error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch profile!",
    });
  }
});

// ================================
// UPDATE PROFILE API
// ================================

app.put("/api/profile", verifyToken, async (req, res) => {
  try {
    const { name, email, phone, location, jobTitle, about } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required!",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
      _id: { $ne: req.userId },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists!",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      {
        name: name.trim(),
        email: normalizedEmail,
        phone: phone || "",
        location: location || "",
        jobTitle: jobTitle || "",
        about: about || "",
      },
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully!",
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
        location: updatedUser.location,
        jobTitle: updatedUser.jobTitle,
        about: updatedUser.about,
      },
    });
  } catch (error) {
    console.error("Profile update error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update profile!",
    });
  }
});

// ================================
// CHANGE PASSWORD API
// ================================

app.put("/api/change-password", verifyToken, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "All password fields are required!",
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "New password must contain at least 8 characters!",
      });
    }

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect!",
      });
    }

    user.password = await bcrypt.hash(newPassword, 10);

    await user.save();

    res.status(200).json({
      success: true,
      message: "Password changed successfully!",
    });
  } catch (error) {
    console.error("Password change error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to change password!",
    });
  }
});

// ================================
// UPLOAD PROFILE PHOTO API
// ================================

app.put("/api/profile/photo", verifyToken, async (req, res) => {
  try {
    const { profilePhoto } = req.body;

    if (!profilePhoto) {
      return res.status(400).json({
        success: false,
        message: "Profile photo is required!",
      });
    }

    if (!/^data:image\/(jpeg|jpg|png|webp);base64,/.test(profilePhoto)) {
      return res.status(400).json({
        success: false,
        message: "Only JPG, PNG and WEBP images are allowed!",
      });
    }

    const imageSize = Buffer.byteLength(profilePhoto, "base64");

    if (imageSize > 2 * 1024 * 1024) {
      return res.status(400).json({
        success: false,
        message: "Image size must be below 2 MB!",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { profilePhoto },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile photo updated successfully!",
      profilePhoto: user.profilePhoto,
    });
  } catch (error) {
    console.error("Photo upload error:", error);

    res.status(500).json({
      success: false,
      message: "Photo upload failed!",
    });
  }
});

// ================================
// FORGOT PASSWORD API
// ================================

app.post("/api/forgot-password", async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required!",
      });
    }

    const user = await User.findOne({ email });

    // Do not reveal whether the email is registered
  if (!user) {
  return res.status(404).json({
    success: false,
    message: "This email is not registered!",
  });
}

    const resetToken = crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

    await user.save();

    const resetLink =
      `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "ResumeCraft - Password Reset",
      html: `
        <h2>Password Reset Request</h2>
        <p>Hello ${user.name},</p>
        <p>Click the button below to reset your password.</p>
        <a href="${resetLink}"
           style="background:#673ab7;color:white;padding:12px 20px;text-decoration:none;border-radius:6px;">
           Reset Password
        </a>
        <p>This link expires in 15 minutes.</p>
        <p>If you did not request this, please ignore this email.</p>
      `,
    });

    res.status(200).json({
      success: true,
      message: "Password reset link sent to your email!",
    });
  } catch (error) {
    console.error("Forgot password error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to send password reset email!",
    });
  }
});

// ================================
// RESET PASSWORD API
// ================================

app.put("/api/reset-password/:token", async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters!",
      });
    }

    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Reset link is invalid or has expired!",
      });
    }

    user.password = await bcrypt.hash(password, 10);

    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Password reset successfully! Please login.",
    });
  } catch (error) {
    console.error("Reset password error:", error);

    res.status(500).json({
      success: false,
      message: "Password reset failed!",
    });
  }
});

// ================================
// CREATE RESUME API
// ================================

app.post("/api/resumes", verifyToken, async (req, res) => {
  try {
    const {
      title,
      personal,
      education,
      experience,
      skills,
      projects,
      templateId,
    } = req.body;

    const newResume = new Resume({
      userId: req.userId,
      title,
      personal,
      education,
      experience,
      skills,
      projects,
      templateId,
    });

    await newResume.save();

    res.status(201).json({
      success: true,
      message: "Resume created successfully!",
      resume: newResume,
    });
  } catch (error) {
    console.error("Resume creation error:", error);

    res.status(500).json({
      success: false,
      message: "Resume creation failed!",
      error: error.message,
    });
  }
});

// ================================
// GET ALL RESUMES API
// ================================

app.get("/api/resumes", verifyToken, async (req, res) => {
  try {
    const resumes = await Resume.find({
      userId: req.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Resumes fetched successfully!",
      resumes: resumes,
    });
  } catch (error) {
    console.error("Fetch resumes error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch resumes!",
    });
  }
});

// ================================
// UPDATE RESUME API
// ================================

app.put("/api/resumes/:id", verifyToken, async (req, res) => {
  try {
    const resumeId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(resumeId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID!",
      });
    }

    const allowedFields = [
      "title",
      "personal",
      "education",
      "experience",
      "skills",
      "projects",
      "templateId",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update!",
      });
    }

    const updatedResume = await Resume.findOneAndUpdate(
      {
        _id: resumeId,
        userId: req.userId,
      },
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedResume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resume updated successfully!",
      resume: updatedResume,
    });
  } catch (error) {
    console.error("Resume update error:", error);

    res.status(500).json({
      success: false,
      message: "Resume update failed!",
    });
  }
});

// ================================
// GET SINGLE RESUME API
// ================================

app.get("/api/resumes/:id", verifyToken, async (req, res) => {
  try {
    const resumeId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(resumeId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID!",
      });
    }

    const resume = await Resume.findOne({
      _id: resumeId,
      userId: req.userId,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resume fetched successfully!",
      resume: resume,
    });
  } catch (error) {
    console.error("Fetch single resume error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch resume!",
    });
  }
});

// ================================
// DELETE RESUME API
// ================================

app.delete("/api/resumes/:id", verifyToken, async (req, res) => {
  try {
    const resumeId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(resumeId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID!",
      });
    }

    const deletedResume = await Resume.findOneAndDelete({
      _id: resumeId,
      userId: req.userId,
    });

    if (!deletedResume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resume deleted successfully!",
    });
  } catch (error) {
    console.error("Resume deletion error:", error);

    res.status(500).json({
      success: false,
      message: "Resume deletion failed!",
    });
  }
});

// ================================
// START SERVER
// ================================

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});