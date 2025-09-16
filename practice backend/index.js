const express=require ('express')   
app=express();
const path =require('path')
const fs=require('fs');
const { log } = require('console');

app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.use(express.static(path.join(__dirname,'public')))  // here we study about the setting up public static files 


app.set('view engine','ejs'); // here we use ejs as our template engine

app.get('/',function(req,res){
    fs.readdir(`./files`,function(err,files){
        res.render("index",{files:files });
    })
    

})

app.get('/files/:filename',function(req,res){
    fs.readFile(`./files/${req.params.filename}`,'utf8',function(err,data){
        res.render('show',{filename:req.params.filename,filedata:data});
    })

})

app.get('/edit/:filename',function(req,res){
    res.render('edit',{filename:req.params.filename});

})

app.post('/edit',function(req,res){
    fs.rename(`./files/${req.body.preveous}`,`./files/${req.body.new}`,function(err){
        res.redirect("/")
    });

})


app.post('/create',function(req,res){
    fs.writeFile(`./files/${req.body.title.split(' ').join(' ')}.txt`,req.body.details,function(err){
        res.redirect("/")

    });
    
})

app.listen(3000,function(){
    console.log("server is running at port 3000")
})