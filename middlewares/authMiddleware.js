const JWT = require('jsonwebtoken')

function checkForAuthCookie(req, res, next) {
    const tokenCookieValue = req.cookies.token

    if (!tokenCookieValue) return next();

    // console.log("cookie", tokenCookieValue);

    try {
        const userpayload = JWT.verify(tokenCookieValue, process.env.JWT_SECRET);
        // console.log("payload", userpayload);  //cookie obj
        req.isLoggedInUser = userpayload

    } catch (error) { }

    next()

}


function requireAuth(req, res, next) {
    if (!req.isLoggedInUser) {
        return res.status(401).send("login required");
    }
    next();
}

module.exports = {
    checkForAuthCookie,
    requireAuth

}