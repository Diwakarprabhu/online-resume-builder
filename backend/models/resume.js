const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
    {
       
      userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        title: {
            type: String,
            required: true,
            default: "My Resume"
        },

       personal: {
           fullName: String,
           jobTitle: String,
           email: String,
           phone: String,
           location: String,
           summary: String,
           photo: String
},

        education: [
            {
                college: String,
                degree: String,
                department: String,
                graduationYear: String,
                percentage: String
            }
        ],

        experience: [
            {
                jobTitle: String,
                company: String,
                duration: String,
                description: String
            }
        ],

        skills: {
            technical: [String],
            soft: [String]
        },

        projects: [
            {
                projectName: String,
                technologies: String,
                description: String,
                projectLink: String
            }
        ],

        templateId: {
            type: String,
            default: "professional"
        }
    },
    {
        timestamps: true
    }
);

const Resume = mongoose.model("Resume", resumeSchema);

module.exports = Resume;