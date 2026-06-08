window.onload = function(){

    alert("أهلاً بك في متجر الهواتف 📱");

};

const darkBtn = document.getElementById("darkModeBtn");

if(darkBtn){

darkBtn.addEventListener("click", () => {

document.body.classList.toggle("dark-mode");

});

}

let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.getElementById("cartCount").textContent = cart.length;

const buyButtons = document.querySelectorAll(".buyBtn");

const phones = [

{name:"iPhone 16 Pro Max", price:1399},

{name:"Samsung Galaxy S25 Ultra", price:1299},

{name:"RedMagic 10 Pro", price:899},

{name:"Xiaomi 15 Ultra", price:1099},

{name:"Google Pixel 9 Pro", price:999},

{name:"OnePlus 13", price:949},

{name:"Honor Magic 7 Pro", price:999},

{name:"Oppo Find X8 Pro", price:1049}

];

buyButtons.forEach((button,index)=>{

button.addEventListener("click",()=>{

cart.push(phones[index]);

localStorage.setItem("cart",JSON.stringify(cart));

document.getElementById("cartCount").textContent = cart.length;

alert("تمت إضافة الهاتف إلى السلة 🛒");

});

});