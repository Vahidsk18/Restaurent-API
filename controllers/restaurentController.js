const restaurentModel = require("../models/restaurentModel");


let addRestaurent = async (req, res) => {
    const {
        title, imgurl, foods, time, pickup, delivery, isopen, logourl, rating, ratingcount, restcode, coord
    } = req.body

    if (!title || !coord) return res.json({ msg: "enetr title and address" });

    const createres = await restaurentModel.create({
        title, imgurl, foods, time, pickup, delivery, isopen, logourl, rating, ratingcount, restcode, coord
    })
    return res.send("New restaurent created ")
}


let getAllRestaurent = async (req, res) => {

    let allres = await restaurentModel.find({})
    if (!allres) return res.json({ msg: "No Restaurents Available" });

    return res.json({ msg: "Done", reslength: allres.length, allres })

}

let getIdRestaurent = async (req, res) => {
    // const Id = req.params.id
    try {
        const userdata = await restaurentModel.findById(req.params.id);
        if (!userdata) return res.json({ msg: "No Restaurents Available" })
        return res.json({ msg: "ok", userdata })
    } catch (error) {
        return res.send(error)
    }


}

let deleteRestaurent = async (req, res) => {
    try {
        const userdata = await restaurentModel.findByIdAndDelete(req.params.id);
        if (!userdata) return res.json({ msg: "No Restaurent" })
        return res.json({ msg: "deleted", userdata })
    } catch (error) {
        return res.send(error)
    }


}

module.exports = {
    addRestaurent,
    getAllRestaurent,
    getIdRestaurent,
    deleteRestaurent,
}