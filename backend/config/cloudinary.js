// here we use the When Cloudinary says "we use the Cloudinary Secret and API Key to secure the Cloudinary storage," it means these credentials act like a password and lock to protect your cloud storage from unauthorized access
import {v2 as cloudinary} from 'cloudinary';

const connectCloudinary = async () => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_SECRET_KEY
  });
};

export default connectCloudinary;
