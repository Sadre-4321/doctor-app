const express = require('express');
const socket = require('socket.io');
const http = require('http');
const { Chess } = require('chess.js');
const path = require('path');
const { log } = require('console');
// import AnimatedBox from "./AnimatedBox";
// const AnimatedBox=require ("./AnimatedBox")


const app = express();

const server=http.createServer(app); // intialize http server with express
const io=socket(server); // initialize socket.io with http server


const chess = new Chess();  // initialize chess.js

let players={}; // to store player info
let currentPlayer='w'; // to track current turn

app.set('view engine','ejs');
app.use(express.static(path.join(__dirname,'public')));








app.get('/',(req,res)=>{
    res.render('index',{title:'chess game'});
})

io.on('connection', function(uniquesocket){    // this function runs when a user connects to our application
    console.log('New user connected');

    uniquesocket.on('Hii',function(){  // Backend ne Hii frntend se receive kiya
        
        io.emit("Hello , How are you") // ab ye backned se frontend ko jayega 
    });
    uniquesocket.on("disconnect", function(){
        console.log("disconnected");
        
    })
    if(!players.white){
      players.white=uniquesocket.id;
      uniquesocket.emit("playerRole","W")
    }else if(!players.black){
        players.black=uniquesocket.id;
        uniquesocket.emit("playerRole","B")
    } else {
        uniquesocket.emit("spectatorRole");
    }

    uniquesocket.on("disconnect",function(){
        if(uniquesocket.id=== players.white){
            delete players.white;
        }else if(uniquesocket.id===players.black){
            delete players.black;
        }
    })

    uniquesocket.on("move",(move)=>{
        try{
            if(chess.turn==='W' && uniquesocket.id !==players.white) return
            if(chess.turn==='B' && uniquesocket.id !==players.black) return;
            const result=chess.move(move);
            if(result){
                currentPlayer=chess.turn();
                io.emit("move", move);
                io.emit("boardState",chess.fen()); // real chess board ka state use kr rhe hai ke kon sa position kaha rhega 
            }else{
                console.log("Invalid move",move);
                uniquesocket.emit("invalidMove",move);
                
            }

        }catch(err){
            console.log(err);
            uniquesocket.emit("Invalid move",move);
            
            
        }
    })

});
server.listen(3000,()=>{
    console.log('Server is running on port 3000');
})
