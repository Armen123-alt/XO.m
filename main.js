let a=false
function va1() {
  if(document.getElementById("v1").innerHTML==""){
  if(a==false){document.getElementById("v1").innerHTML = "X";
  
    a=true
    
  }
   else{document.getElementById("v1").innerHTML = "O";
    document.getElementById("v1").style.color="blue"
    a=false
  }
 

  }
 setTimeout(ddd,0)

} 
 
function va2() {
 if(document.getElementById("v2").innerHTML==""){
  if(a==false){document.getElementById("v2").innerHTML = "X";
    
    a=true
    
  }
   else{document.getElementById("v2").innerHTML = "O";
    document.getElementById("v2").style.color="blue"
    a=false
  }
  
}
setTimeout(ddd,0)
}
function va3() {
   if(document.getElementById("v3").innerHTML==""){
  if(a==false){document.getElementById("v3").innerHTML = "X";
    
    a=true
    
  }
   else{document.getElementById("v3").innerHTML = "O";
    document.getElementById("v3").style.color="blue"
    a=false
  }
}
setTimeout(ddd,0)
}
function va4() {
   if(document.getElementById("v4").innerHTML==""){
  if(a==false){document.getElementById("v4").innerHTML = "X";
    a=true
    
  }
   else{document.getElementById("v4").innerHTML = "O";
    document.getElementById("v4").style.color="blue"
    a=false
  }
}
setTimeout(ddd,0)
}
function va5() {
   if(document.getElementById("v5").innerHTML==""){
  if(a==false){document.getElementById("v5").innerHTML = "X";
    
    a=true
    
  }
   else{document.getElementById("v5").innerHTML = "O";
    document.getElementById("v5").style.color="blue"
    a=false
  }
}
setTimeout(ddd,0)
}
function va6() {
    if(document.getElementById("v6").innerHTML==""){
  if(a==false){document.getElementById("v6").innerHTML = "X";
    a=true
  
  }
   else{document.getElementById("v6").innerHTML = "O";
    document.getElementById("v6").style.color="blue"
    a=false
  }
}
setTimeout(ddd,0)
}
function va7() {
  if(document.getElementById("v7").innerHTML==""){
  if(a==false){document.getElementById("v7").innerHTML = "X";
    a=true
    
  }
   else{document.getElementById("v7").innerHTML = "O";
    document.getElementById("v7").style.color="blue"
    a=false
  }
}
setTimeout(ddd,0)
}
function va8() {
  if(document.getElementById("v8").innerHTML==""){
  if(a==false){document.getElementById("v8").innerHTML = "X";
    a=true
    
  }
   else{document.getElementById("v8").innerHTML = "O";
    document.getElementById("v8").style.color="blue"
    a=false
  }
}
setTimeout(ddd,0)
}
function va9() {
   if(document.getElementById("v9").innerHTML==""){
  if(a==false){document.getElementById("v9").innerHTML = "X";
    a=true
    
  }
   else{document.getElementById("v9").innerHTML = "O";
    document.getElementById("v9").style.color="blue"
    a=false
  }
}
setTimeout(ddd,0)
}
 function ddd(){
    if(document.getElementById("v1").innerHTML == "X" && document.getElementById("v2").innerHTML == "X" && 
    document.getElementById("v3").innerHTML == "X" || document.getElementById("v1").innerHTML == "X" && document.getElementById("v4").innerHTML == "X" && 
    document.getElementById("v7").innerHTML == "X" ||
  document.getElementById("v1").innerHTML == "X" && 
  document.getElementById("v5").innerHTML == "X" && 
    document.getElementById("v9").innerHTML == "X" ||
  document.getElementById("v4").innerHTML == "X" && document.getElementById("v5").innerHTML == "X" && 
    document.getElementById("v6").innerHTML == "X" ||
  document.getElementById("v7").innerHTML == "X" && document.getElementById("v8").innerHTML == "X" && 
    document.getElementById("v9").innerHTML == "X" ||
   document.getElementById("v7").innerHTML == "X" && 
  document.getElementById("v5").innerHTML == "X" && 
    document.getElementById("v3").innerHTML == "X"||
   document.getElementById("v3").innerHTML == "X" && 
  document.getElementById("v6").innerHTML == "X" && 
    document.getElementById("v9").innerHTML == "X" ||
   document.getElementById("v2").innerHTML == "X" && 
  document.getElementById("v5").innerHTML == "X" && 
    document.getElementById("v8").innerHTML == "X"){
     setTimeout(() => {
    alert("X win");
    location.reload();
}, 300);
     
    }
  else if(document.getElementById("v1").innerHTML == "O" && document.getElementById("v2").innerHTML == "O" && 
    document.getElementById("v3").innerHTML == "O" || document.getElementById("v1").innerHTML == "O" && document.getElementById("v4").innerHTML == "O" && 
    document.getElementById("v7").innerHTML == "O" ||
  document.getElementById("v1").innerHTML == "O" && 
  document.getElementById("v5").innerHTML == "O" && 
    document.getElementById("v9").innerHTML == "O" ||
  document.getElementById("v4").innerHTML == "O" && document.getElementById("v5").innerHTML == "O" && 
    document.getElementById("v6").innerHTML == "O" ||
  document.getElementById("v7").innerHTML == "O" && document.getElementById("v8").innerHTML == "O" && 
    document.getElementById("v9").innerHTML == "O" ||
   document.getElementById("v7").innerHTML == "O" && 
  document.getElementById("v5").innerHTML == "O" && 
    document.getElementById("v3").innerHTML == "O"||
   document.getElementById("v3").innerHTML == "O" && 
  document.getElementById("v6").innerHTML == "O" && 
    document.getElementById("v9").innerHTML == "O" ||
   document.getElementById("v2").innerHTML == "O" && 
  document.getElementById("v5").innerHTML == "O"&& 
    document.getElementById("v8").innerHTML == "O"){
     setTimeout(() => {
    alert("O win");
    location.reload();
}, 300);
      
    }
  else {
    if (
        document.getElementById("v1").innerHTML !== "" &&
        document.getElementById("v2").innerHTML !== "" &&
        document.getElementById("v3").innerHTML !== "" &&
        document.getElementById("v4").innerHTML !== "" &&
        document.getElementById("v5").innerHTML !== "" &&
        document.getElementById("v6").innerHTML !== "" &&
        document.getElementById("v7").innerHTML !== "" &&
        document.getElementById("v8").innerHTML !== "" &&
        document.getElementById("v9").innerHTML !== ""
    ) {
       setTimeout(() => {
    alert("draw");
    location.reload();
}, 300);
    }
}
  }