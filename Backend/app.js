import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { UserModel } from './models/UserModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';


const app = express();
const PORT = 8080;
const url = 'mongodb+srv://pranavk:vWfgILnjviEg0J7i@cluster0.o3jsg1r.mongodb.net/?appName=Cluster0';
const JWT_SECRET ='hvdvay6ert72839289()aiyg8t87qt72393293883uhefiuh78ttq3ifi78272jdsds039[]]pou89ywe'



app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});


app.post('/register', async(req,res)=>{
  console.log(req.body);  
    const {name, email, phone, password} = req.body;
    const existingUser = await UserModel.findOne({email});
    if(existingUser){
        return res.status(400).json({message: "User already exists"});
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new UserModel({
        name,
        email,
        password: hashedPassword
    });
    await newUser.save();
    console.log("Success")
    res.status(201).json({message: "User registered successfully",status: "ok"});
});

app.post('/login', async(req, res) => {
    const { email, password } = req.body;
    const user= await UserModel.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (isPasswordValid) {
        const token = jwt.sign({ email: user.email }, JWT_SECRET);
        if(res.status(201)){
          return res.send({
            status: 'ok',
            data: token,
          });
        }else{
          return res.send({status: 'error', error: 'Invalid credentials'});
        }
    }
});




app.listen(PORT, async() => {
  console.log(`App is listening at PORT:${PORT}`);
  await mongoose.connect(url);
  console.log('Connected to MongoDB');
});