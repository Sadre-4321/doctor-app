const express=require('express')
const app=express();
const userModel=require('./models/user');
const jwt=require('jsonwebtoken');

const bcrypt = require('bcrypt');


const cookieParser = require('cookie-parser');
const path=require('path')



app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());

app.get('/',function(req,res){
    res.render('index');
})

app.post('/create', (req,res)=>{
    let {name, username, email, password}=req.body;
    bcrypt.genSalt(10, (err, salt)=> {
       bcrypt.hash(password,salt, async (err,hash)=>{
        let createdUser=await userModel.create({
        name,
        username,
        email,
        password: hash  // in this case the password create can read any one agar hum chhate hai ke hamara password koi na read kre to hum bcrypt ka use krke usko hash kr denge
    })
    let token=jwt.sign({email},"jkjsd");
    res.cookie("token",token);
    res.send(createdUser)


       })
    });
    
})

app.get('/login',function(req,res){  // here we use the login route
    res.render('login')
})

app.post('/login',async function(req,res){  // jaise user login kiya to aab cookies check krega ke ye account hai ya nhi
    let user= await userModel.findOne({email:req.body.email})  // yha pr hum email se user ko dhund rhe hai
    if(!user) return res.send("something went wrong") // agr user nhi mila to user not found

    bcrypt.compare(req.body.password,user.password,function(err,result){
       if(result){
        let token=jwt.sign({email:user.email},"jkjsd")  // yha pr hum token create kr rhe hai
        res.cookie("token",token)  // yha pr hum cookie create kr rhe hai
        res.send("user logged in successfully")  // yha pr hum user ko success message de rhe hai
       } 
       else res.send("email or password is incorrect")
    })

})

app.get('/logout', function(req,res){  //logout route
    res.cookie("token" , ""); //here we  use to logout the data from the cloud 
    res.redirect('/')

})

app.listen(3000,function(){
    console.log('server is running at port 3000')
})