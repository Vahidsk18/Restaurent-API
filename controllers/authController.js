const userModel = require("../models/userModel");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//user register
let userSignup = async (req, res) => {
    try {
        const { username, email, password, address, phone, securityanswer } = req.body

        if (!username || !email || !password || !address || !phone || !securityanswer) return res.send("required all feilds");

        //existing user
        let existingUser = await userModel.findOne({ email })
        if (existingUser) return res.send("user already exists");

        //hashedpassword
        const saltRounds = 10;
        const hashedPass = await bcrypt.hash(password, saltRounds)
        const hashedSecurityAnswer = await bcrypt.hash(securityanswer, saltRounds)

        //creating user
        const user = await userModel.create({
            username, email, password: hashedPass, address, phone, securityanswer:hashedSecurityAnswer
        })
        res.send("succesfully registered")

    } catch (error) {
        console.log("user signup error", error);
    }
}

//user login
let userSign = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) return res.send("enter email & password");


        const user = await userModel.findOne({ email })
        if (!user) return res.send("No user found");

        //compare hashpass
        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.send("invalid Credentials");

        const userToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: '7d'
        });
        return res.cookie('token', userToken).send("Login succesfully")

    } catch (error) {
        console.log("login error ", error);
    }
}


module.exports = {
    userSignup,
    userSign
}