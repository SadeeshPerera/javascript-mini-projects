function main(){

    let comform = document.getElementById("newCard").innerHTML;

    if( comform == "You are lost !"){
          alert("Game Over !! Plz Restart The Game");
    }
    else{
         
    let a;
    do{
    a = Math.floor(Math.random()*14);
    console.log(a);
    }while(a == 0);

    let result = parseInt(document.getElementById("result").innerHTML);
    let total = document.getElementById("result").innerHTML=result+a;
    console.log(total);
      
      if(total < 21){
        document.getElementById("newCard").innerHTML="Generate Another Card?";
      }
      else if(total == 21) {
        document.getElementById("newCard").innerHTML="You are won !!";
        alert("Congralations !");  
        document.getElementById("btn-res").style.display="block";
      }
      else if(total > 21){
        document.getElementById("newCard").innerHTML="You are lost !";
        alert("Lost, click restat button to play again.");
        document.getElementById("btn-res").style.display="block";
      }

    var img = document.createElement("img");
    img.src="image/"+a+".png";
    img.height = 300;

    document.body.appendChild(img);
    }

}


function reload(){
    location.reload();
}




