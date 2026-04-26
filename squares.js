let squareArea = document.querySelector("#squarearea");
let squareCount = parseInt(Math.random()*21)+30;
let topZ = 100;

for(let i = 0; i < squareCount; i++){
    addSquare();
}

function addSquare(){
    let square = document.createElement("div");
    square.className = "square";

    square.style.left = parseInt(Math.random()*650)+"px";
    square.style.top = parseInt(Math.random()*250)+"px";

    let size = parseInt(Math.random()*11)+45; //45-55
    square.style.width = size+"px";
    square.style.height = size+"px";

    square.style.backgroundColor = getRandomColor();

    square.onclick = function(){
        if(square.style.zIndex == topZ){
            square.remove();
        } else {
            topZ++;
            square.style.zIndex = topZ;
        }
    }

    squareArea.append(square);
}

function getRandomColor(){
    let letters = "0123456789ABCDEF";
    let color = "#";

    for(let i = 0; i < 6; i++){
        color += letters.charAt(parseInt(Math.random()*letters.length));
    }

    return color;
}

function changeColors(){
    let squares = document.querySelectorAll(".square");

    for(let i = 0; i < squares.length; i++){
        squares[i].style.backgroundColor = getRandomColor();
    }
}