const express=require('express');
const cors=require('cors');
const fs=require('fs'); const path=require('path');
const app=express(); const PORT=process.env.PORT||3000;
const DB=path.join(__dirname,'data','db.json');
app.use(cors()); app.use(express.json({limit:'1mb'})); app.use(express.static(path.join(__dirname,'public')));
const seed={
 users:[
  {id:1,name:'Alex Nova',handle:'alexnova',country:'UK',games:['Fortnite','FC 26','Valorant'],skill:'Advanced',style:'Competitive',platform:'PC',availability:'Evenings',rep:92,badges:['Early Adopter','Team Player'],bio:'Competitive player looking for reliable squads.'},
  {id:2,name:'Maya Rift',handle:'mayarift',country:'Kenya',games:['Fortnite','Apex Legends','Valorant'],skill:'Intermediate',style:'Competitive',platform:'PS5',availability:'Evenings',rep:86,badges:['Helpful'],bio:'Chill but competitive. Love team play.'},
  {id:3,name:'Jay Pixel',handle:'jaypixel',country:'UK',games:['Minecraft','Rocket League','FC 26'],skill:'Intermediate',style:'Casual',platform:'Xbox',availability:'Weekends',rep:78,badges:['Community Builder'],bio:'Here for fun, friends and tournaments.'},
  {id:4,name:'Lina Storm',handle:'linastorm',country:'USA',games:['Valorant','Apex Legends'],skill:'Advanced',style:'Competitive',platform:'PC',availability:'Late Nights',rep:95,badges:['Tournament Winner'],bio:'Ranked grinder and tournament player.'}
 ],
 communities:[
  {id:1,name:'Fortnite UK',game:'Fortnite',members:1248,desc:'UK squads, events and friendly competition.'},
  {id:2,name:'Valorant Global',game:'Valorant',members:3890,desc:'Find teammates, discuss tactics and join events.'},
  {id:3,name:'FC 26 Community',game:'FC 26',members:2140,desc:'Clubs, tournaments and football gaming.'}
 ],
 tournaments:[
  {id:1,name:'GameLink Winter Cup',game:'Fortnite',date:'2027-01-09',prize:'£250 GameLink credits',players:64,max:64,status:'Open'},
  {id:2,name:'Valorant New Year Clash',game:'Valorant',date:'2027-01-16',prize:'£500 prize pool',players:28,max:40,status:'Open'},
  {id:3,name:'FC 26 Weekend League',game:'FC 26',date:'2027-01-03',prize:'Exclusive badge',players:48,max:48,status:'Full'}
 ],
 challenges:[
  {id:1,title:'Complete your Gamer Passport',points:100,done:false},
  {id:2,title:'Join a community',points:50,done:false},
  {id:3,title:'Play fair: earn 3 positive teammate ratings',points:150,done:false},
  {id:4,title:'Enter your first tournament',points:200,done:false}
 ],
 messages:[{id:1,from:'Maya Rift',text:'Want to squad up for the Winter Cup?',time:'Today'}]
};
function read(){try{return JSON.parse(fs.readFileSync(DB,'utf8'))}catch(e){fs.writeFileSync(DB,JSON.stringify(seed,null,2));return seed}}
function write(db){fs.writeFileSync(DB,JSON.stringify(db,null,2))}
read();
app.get('/api/health',(req,res)=>res.json({ok:true,service:'GameLink API',version:'1.0.0'}));
app.get('/api/bootstrap',(req,res)=>res.json(read()));
app.post('/api/register',(req,res)=>{const db=read(); const {name,handle,country='UK',games=[],skill='Beginner',style='Casual',platform='PC',availability='Evenings',bio=''}=req.body;if(!name||!handle)return res.status(400).json({error:'Name and handle are required'});if(db.users.some(u=>u.handle.toLowerCase()===handle.toLowerCase()))return res.status(409).json({error:'Handle already exists'});const id=Math.max(...db.users.map(u=>u.id),0)+1;const u={id,name,handle,country,games,skill,style,platform,availability,rep:50,badges:['New Member'],bio};db.users.push(u);write(db);res.status(201).json(u)});
app.post('/api/profile/:id',(req,res)=>{const db=read();const u=db.users.find(x=>x.id==req.params.id);if(!u)return res.status(404).json({error:'User not found'});Object.assign(u,req.body);write(db);res.json(u)});
app.get('/api/match',(req,res)=>{const db=read();const {game,skill,style,platform}=req.query;let users=db.users.filter(u=>u.id!==1);users=users.map(u=>{let score=0;if(game&&u.games.includes(game))score+=45;if(skill&&u.skill===skill)score+=20;if(style&&u.style===style)score+=15;if(platform&&u.platform===platform)score+=10;score+=Math.round(u.rep/20);return {...u,matchScore:Math.min(score,99)}}).sort((a,b)=>b.matchScore-a.matchScore);res.json(users)});
app.post('/api/community/:id/join',(req,res)=>{const db=read();const c=db.communities.find(x=>x.id==req.params.id);if(!c)return res.status(404).json({error:'Community not found'});c.members++;write(db);res.json(c)});
app.post('/api/tournament/:id/join',(req,res)=>{const db=read();const t=db.tournaments.find(x=>x.id==req.params.id);if(!t)return res.status(404).json({error:'Tournament not found'});if(t.players>=t.max)return res.status(409).json({error:'Tournament is full'});t.players++;write(db);res.json(t)});
app.post('/api/challenge/:id/complete',(req,res)=>{const db=read();const c=db.challenges.find(x=>x.id==req.params.id);if(!c)return res.status(404).json({error:'Challenge not found'});if(!c.done){c.done=true;const u=db.users.find(x=>x.id===1);u.rep=Math.min(100,u.rep+2)}write(db);res.json(c)});
app.post('/api/messages',(req,res)=>{const db=read();const {text}=req.body;if(!text)return res.status(400).json({error:'Message required'});const m={id:Date.now(),from:'You',text,time:'Just now'};db.messages.push(m);write(db);res.status(201).json(m)});
app.post('/api/reset',(req,res)=>{write(JSON.parse(JSON.stringify(seed)));res.json({ok:true})});
app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'public','index.html')));
app.listen(PORT,()=>console.log(`GameLink running at http://localhost:${PORT}`));
