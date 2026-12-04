const product = require('../models/productmodel')

let createproducts = async(req,res)=>{
try{
    await product.create(req.body)
    res.status(200).json({msg:"product saved"})
}catch(error){
    res.json({msg:error.message})
}    
}

let bulkproducts = async(req,res)=>{
try{
    await product.insertMany(req.body)
    res.status(201).json({msg:"product saved"})
}catch(error){
    res.json({msg:error.message})
}    
}

let fetchallproducts = async(req,res)=>{
try{
   let productlimit=req.query.maxlimit 
   let fetchedproducts=await product.find().limit(productlimit);
   res.status(200).json(fetchedproducts)
}catch(error){
    res.json({msg:error.message})
}    
}

let fetchproduct = async(req,res)=>{
    try{
        let productid = req.query.pid
        let fetchedproduct = await product.findById(productid)
        if(!fetchedproduct){
            return res.status(404).json({msg:"product not found"})
        }
        res.status(200).json(fetchedproduct)
    }catch(error){
        res.status(500).json({msg:error.message})
    }
}

let updateproduct = async(req,res)=>{
    try{
        let proid=req.params.id
        await product.findByIdAndUpdate(proid,req.body);
        res.json({msg:"product is updated succesfully"})
    }catch (error){
        res.json({msg:error.message})
    }
}



let deleteproduct = async(req,res)=>{
    try{
        let proid=req.params.id
        await product.findByIdAndDelete(proid);
        res.json({msg:"product is deleted succesfully"})

    }catch (error){
        res.json({msg:error.message})
    }
}

module.exports={createproducts,bulkproducts,fetchallproducts,fetchproduct,updateproduct,deleteproduct}