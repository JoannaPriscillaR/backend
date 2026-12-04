
const nodemailer = require("nodemailer");
require('dotenv').config();

let sendemail = async (email, username) => {

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.USER,
            pass: process.env.PASS
        }
    });

    let messageformat = {
        from: process.env.USER,
        to: email,
        subject: "ACCOUNT CREATION",
        text: `Hi, ${username} your account is created successfully`,
        html: `<b>Hi, ${username} your account is created successfully</b>`
    };

    let info = await transporter.sendMail(messageformat);

    console.log("Email sent:", info.messageId);
};

module.exports = sendemail;
