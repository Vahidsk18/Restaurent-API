const categoryModel = require("../models/categoryModel");

let createCategory = async (req, res) => {

    const { title, imgurl } = req.body
    if (!title) return res.json({ msg: "enter title or image" });

    let category = await categoryModel.create({
        title, imgurl
    })

    return res.json({ msg: "category done" })

}


let getCategory = async (req, res) => {

    let category = await categoryModel.find({})

    if (category.length == 0) return res.json({ msg: "No Category Found" });

    return res.json({ msg: "category done", categlength: category.length, categ: category })

}


let updateCategory = async (req, res) => {
    try {
        const Id = req.params.id
        const { title, imgurl } = req.body
        if (!title) return res.json({ msg: "enter title or image" })

        let category = await categoryModel.findByIdAndUpdate(Id, { title, imgurl }, { new: true, })

        if (!category) return res.json({ msg: "Error in Updating Category" });

        return res.json({ msg: "category updated", categ: category })
    } catch (error) {
        return res.json({ msg: "Error Found", error: error });
    }
}

let deleteCategory = async (req, res) => {
    try {
        const Id = req.params.id
        let category = await categoryModel.findByIdAndDelete(Id)

        if (!category) return res.json({ msg: "No Category Found" });

        return res.json({ msg: "category Deleted" })
    } catch (error) {
        return res.json({ msg: "Error Found", error: error });
    }
}

module.exports = {
    createCategory,
    getCategory,
    updateCategory,
    deleteCategory
}