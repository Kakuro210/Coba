//Menyiapkan Canvas
const mycanvas = document.getElementById('mycanvas');

//Atur ukuran Canvas
mycanvas.width = window.innerWidth;
mycanvas.height = window.innerHeight;

//Tentukan Contex
const ctx = mycanvas.getContext('2d');

//membuat line gradient
const grad = ctx.createLinearGradient(0,0,280,0);
grad.addColorStop (0, "lightblue");
grad.addColorStop (1, "darkblue");

//isi rectangle dengan gradient
ctx.fillStyle = grad;
ctx.fill(10,10,280,130);
