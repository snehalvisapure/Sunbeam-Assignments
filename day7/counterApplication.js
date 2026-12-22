let count=0;

function increment(){
    count++;
    display();
}

function decrement(){
    count--;
    display();
}

function reset(){
    count=0;
    display();
}

function display(){
    let counter= document.getElementById("counter");

    counter.innerHTML=count;

    if(count>0){
        counter.style.color="green";

        document.getElementById("positive").innerHTML=count;
        document.getElementById("negative").innerHTML=0;
        document.getElementById("zero").innerHTML=0;

    } 
    else if(count<0){
        counter.style.color = "red";

        document.getElementById("positive").innerHTML = 0;
        document.getElementById("negative").innerHTML = count;
        document.getElementById("zero").innerHTML = 0;
    }

    else {
        counter.style.color = "black";

        document.getElementById("positive").innerHTML = 0;
        document.getElementById("negative").innerHTML = 0;
        document.getElementById("zero").innerHTML = 0;
    }
}