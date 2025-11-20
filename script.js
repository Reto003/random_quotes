let arr =
   [
   "Stay sharp",
   "Own your day",
   "Think bigger",
   "No excuses",
   "Move forward",
   "Stay hungry",
   "Be uncommon",
   "Protect your peace",
   "Work in silence",
   "Rise again",
   "Be kind",
   "Keep going",
   "Stay real",
   "Choose calm",
   "Level up",
   "Focus hard",
   "Trust yourself",
   "Stay patient",
   "Breathe deep",
   "Do better"
]


let btn = document.querySelector("button")

btn.addEventListener('click',function(){
   let h1 = document.createElement("h1")
   let num = Math.floor(Math.random()*arr.length);
   let x = Math.random()*100;
   let y = Math.random()*100;
   let scl = Math.random()*3;
   let rot = Math.random()*360;
   h1.innerHTML = arr[num];
   h1.style.position = 'absolute'
   h1.style.top = y+"%"
   h1.style.right = x+"%"
   h1.style.scale = scl
   h1.style.rotate = rot+"deg"
   document.querySelector("main").appendChild(h1);
   

})