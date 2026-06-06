
const socket=io();
let username='';

async function register(){
 await fetch('/register',{method:'POST',headers:{'Content-Type':'application/json'},
 body:JSON.stringify({username:u.value,password:p.value})});
 alert('Compte créé');
}

async function login(){
 let r=await fetch('/login',{method:'POST',headers:{'Content-Type':'application/json'},
 body:JSON.stringify({username:u.value,password:p.value})});
 let d=await r.json();
 if(d.ok){username=u.value;socket.emit('join',username);alert('Connecté');}
}

function sendMsg(){
 socket.emit('message',msg.value);
 msg.value='';
}

socket.on('history',h=>h.forEach(add));
socket.on('message',add);

function add(m){
 messages.innerHTML += `<div><b>${m.user}</b> : ${m.text}</div>`;
}
