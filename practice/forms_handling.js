// 1- we study about the forms handling in the backend 
// 2- cookie and parser for this we install the package from the npm install cookie-parser
const expres=require ('express')

const app=expres()

// for the login authentication we must add this two line of code 
app.use(expres.json())  //ye  line user ke data ko readable banayega 
app.use(expres.urlencoded({extended:true}))   //ye  line user ke data ko readable banayega


// middileware
app.use(function(req,res,next){
    console.log("Middleware function called");
    next();
});

// routes
app.get('/',(req,res)=>{
    console.log("this is home page");
   res.send("Welcome to the home page");
});

app.listen(3000)