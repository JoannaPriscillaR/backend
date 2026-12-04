const mongoose = require('mongoose')

let userschema = new mongoose.Schema({
    username:{type:String,required:true,unique:true},
    password:{type:String,required:true,min:8},
    email:{type:String,required:true,unique:true},
    role:{type:String,enum:["seller","buyer","admin"],required:true},
},{timestamps:true})

let usermodel=mongoose.model('users',userschema)

module.exports=usermodel