const apiurl = " https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=";

let input = document.querySelector('#input');
let button = document.querySelector('button');
let QRimg = document.querySelector('#QRimg');
let imgbox = document.querySelector('#imgbox');


button.addEventListener('click',generateQR);

function generateQR() {
    if (input.value == "") {
        alert("please enter the text or url")
    }
    else{
        QRimg.src = apiurl + input.value;
        imgbox.classList.add('showimg');
    }
   
    
}
