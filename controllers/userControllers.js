const userModel = require("../models/userModel");
const bcrypt = require('bcrypt');

let getUser = async (req, res) => {

    const userdata = await userModel.findById(req.isLoggedInUser.id)
    // console.log(userdata)
    res.status(200).json({
        message: "user request successful",
        userinfo: userdata
    });
};


let updateUserDetails = async (req, res) => {
    const userdata = await userModel.findById(req.isLoggedInUser.id);
    if (!userdata) return res.send("No user Found")

    const { username, address, phone } = req.body
    if (username) userdata.username = username
    if (address) userdata.address = address
    if (phone) userdata.phone = phone

    await userdata.save()
    res.send('Updated Data')

}

let resetPassword = async (req, res) => {
    const { email, newpassword, securityanswer } = req.body
    if (!email || !newpassword || !securityanswer) return res.send("Enter allFields");

    const userdata = await userModel.findOne({ email });
    // console.log(userdata);
    if (!userdata) return res.send("Email not found");

    //compare securityanswer
    const matchSecurityAnswer = await bcrypt.compare(securityanswer, userdata.securityanswer);
    if (!matchSecurityAnswer) return res.send("invalid SecurityAnswer");

    //hashedpassword
    const saltRounds = 10;
    const hashedNewPass = await bcrypt.hash(newpassword, saltRounds)
    userdata.password = hashedNewPass
    await userdata.save()
    res.send("pass reset successfully")

}


let updatePassword = async (req, res) => {
    const { oldpassword, newpassword } = req.body
    if (!oldpassword || !newpassword) return res.send("Enter allFields");

    const userdata = await userModel.findById(req.isLoggedInUser.id);

    const match = await bcrypt.compare(oldpassword, userdata.password);
    if (!match) return res.send("Incorrect Old Password");

    //hashedUpdatedpassword
    const saltRounds = 10;
    const hashedUpdatedPass = await bcrypt.hash(newpassword, saltRounds)
    userdata.password = hashedUpdatedPass;
    await userdata.save()
    res.send("pass updated successfully")

}

let deleteUser = async (req, res) => {
    const userdata = await userModel.findByIdAndDelete(req.isLoggedInUser.id)
    return res.json({
        msg: "deleted successfully",
    })

}


module.exports = {
    getUser,
    updateUserDetails,
    resetPassword,
    updatePassword,
    deleteUser,
}