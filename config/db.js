const mongoose = require('mongoose')

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGOURL)
        console.log(`connection DB,${mongoose.connection.host}`);
    } catch (e) {
        console.log(e);
    }
}


module.exports = {
    connectDb
}