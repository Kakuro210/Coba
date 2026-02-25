//Menyiapkan Canvas
const mycanvas = document.getElementById('mycanvas');

//Atur ukuran Canvas
mycanvas.width = window.innerWidth;
mycanvas.height = window.innerHeight;

//Tentukan Contex
const ctx = mycanvas.getContext('2d');

// membuat rectangle
ctx.fillStyle = 'blue';
ctx.strokeStyle = '#999';
ctx.lineWidth = 5;

ctx.rect(50, 50, 300, 300);
ctx.fill();
ctx.stroke();

//membuat circle
ctx.fillStyle = 'lightblue';
ctx.strokeStyle = '#999';
ctx.lineWidth = 2 ;

ctx.beginPath();
ctx.arc (600, 200, 159, 0, 2 * Math.PI);
ctx.closePath();
ctx.fill();
ctx.stroke();   

//membuat Triangle
ctx.fillStyle = 'lightgreen';
ctx.strokeStyle = '000';
ctx.linewidth = 2;

ctx.beginPath();
ctx.moveTo(800,100);
ctx.lineTo(900, 200);
ctx.lineTo(700, 200);
ctx.lineTo(800, 100);
ctx.closePath();
ctx.fill();
ctx.stroke();


