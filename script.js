/* ====== I-EDIT DITO ====== */
var NAME = "Leigh";
var MUSIC_SRC = "happyBirthdaySong.mp3"; 
var LETTER = "Heyy Leigh,\n\nHappy 21st birthday sayo! First of all, ngayon lang ata ako nakabati sayo ng Happy birthday sa tagal nating magkakilala HAHAHA, but ayun simpleng message lang ito. \n\nEnjoy your day, and sana maging maayos ang lahat. Take care yourself always, and I hope this year brings you everything you’ve been quietly praying for. Sana din more blessings, good health, and masasayang moments ang dumating sayo. \n\nSobrang proud ako for you sa lahat nang naachieve mo at kung paano ka nag grow. And I'm happy na nameet kita ulit. You are so very special to me. \n\nStay happy, stay genuine, and keep shining—parang yung Moon and yung mga bituin dito. Happy birthday again, Leigh!, I hope next year makabati ulit ako sayo. \n\n Enjoy,\n— Q";
var PHOTOS = [   /* {src:"data:image/jpeg;base64,...", cap:"caption"} */
  {src:"L1.jpeg",cap:"1st Pic"},{src:"L2.jpeg",cap:"2nd Pic"},{src:"L3.jpeg",cap:"3rd Pic"},
  {src:"L4.jpeg",cap:"4th Pic"},{src:"L5.jpeg",cap:"5th Pic"},{src:"L6.jpeg",cap:"6th Pic"}
];
/* ========================= */
if('scrollRestoration' in history)history.scrollRestoration='manual';
scrollTo(0,0);addEventListener('pageshow',function(){scrollTo(0,0)});
var $=function(i){return document.getElementById(i)};
function lilySVG(){return '<svg class="lily" viewBox="0 0 120 260" aria-hidden="true"><path d="M60 258 C58 200 62 150 60 100" stroke="#6e9a72" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M60 200 C30 190 18 165 14 140 C40 150 56 170 60 200Z" fill="#6e9a72"/><path d="M60 225 C88 216 102 192 106 170 C82 178 64 196 60 225Z" fill="#5b8761"/><g class="petals" transform="translate(60 96)">'+
[0,60,120,180,240,300].map(function(a,i){return '<path transform="rotate('+(a+(i%2?0:30))+')" d="M0 0 C-14 -16 -12 -40 0 -62 C12 -40 14 -16 0 0Z" fill="'+(i%2?'#fff':'#fbf3e6')+'" stroke="#e8dcc4" stroke-width=".8"/>'}).join('')+
'<g stroke="#e9b95c" stroke-width="1.6" stroke-linecap="round"><path d="M0 0 L-8 -26"/><path d="M0 0 L2 -30"/><path d="M0 0 L10 -24"/></g><g fill="#d98a3c"><circle cx="-8" cy="-27" r="2.6"/><circle cx="2" cy="-31" r="2.6"/><circle cx="10" cy="-25" r="2.6"/></g></g></svg>'}
$('heroLilies').innerHTML=lilySVG().repeat(4);
$('endLilies').innerHTML=lilySVG().repeat(4);
$('rail').innerHTML=PHOTOS.map(function(p){return '<figure class="pol" style="margin:0"><div class="ph">'+(p.src?'<img alt="'+p.cap+'" src="'+p.src+'">':'📷')+'</div><figcaption>'+p.cap+'</figcaption></figure>'}).join('');

/* stars */
var cv=$('stars'),cx=cv.getContext('2d'),S=[],shoot=null;
function size(){cv.width=innerWidth;cv.height=innerHeight;S=[];for(var i=0;i<Math.round(innerWidth*innerHeight/6500);i++)S.push({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.4+.3,p:Math.random()*6,s:Math.random()*.02+.005})}
size();addEventListener('resize',size);
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function draw(){cx.clearRect(0,0,cv.width,cv.height);
 S.forEach(function(s){s.p+=s.s;cx.globalAlpha=.35+.65*Math.abs(Math.sin(s.p));cx.fillStyle='#fff8dc';cx.beginPath();cx.arc(s.x,s.y,s.r,0,6.3);cx.fill()});
 if(!still&&!shoot&&Math.random()<.004)shoot={x:Math.random()*cv.width*.8+cv.width*.2,y:Math.random()*cv.height*.3,l:0};
 if(shoot){shoot.x-=9;shoot.y+=4;shoot.l++;cx.globalAlpha=1-shoot.l/40;cx.strokeStyle='#fff8dc';cx.lineWidth=2;cx.beginPath();cx.moveTo(shoot.x,shoot.y);cx.lineTo(shoot.x+50,shoot.y-22);cx.stroke();if(shoot.l>40)shoot=null}
 if(!still)requestAnimationFrame(draw)}
draw();

/* music */
var song=$('song'),mb=$('music');
if(MUSIC_SRC)song.src=MUSIC_SRC;
mb.onclick=function(){if(!MUSIC_SRC)return;if(song.paused){song.play();mb.textContent='♪'}else{song.pause();mb.textContent='❙❙'}};

/* begin */
$('begin').onclick=function(){
 $('intro').classList.add('gone');document.body.classList.remove('locked');document.body.classList.add('started');
 $('hero').classList.add('show');
 if(MUSIC_SRC){song.play().catch(function(){})}
 setTimeout(function(){$('intro').style.display='none'},1700)};

/* letter */
var done=false;
$('env').onclick=function(){if(done)return;done=true;$('env').classList.add('opened');$('hint').style.display='none';
 setTimeout(function(){$('paper').classList.add('on');var i=0,t=$('typed');
  (function tick(){if(i<LETTER.length){t.textContent+=LETTER[i++];setTimeout(tick,still?0:42)}})()},800)};