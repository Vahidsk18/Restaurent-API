const userModel = require("../models/userModel");


async function checkAdmin(req, res, next) {
    try {
        let checkUser = await userModel.findById(req.isLoggedInUser.id)
        if (checkUser.usertype !== "admin") return res.send({ msg: "Only Admin Accesss" });
    } catch (error) {
        return res.send({ msg: "Unauthorized Access..." });
    }
    next()

}

module.exports = {
    checkAdmin,

}
