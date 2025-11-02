import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { v2 as cloudinary } from 'cloudinary';
import mongoose from "mongoose";
import {storeUserInfo,getNearByUsers} from './controllers/funct.js';
import { getChatbotResponse } from './controllers/ai.js';
import nodemailer from "nodemailer";

dotenv.config();

const app = express();

app.use(express.json());


const sendMails = async(users)=>{
  const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "jukantisuprith@gmail.com",
        pass: "jqjy kfuh mbrj xvlr",  
      },
    });
  for(const user of users){
    console.log("Sending email to:", user.userId);
    if(user.userId==="2")continue;
    const mailOptions = {
      from: "Team Maya",
      to: user.userId,
      subject: "Nearby Plant Disease Alert",
      text: `Hello,\n\nA plant disease has been detected near your location. Please take necessary precautions to protect your crops.\n\nBest regards,\nTeam Maya`,
    };
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent to:", user.userId, info.response);
  }
}

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch(err => console.error("❌ MongoDB connection failed:", err));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.get('/',(req,res)=>{
    res.send('Hello World!');
})


app.post('/upload', async(req,res)=>{
    const {image,lat,lon,user} = req.body;
    console.log("📸 Received image for upload. Lat:", lat, "Lon:", lon);
    const base64Image = image[0];
    const uploadStr = `data:image/jpeg;base64,${base64Image}`;

    const cldres = await cloudinary.uploader.upload(uploadStr);
    const url = cldres.secure_url;

    storeUserInfo(user,lon,lat)

    const apiResponse = await fetch("https://plant.id/api/v3/health_assessment", {
        method: "POST",
        headers: {
          "Api-Key": "5G7GzD86anEcnSkH91Rvw5zVwaKxLK8EWqzxsspW0iAwjBXnxd",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          images: [base64Image],
          similar_images: true,
          health: "all",               
          classification_level: "all"  
        })
      });
      console.log("✅ Uploaded to Cloudinary:", url);

    const text = await apiResponse.text();
    const result = JSON.parse(text);
    const isPlant = result?.result?.is_plant.binary;
    const isHealthy = result?.result?.is_healthy.binary;
    const diseases = result?.result?.disease?.suggestions || [];
    if(!isPlant){
      return res.send({finalRes: "The uploaded image is not of a plant.",url});
    }
    if(isHealthy){
      return res.send({FinalRes: "The plant is healthy.",url});
    }
    const weatherResponse = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.OPENWEATHER_API_KEY}`);
    const weatherData = await weatherResponse.json();
    const temperatureC = weatherData.main.temp - 273.15;
    const humidity = weatherData.main.humidity;


    const rawResponse = await getChatbotResponse(weatherData,diseases,"why it happened and how to cure this", "en");
    const nearbyUsers = await getNearByUsers(lon,lat);
    console.log("🌿 Nearby users found:", nearbyUsers);
    await sendMails(nearbyUsers.users);
    console.log(rawResponse);
    const cleanResponse = rawResponse
    .replace(/```json|```/g, "") // remove ```json and ```
    .trim();
    let finalRes = JSON.parse(cleanResponse);
    res.send({message:"success",url,finalRes});
});


app.listen(5050,()=>{
    console.log("started");
})



