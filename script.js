const selectBox=document.getElementById("select_box");
const btnX=document.getElementById("btnX");
const btnO=document.getElementById("btnO");
const playboard=document.getElementById("playboard");
const boxes=document.querySelectorAll("section span");
const players=document.getElementById("players");
const winnerText=document.getElementById("winner");
const result=document.getElementById("result");
const replayBtn=document.getElementById("btn");

window.onload=()=>{
    btnX.onclick=()=>{
        selectBox.classList.add("hide");
        playboard.classList.add("show");
    }
    btnO.onclick=()=>{
        selectBox.classList.add("hide");
        playboard.classList.add("show");
        players.setAttribute("class","players active player");
    }
    
    for(let i=0;i<boxes.length;i++){
        boxes[i].setAttribute("onclick","clickedBox(this)");
    }

    replayBtn.addEventListener("click",()=>{
        location.reload();
    });

}

let playerXicon="fas fa-times";
let playerOicon="far fa-circle";
let playerSign="X";
let turn=0;
let winner;

// user click function
function clickedBox(element){
    if(players.classList.contains("player")){
        element.innerHTML=`<i class="${playerOicon}"></i>`;
        players.classList.remove("active");
        playerSign="O";
        console.log("userSign "+playerSign);
        element.setAttribute("id",playerSign);
        turn++;
        console.log(turn);
    }else{
        element.innerHTML=`<i class="${playerXicon}"></i>`;
        players.classList.add("active");
        console.log("userSign "+playerSign);
        element.setAttribute("id",playerSign);
        turn++;
        console.log(turn);

    }
    element.style.pointerEvents="none";
    let randomDelayTime=((Math.random()*1000)+200).toFixed();
    setTimeout(()=>{
        bot();
    },randomDelayTime);

    if(turn>=3){
        winner=checkForWinner();
        if(winner!=null){
            winnerText.innerText=winner;
            result.classList.add("show");
            playboard.classList.remove("show");
        }
    }
}

// bot function
function bot(){
    let playerSignBot="O";
    let array=[];
    for(let i=0;i<boxes.length;i++){
        if(boxes[i].childElementCount==0){
            array.push(i);
        }
    }
    let randomBox=array[Math.floor(Math.random() * array.length)];
    if(array.length>0){
        if(players.classList.contains("player")){
            boxes[randomBox].innerHTML=`<i class="${playerXicon}"></i>`;
            players.classList.add("active");
            playerSignBot="X";
            console.log("botSign "+playerSignBot);
            boxes[randomBox].setAttribute("id",playerSignBot);
        }else{
            boxes[randomBox].innerHTML=`<i class="${playerOicon}"></i>`;
            players.classList.remove("active");
            console.log("botSign "+playerSignBot);
            boxes[randomBox].setAttribute("id",playerSignBot);
        }
    }
    boxes[randomBox].style.pointerEvents="none";

    if(turn>=3){
        winner=checkForWinner();
        if(winner!=null){
            winnerText.innerText=winner;
            result.classList.add("show");
            playboard.classList.remove("show");
            
        }
    }
}

//lets work to select the winner
function checkForWinner(){
    let a=[];
    let winner;
    for(let i=0;i<boxes.length;i++){
        // console.log(`Box ${i}:`, boxes[i].innerHTML, "Child count:", boxes[i].childElementCount);
        if(boxes[i].childElementCount>0){
            a.push(i);
            console.log(a);
        }
    }

    
        if(a.includes(0) && a.includes(1) && a.includes(2) ||
        a.includes(3) && a.includes(4) && a.includes(5) ||
        a.includes(6) && a.includes(7) && a.includes(8) ||
        a.includes(0) && a.includes(3) && a.includes(6) ||
        a.includes(1) && a.includes(4) && a.includes(7) ||
        a.includes(2) && a.includes(5) && a.includes(8) ||
        a.includes(0) && a.includes(4) && a.includes(8) ||
        a.includes(2) && a.includes(4) && a.includes(6) 
        ){
            console.log("here");
            if(checkIndex(0,1,2)){
                winner=getID(1);
            }else if(checkIndex(3,4,5)){
                winner=getID(3);
            }else if(checkIndex(6,7,8)){
                winner=getID(6);
            }else if(checkIndex(0,3,6)){
                winner=getID(6);
            }else if(checkIndex(1,4,7)){
                winner=getID(1);
            }else if(checkIndex(2,5,8)){
                winner=getID(2);
            }else if(checkIndex(0,4,8)){
                winner=getID(0);
                console.log(getID(0));
            }else if(checkIndex(2,4,6)){
                winner=getID(2);
            }
        }

    // if(a.includes(0) && a.includes(1) && a.includes(2)){
    //     if(checkIndex(0,1,2)){
    //         winner=getID(1);
    //     }
    // }else if(a.includes(3) && a.includes(4) && a.includes(5)){
    //     if(checkIndex(3,4,5)){
    //         winner=getID(3);
    //     }
    // }else if(a.includes(6) && a.includes(7) && a.includes(8)){
    //     if(checkIndex(6,7,8)){
    //         winner=getID(6);
    //     }
    // }else if(a.includes(0) && a.includes(3) && a.includes(6)){
    //     if(checkIndex(0,3,6)){
    //         winner=getID(6);
    //     }
    // }else if(a.includes(1) && a.includes(4) && a.includes(7)){
    //     if(checkIndex(1,4,7)){
    //         winner=getID(1);
    //     }
    // }else if(a.includes(2) && a.includes(5) && a.includes(8)){
    //     if(checkIndex(2,5,8)){
    //         winner=getID(2);
    //     }
    // }else if(a.includes(0) && a.includes(4) && a.includes(8)){
    //     if(checkIndex(0,4,8)){
    //         winner=getID(0);
    //         console.log(getID(0));
    //     }
    // }else if(a.includes(2) && a.includes(4) && a.includes(6)){
    //     if(checkIndex(2,4,6)){
    //         winner=getID(2);
    //     }
    // }

    if(winner=="X" || winner=="O"){
        return winner
    }
    else return null
}

function getID(index){
    return document.querySelector(".box"+index).id;
}

function checkIndex(v1,v2,v3){
    s1=getID(v1);
    console.log("sign of "+v1+" is "+s1);
    s2=getID(v2);
    console.log("sign of "+v2+" is "+s2);
    s3=getID(v3);
    console.log("sign of "+v3+" is "+s3);
    if(s1===s2 && s2===s3){
        return true
    }else{
        return false
    }
}
