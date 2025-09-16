const express=require('express');
const app=express();
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const path=require('path');




const userModel=require('./models/user');
const postModel=require('./models/post');
const cookieParser = require('cookie-parser');
const multerConfig=require('./config/multerconfig');
app.set('view engine','ejs')
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())
app.use(express.static(path.join(__dirname,'public')))






app.get('/profile' , isLoggedIn, async (req,res)=>{
    let user=await userModel.findOne({email:req.user.email});
    await user.populate('posts');
    res.render('profile',{user});
})


// here we create the post model routes

app.post('/post' , isLoggedIn, async (req,res)=>{
    let user=await userModel.findOne({email:req.user.email});
    let content=req.body.content;
    let post=await postModel.create({
        user:user._id,
        content:content
        
    })
    user.posts.push(post._id);
    await user.save();
    res.redirect('/profile');
})


app.post('/update/:id' , isLoggedIn, async (req,res)=>{
    let post=await postModel.findOneAndUpdate({_id:req.params.id},{content:req.body.content})
    res.redirect('/profile');
})

// here we create the edit post route
app.get('/edit/:id' , isLoggedIn, async (req,res)=>{
    let post=await postModel.findOne({_id:req.params.id}).populate('user');
    
    res.render('edit',{post});
    
})

app.get('/profile/upload' , isLoggedIn, async (req,res)=>{
    
    res.render('uploadfile');
    
})

// app.post('/upload' , isLoggedIn, upload.single('pdf') , async (req,res)=>{
//     let user=await userModel.findOne({email:req.user.email});
//     user.profilepic=req.file.filename;
//     await user.save();
//     res.redirect('/profile');
// })

//  here we create the like status that through which user the like button tapped
app.get('/like/:id', isLoggedIn, async (req,res)=>{
    let post = await postModel.findOne({_id: req.params.id});
    
    if(post.likes.indexOf(req.user.userid) === -1){
        post.likes.push(req.user.userid);
    } else {
        post.likes.splice(post.likes.indexOf(req.user.userid), 1);
    }

    await post.save();
    res.redirect('/profile');
});



app.get('/' , (req,res)=>{
    res.render('index');
})

app.get('/login' , (req,res)=>{
    res.render('login');
})


// user registered krega
app.post('/register' , async (req,res)=>{
    let {username,age,email, name,password}=req.body;

   let user=await userModel.findOne({email});     // here we check the duplicate email id name  ke dusra koi user hai ya nhi
   if(user) return res.status(500).send("user already exists"); // if user available to ye line code kaam krega 

   bcrypt.genSalt(10, (err,salt)=>{
    bcrypt.hash(password,salt, async (err,hash)=>{
       let user = await userModel.create({
            username,
            name,
            age,
            email,
            password:hash
        });

        let token=jwt.sign({email:email, userid:user._id}, "akibkhan");
        res.cookie("token",token);
        res.send("registered");
    })

   })
})



// ab user login krega registered krne ke baad
app.post('/login' , async (req,res)=>{
    let {email,password}=req.body;

   let user=await userModel.findOne({email});     // here we check the duplicate email id name  ke dusra koi user hai ya nhi
   if(!user) return res.status(500).send("something went wrong"); // if user exist hi nhi krta to ye show krega

   bcrypt.compare(password,user.password, function(err,result){
    if(result) {
        
        let token=jwt.sign({email:email, userid:user._id}, "akibkhan");
        res.cookie("token",token);
        res.status(200).redirect("/profile");

    }else{
        res.redirect('/login');
    }
    
    // else res.status(500).send("invalid username or password");
   })

  
});


// user logout krega apna data
app.get('/logout',(req,res)=>{
    res.cookie("token","").send("logged out");
    res.redirect('/login');
})


// ab ye sab hone ke baad register login logout hone ke baad ek middileware banayenge jo ke check krega ke user login hai ya nhi
// agar login hai to redirect page pe krega agar  nhi krkr ha hai to ek masge aayega "please login frst"

function isLoggedIn(req,res,next){
    if(req.cookies.token==="") res.redirect('/profile')
    else{
        let data=jwt.verify(req.cookies.token,"akibkhan");
        req.user=data;
        next();
    }
    
}



app.listen(3000);
