//  here we will crete the mongoose model for the doctor so that we can store the data in our data base
//  here to crete the doctor model 1st we import the mongoose

import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  image: { type: String, required: true },
  specialization: { type: String, required: true },
  degree: { type: String, required: true },
  experience: { type: Number, required: true },
  about: { type: String, required: true },
  available: { type: Boolean, required: true },
  fees: { type: Number, required: true },
  address: { type: Object, required: true },
  date: { type: Number, default: Date.now },
  slots_booked: { type: Object, default: [] }
},{minimize: false });

const doctorModel = mongoose.models.doctor || mongoose.model("Doctor", doctorSchema);

export default doctorModel;
