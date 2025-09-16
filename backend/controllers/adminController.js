// Api for controlling or adding doctor
import validator from 'validator'
import bcrypt from 'bcrypt'
import {v2 as cloudinary} from 'cloudinary'
import doctorModel from '../models/doctorModel.js'
import jwt from 'jsonwebtoken'


const addDoctor=async (req,res)=>{
    try{
        const{ name,email,password,image,specialization,degree,experience,about,available,fees,address }=req.body;
        // here we just need to create a form data and to pass the form data we just need a middileware which is multer
        // so for creaitng the middile ware we just create a middileware multer file in middileware folder multer.js

        const imageFile=req.file;


        // cheking for all data to add doctor 
        if(!name || !email || !password || !imageFile || !specialization || !degree || !experience || !about || !available || !fees || !address) {
            return res.status(400).json({Success: false, message:"missing details"});
        }

        // validating the email format

        if(!validator.isEmail(email)) {
            return res.status(400).json({Success: false, message:"Invalid email"});
        }

        // validating the strong passwords
       if(password.length<8){
        return res.json({Success:false,message:"please enter yhe valid email"})
       }

    //     hashing docotr password 
     

    const salt=await bcrypt.genSalt(10);
    const hashedPassword=await bcrypt.hash(password,salt);

    // upload image to the clouduanry
    const uploadImage=await cloudinary.uploader.upload(imageFile.path,{
        folder:"doctors",
        width:300,
        height:300,
        crop:"scale"
    });
    const imageUrl=uploadImage.secure_url; 

    const doctorData={
        name,
        email,
        password:hashedPassword,
        image:imageUrl,
        specialization,
        degree,
        experience,
        about,
        available,
        fees,
        address:JSON.parse(address),
            date:Date.now()
    };

    const newDoctor=new doctorModel(doctorData);
    await newDoctor.save();

    res.json({Success:true,message:"Doctor added successfully",doctor:newDoctor});

    }catch(error){
        console.log(error);
        // res.json({Success:false ,"Internal Server Error"},);

    }
}

// API for the admin login

const loginAdmin=async (req,res)=>{
    try{
        const{email,password}=req.body;

        
        

        if(email===process.env.ADMIN_EMAIL && password===process.env.ADMIN_PASSWORD){
            const token=jwt.sign(email+password,process.env.JWT_SECRET,{expiresIn:'1d'});
            return res.status(200).json({Success:true,message:"Admin logged in successfully",token });
        }
        else{
            res.json({Success:false,message:"All fields are required"});
        }

        res.json({Success:true,message:"Admin logged in successfully"});
    } catch(error) {
        console.log(error);
        res.status(500).json({Success:false, message:"Internal Server Error"});
    }
}

export {addDoctor,loginAdmin};