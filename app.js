let balance=0;

function show(id){
document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
document.getElementById(id).classList.add('active');
}

function showQR(){
document.getElementById("qr").innerHTML=
`<img src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=8393909925-5@ybl&pn=Draco&cu=INR">`;
}

function earn(){
balance+=10;
document.getElementById("bal").innerText=balance;
alert("₹10 added 🎉");
}