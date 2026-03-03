const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    education: String,
    skills: String,

    // UPDATED PROJECT STRUCTURE
    projects: [
      {
        title: String,
        description: String,
      },
    ],

    achievements: String,
    certifications: String,
    about: String,

    github: String,     // NEW
    linkedin: String, 

    profileImage: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Portfolio", portfolioSchema);