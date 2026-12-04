const usermodel = require('../models/usermodel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const sendemail = require('../utils/gmail')

let signup = async(req,res)=>{
    const {username,password,email,role}=req.body
//c1----verify whether user is providing all the details or not??
    if(!username || !password || !email || !role)
    {
        return res.json({msg:"missing fields"})
    }
//c2----Check whether the username already exists or not
    let userfound = await usermodel.findOne({username})
    if(userfound){
        return res.json({msg:"User already exists"})
    }
//    T-hash the password before storing them in db
    let hashedpassword=await bcrypt.hash(password,10)
    await usermodel.create({username,password: hashedpassword,email,role})  

    res.json({msg:"Registration Successfull"})
    await sendemail(email,username);

}

let signin = async(req,res)=>{
    const {email,password}= req.body
    if(!email || !password){
        return res.json({msg:"missing fields"})
    }
    let userfound = await usermodel.findOne({email})
    if(!userfound){
        return res.json({msg:"email or password is wrong"})
    }
    let ispassword = await bcrypt.compare(password,userfound.password)
    if(!ispassword){
        return res.json({msg:"email or password is wrong"})
    }

    let token = await jwt.sign({useremail:email,role:userfound.role,aud:'sece backend'},
        process.env.JWTSECRET,
        {expiresIn:'10d'}
    )

 res.json({msg:"login successful", token})
}

module.exports = {signup,signin}
