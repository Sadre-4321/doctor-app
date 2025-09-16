// in this http we just create the server of an application


// const http=require('http'); 

// const server=http.createServer((req,res)=>{
//     res.end("Hello World");
// })

// server.listen(3000);

//  now we study about the express js 
// so express js is a package of the npm 
// express js is a framework
// express js users se request leta hai aur respond krta hai  iske liye hum express ka use krenge 


//1 (yaha pe humne express packge ko use kiya hai )
import express from 'express'  

// aur yaha pe humne express function ko call kiya hai aur iska sara function maine iss app me store kar diya hai 
const app = express() 

// middileware johota hai wo routes se pahle kuch deta hai  uske liye hum app.use  likhte hai 

app.use(function(req,res,next){
    console.log("Middleware is called")
    next();                 
    
})


//2 aur yaha pe ye get hamara routes hai 
app.get('/', (req, res) => {
  res.send('this is my firsst page of the applicationn')
})

app.get('/about',(req,res)=>{
    res.send('this is my ruksar jjjdfjage of the applicationn')
})


// ab hum middileware ko smjhenge 
// example - laptop se request hus  pic do -> ye gya facebook ke server pe -> middleware actionlega ->Routes -> then you get responce of image 
// middileware kya hai agar aap kisi ko v routes ko krne se pahle kuch aap performkarna chahte hai wo hai middileware

// now we study about the error handling
// ex let suppose ke koi user kuch search kiya jo ke maine wo desiggn nhi kiya hai like

app.get("/contact",function(req,res,next){
  return next(new Error("something went wrong"));
  // ye upar ka console hamara console me dikhega 

})

app.use ((err,req,res,next)=>{
  console.log(err.stack);
  res.status(500).send("Something broke!");
})



app.listen(3000);