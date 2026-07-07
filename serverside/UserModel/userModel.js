const mongoose = require("mongoose")

const UserModel = mongoose.Schema



const userModel = new UserModel({
    post: String,
    image: String
})

module.exports = mongoose.model('MernCollections', userModel)