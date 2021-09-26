const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema(
    {
        stud_name: {
            type: String,
        },
        stud_email: {
            type: String,
        },
        stud_college: {
            type: String,
        },
        stud_feedback:{
            type: String,
        },
        stud_city:{
            type: String,
        },
        photo:{
            type: String,
        },
        show:{
            type: Number, 
            default: 0,
        },
        added_on:{
            type: Date,
            default: Date.now
        }
    },
    {
        collection:'students',
    }
);
module.exports = Feedback = mongoose.model('students', FeedbackSchema);