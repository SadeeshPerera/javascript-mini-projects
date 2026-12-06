function addNumber(){
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    let sum = a+b;
    alert("The sum is"+sum);
}
function subNumber(){
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    let sub = a -b;
    alert("The sub is"+sub);
}
function mulNumber(){
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    let mul = a*b;
    alert("The mul is"+mul);
}
function diviNumber(){
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    let divi = a /b;
    alert("The divi is"+divi);
}

function reload(){
    location.reload();
}

//Grade Calculation
function result(){
    let a = parseInt(document.getElementById("marks").value);
    if (a >= 75 && a<=100){
        alert("A");
    }
    else if(a >=65 && a<75){
        alert("B");   
    } 
    else if (a>=50 && a<65){
        alert("C");
    }
    else if(a>=0 && a<50) {
        alert("F");
    }
    else{
        alert("Invalid Input");
    }
}



//Phone Number Validation
function validation(){
    let phone =document.getElementById("phone").value;
    let phoneLength = phone.length;
    let firstNum = phone.substr(0,1);
    let secNum = phone.substr(0,2);
    let lastNum = phone.substr(phoneLength-9,9);
     
     if (phoneLength < 9 ){
        alert("Invalid Number");
        document.getElementById("ph").innerHTML= "Invalid Number";  
        }
    else if (phoneLength == 9 ){
        alert("Validation Successful");
        document.getElementById("ph").innerHTML= "94"+phone;  
     }
    else if (phoneLength == 10 && firstNum == 0){
        alert("Validation Successful");
        document.getElementById("ph").innerHTML= "94"+lastNum;
    }
    else if (phoneLength == 11 && secNum == 94){
        alert("Validation Successful");
        document.getElementById("ph").innerHTML="94"+lastNum;
    }
    else{
        alert("Invalid Number");
        document.getElementById("ph").innerHTML= "Invalid Number";  
    }

}  



//Calculator
function fn1(){
    let a= document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = a + 1;
}
function fn2(){
    let a= document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = a + 2;
}
function fn3(){
    let a= document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = a + 3;
}
function fn4(){
    let a= document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = a + 4;
}
function fn5(){
    let a= document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = a + 5;
}
function fn6(){
    let a= document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = a + 6;
}
function fn7(){
    let a= document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = a + 7;
}
function fn8(){
    let a= document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = a + 8;
}
function fn9(){
    let a= document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = a + 9;
}
function fn0(){
    let a= document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = a + 0;
}
function fnclr(){
    let a =document.getElementById("answer").innerHTML ;
    document.getElementById("answer").innerHTML = a.slice(0, -1);

}

let op;
let fsave;
let ssave;

function fnadd(){
    fsave=document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = 0;
    op = "add";

}
function fnsub(){
    fsave=document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = 0;
    op = "sub";

}
function fnmul(){
    fsave=document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML = 0;
    op = "mul";

}
function fndiv(){
    fsave=document.getElementById("answer").innerHTML;
    document.getElementById("answer").innerHTML =0 ;
    op = "div";

}

function fneq(){
    ssave = document.getElementById("answer").innerHTML;
    if (op == "add"){
        document.getElementById("answer").innerHTML= parseFloat(fsave)+parseFloat(ssave);
    }
    else if (op == "sub"){
        document.getElementById("answer").innerHTML = parseFloat(fsave)-parseFloat(ssave);
    }
    else if (op == "mul"){
        document.getElementById("answer").innerHTML = parseFloat(fsave)*parseFloat(ssave);
    }
    else if (op == "div"){
        document.getElementById("answer").innerHTML = parseFloat(fsave)/parseFloat(ssave);
    }
    else{
        document.getElementById("answer").innerHTML = "Error";
    }
}

function fnallclr(){
    document.getElementById("answer").innerHTML=0;
    fsave =0;
    ssave =0;
    op = "";
}



//Switch (Date)
let day;
switch (new Date().getDay()) {
    case 1:
        day = "Monday" ;
        break;
    case 2:
        day = "Tuesday";
        break;
    case 3:
        day= "Wednesday";
        break;
    case 4:
        day = "Thursday";
        break;
    case 5:
        day = "Friday";
        break;
    case 6:
        day = "Saturday";
        break;  
    case 0:
        day = "Sunday";
        break;

}
document.getElementById("date").innerHTML = "Today is "+day;

document.write("Hi");

