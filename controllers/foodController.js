const foodModel = require("../models/foodModel");
const orderModel = require("../models/orderModel");


let createFood = async (req, res) => {

    const { title, description, price, imgurl, foodtags, category, code, isavailable, restaurent, rating, ratingcount }
        = req.body;
    if (!title || !description || !price || !restaurent) return res.send({ msg: "required all fields" });

    let food = await foodModel.create({
        title, description, price, imgurl, foodtags, category, code, isavailable, restaurent, rating, ratingcount
    });

    return res.send({ msg: "food created", food })


}

let getFood = async (req, res) => {

    let allfoods = await foodModel.find({})
    if (!allfoods) return res.json({ msg: "No Foods Available" });

    return res.json({ msg: "Done", foodslength: allfoods.length, allfoods })

}

let getFoodById = async (req, res) => {
    try {
        const Id = req.params.id
        if (!Id) return res.json({ msg: "invalid Food Id" })

        const foodData = await foodModel.findById(Id);
        if (!foodData) return res.json({ msg: "No Food Available" })

        return res.json({ msg: "Your Food ", foodData })

    } catch (error) {
        return res.json({ msg: "Error Found", error: error });
    }
}

let getFoodByRestuarentId = async (req, res) => {
    try {
        const RestaId = req.params.id
        if (!RestaId) return res.send({ msg: "invalid Restaurent Id" }, error)

        const foodDataByResta = await foodModel.find({ restaurent: RestaId });
        if (!foodDataByResta) return res.json({ msg: "Restaurent Not Available" })

        return res.json({ msg: "Restaurent with food items", foodDataByResta })

    } catch (error) {
        return res.json({ msg: "Error Found", error: error });
    }
}

let updateFood = async (req, res) => {
    try {
        const Id = req.params.id
        const { title, description, price, imgurl, foodtags, category, code, isavailable, restaurent, rating, ratingcount }
            = req.body;
        if (!title) return res.json({ msg: "enter Food Details" })

        let food = await foodModel.findByIdAndUpdate(Id, { title, description, price, imgurl, foodtags, category, code, isavailable, restaurent, rating, ratingcount }, { new: true, })
        if (!food) return res.json({ msg: "No Food Item Found" });

        return res.json({ msg: "Food updated", updatedfood: food })
    } catch (error) {
        return res.json({ msg: "Error Found", error: error });
    }
}

let deleteFood = async (req, res) => {
    try {
        const Id = req.params.id
        let delfood = await foodModel.findByIdAndDelete(Id)

        if (!delfood) return res.json({ msg: "No Food Found" });

        return res.json({ msg: "Food Deleted" })
    } catch (error) {
        return res.json({ msg: "Error Found", error: error });
    }
}


// ORDER Controller
let placeOrder = async (req, res) => {
    try {
        let { cart } = req.body
        if (!cart) return res.send("No Cart");

        let total = 0;
        let foodCart = cart.map((i) => {
            total += i.price
            return i._id

        })

        let createorder = await orderModel.create({ foods: foodCart, payment: total, buyer: req.isLoggedInUser.id })
        if (!createorder) return res.send({ msg: "Failed order ", });

        res.send({ msg: "order Done", createorder })

    } catch (error) {
        res.send({ msg: error })
    }
}


let orderStatus = async (req, res) => {
    try {

        const Id = req.params.id;
        const { status } = req.body

        if (!status) return res.send({ msg: "enter status" });

        let orderId = await orderModel.findByIdAndUpdate(Id, { status }, { new: true })

        return res.send({ msg: "updated order status" })


    } catch (error) {
        return res.send({ msg: "error order status", error })
    }


}

module.exports = {
    createFood,
    getFood,
    getFoodById,
    getFoodByRestuarentId,
    updateFood,
    deleteFood,
    placeOrder,
    orderStatus,
}