const express = require('express');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
let path = require('path');
const router = express.Router();
const Feedback = require('../models/Feedback');


const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, 'client/public/images');
    },
    filename: function(req, file, cb) {   
        cb(null, uuidv4() + '-' + Date.now() + path.extname(file.originalname));
    }
});

let upload = multer({ storage });

router.route('/feedback').post(upload.single('photo'), (req, res) => {

        const stud_name = req.body.stud_name;
        const stud_email = req.body.stud_email;
        const stud_college=req.body.stud_college;
        const stud_feedback=req.body.stud_feedback;
        const stud_city=req.body.stud_city;
        const photo = req.file.filename;
    
        const userData = {
            stud_name,
            stud_email,
            stud_college,
            stud_feedback,
            stud_city,
            photo
        }
    
        const feedback = new Feedback(userData);
    
        feedback.save()
           .then(() => res.json('Your feedback created successfully'))
           .catch(err => res.status(400).json('Error: ' + err));
});
module.exports = router;
