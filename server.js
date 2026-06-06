
const express=require('express');
const http=require('http');
const {Server}=require('socket.io');
const fs=require('fs');

const app=express();
const server=http.createServer(app);
const io=new Server(server);

app.use(express.json());
app.use(express.static('public'));

const USERS='./data/users.json';
const MSGS='./data/messages.json';

function read(f){return JSON.parse(fs.readFileSync(f,'utf8'));}
function write(f,d){fs.writeFileSync(f,JSON.stringify(d,null,2));}

app.post('/register',(req,res)=>{
 const {username,password}=req.body;
 let users=read(USERS);
 if(users.find(u=>u.username===username)) return res.json({ok:false});
 users.push({username,password});
 write(USERS,users);
 res.json({ok:true});
});

app.post('/login',(req,res)=>{
 const {username,password}=req.body;
 let users=read(USERS);
 res.json({ok:!!users.find(u=>u.username===username&&u.password===password)});
});

io.on('connection',socket=>{
 socket.on('join',user=>{
  socket.user=user;
  socket.emit('history',read(MSGS));
 });

 socket.on('message',msg=>{
  let all=read(MSGS);
  const m={user:socket.user,text:msg,time:new Date().toLocaleString()};
  all.push(m);
  write(MSGS,all);
  io.emit('message',m);
 });

 socket.on('privateMessage',data=>{
  io.emit('privateMessage',data);
 });

 socket.on('groupMessage',data=>{
  io.emit('groupMessage',data);
 });
});

server.listen(3000,()=>console.log('http://localhost:3000'));
