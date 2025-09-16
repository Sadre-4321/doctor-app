const socket = io();  // ab mera frontend jo haijo chalega fone pe ya desktop ab wo connected hai server se
const chess=new Chess();
const boardElement=document.querySelector(".chessboard");
let draggedPeice=null;
let sourceSquare=null;
let playerRole=null;


// now we create the some function name
const renderBoard= () =>{
    const board=chess.board();  // isse meraa chess ke sare colun row dimentiton aa chuke hai 
    boardElement.innerHTML="";  // isse mera av page khali dikhega 
    board.forEach((row,rowindex)=>{
        // console.log(row)
        row.forEach((square,squareindex)=>{
            const squareElement=document.createElement("div");
            squareElement.classList.add("square",
                (rowindex+squareindex) %2===0 ? "light" : "dark"
            );
            squareElement.dataset.row=rowindex;
            squareElement.dataset.col=squareindex;
            if(square){
                const pieceElement=document.createElement("div");
                pieceElement.classList.add("piece", square.color === 'w' ? "white" : "black");

                pieceElement.innerText="";
                pieceElement.draggable=playerRole === square.color;
                pieceElement.addEventListener("dragstart",(e)=>{
                    if(pieceElement.draggable){
                        draggedPeice=pieceElement;
                        sourceSquare={row: rowindex, col:squareindex};
                        e.dataTransfer.setData("text/plan","");

                    }
                });

                pieceElement.addEventListener("dragend",(e)=>{
                        draggedPeice=null;
                        sourceSquare=null;
                });

                squareElement.appendChild(pieceElement);


            }

            squareElement.addEventListener("dragover",function(e){
                e.preventDefault();
            });
            squareElement.addEventListener("drop",function(e){
                e.preventDefault();
                if(draggedPeice){
                    const targetSource={
                        row:parseInt(squareElement.dataset.row),
                        col:parseInt(squareElement.dataset.col)

                    };
                    handleMove(sourceSquare,targetSource);
                }
            })
            boardElement.appendChild(squareElement);
             

        });
        
       
    });


}




const handleMove= ()=>{

}

const getPeiceUnicode = ()=>{

}


renderBoard();













socket.emit('Hii');  // ye frontend se user hii masg bhejega backend ko 
socket.on('Hello , How are you',function(){
    console.log('masage recieved');
})
