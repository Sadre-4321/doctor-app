const express= require ('express');
const app=express();

const userModel=require('./userModel');
const cookieParser = require('cookie-parser');

app.get('/' ,function(req,res){
    console.log('hey')
})

app.get('/create/subham' , async (req,res)=>{
    let createdUser= await userModel.create({
        name:'subham kumar',
        username:'subham123',
        email:'subham@example.com'
    })
    res.send(createdUser)
})

app.get('/create' , async (req,res)=>{
    let newUser= await userModel.create({
        name:'akib khan ',
        username:'akib1423',
        email:'akib@example.com'
    })
    res.send(newUser)
})

app.get('/read', async (req,res)=>{
    let users=await userModel.find({username:"akib1423"});
    res.send(users)
})

app.get('/update', async (req,res)=>{
    let updatedUser= await userModel.findOneAndUpdate({username:"johndoe"}, {name:"sadre alam"}, {new:true})
    res.send(updatedUser)
})


app.delete('/delete', async (req,res)=>{
    let deletedUser= await userModel.findOneAndDelete({username:"akib1423"})
    res.send(deletedUser)
})


// here we study about the authentication and the authorixation and t-fo that we use the concept of the cooikie and the parser 
// so here we need to install the dependencies like npm i jsonwebtoken and bcrypt and cookie-parser

app.use(cookieParser)

app.get('/', function (req,res){
    res.cookie("name","akib khan")
    res.send("cookie has been set")
})


app.get('/meet', function (req,res){
    res.send('read this page ')
})

app.listen(3000,function(){
    console.log("server is running at port 3000")
})
