

function renderImage() {
 var canvas = document.getElementById("mycanvas");
 var ctx = canvas.getContext("2d");
 // ambil gambar dari elemen <img>
 var img = document.getElementById("maki");
 // render ke Canvas
 ctx.drawImage(img,10,10);
 }
