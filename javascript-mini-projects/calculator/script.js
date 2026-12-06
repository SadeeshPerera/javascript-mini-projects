function fn1(){
    a = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML= a + 1;
}

function fn2(){
    a = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML= a + 2;
}

function fn3(){
    a = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML= a + 3;
}

function fn4(){
    a = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML= a + 4;
}

function fn5(){
    a = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML= a + 5;
}

function fn6(){
    a = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML= a + 6;
}

function fn7(){
    a = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML= a + 7;
}

function fn8(){
    a = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML= a + 8;
}

function fn9(){
    a = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML= a + 9;
}

function fn0(){
    a = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML= a + 0;
}


let fsave;
let op;
let ssave;

function fnadd(){
    fsave = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML=0;
    op = "add";
}

function fnsub(){
    fsave = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML=0;
    op = "sub";
}

function fnmul(){
    fsave = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML=0;
    op = "mul";
}

function fndivi(){
    fsave = document.getElementById("answer").innerText;
    document.getElementById("answer").innerHTML=0;
    op = "divi";
}


function fnclr(){
    a=document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = a.slice(0, -1);

}

function fullclr(){
    document.getElementById("answer").innerHTML = 0;
    fsave =0;
    ssave =0;
    op = ""; 
}



function fneq(){
    ssave = document.getElementById("answer").innerHTML;
    if(op == "add"){
        document.getElementById("answer").innerHTML=parseFloat(fsave) + parseFloat(ssave);
    }
    else if(op == "sub"){
        document.getElementById("answer").innerHTML =parseFloat(fsave) - parseFloat(ssave);
    }
    else if(op == "mul"){
        document.getElementById("answer").innerHTML =parseFloat(fsave) * parseFloat(ssave);
    }
    else if(op == "divi"){
        document.getElementById("answer").innerHTML =parseFloat(fsave) / parseFloat(ssave);
    }   
    else{
        document.getElementById("answer").innerHTML = "Error";
    }
}