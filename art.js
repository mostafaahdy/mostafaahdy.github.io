/* Drawn covers and lab pictures. Each function returns an SVG string. */
{
const K='#080D18',N='#101B30',M='#1D3257',L='#33507F',B='#087CFF',C='#00D5FF',S='#E8EDF5';
const svg=(b,h=360)=>`<svg viewBox="0 0 640 ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b}</svg>`;
const r=(x,y,w,h,f,q=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${e}/>`;
const c=(x,y,q,f,e='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
const p=(d,s,w=2,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const t=(x,y,s,f,z=14,e='')=>`<text x="${x}" y="${y}" fill="${f}" font-size="${z}" font-family="'IBM Plex Mono',monospace" ${e}>${s}</text>`;
const n=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('');
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const led=(x,y,f,i)=>c(x,y,2.6,f,`class="led" style="animation-delay:${-(i*.37%2).toFixed(2)}s"`);
const server=(x,y,w,i)=>r(x,y,w,26,i%2?M:'#22395f',3)+n(4,j=>r(x+10+j*34,y+7,28,12,K,2)+r(x+13+j*34,y+12,14,2,L))+led(x+w-26,y+13,i%3?C:B,i)+led(x+w-15,y+13,B,i+5);
const ports=(x,y,w,k)=>r(x,y,w,26,'#CBD5E4',3)+n(k,j=>r(x+9+j*(w-14)/k,y+8,(w-14)/k-4,10,K,1.5));

window.ART={
 rack:()=>svg(r(0,0,640,360,B)+r(0,300,640,60,'#0660CC')
  +`<path d="M80 330L560 330L600 360H40z" fill="#054FA8"/>`
  +[[92,212],[336,212]].map(([x,w],a)=>r(x,18,w,316,K,8)+r(x+10,28,w-20,296,N,4)
    +ports(x+16,36,w-32,14)+n(14,j=>p(`M${x+30+j*11.9} 58V${70+(j%7)*2.4}H${a?x+w-22-(j%7)*2:x+22+(j%7)*2}V${98+(j%7)*3}`,j%3?C:S,2))
    +ports(x+16,96,w-32,14)+n(6,j=>server(x+16,130+j*31,w-32,j+a*3))).join('')
  +r(306,20,28,312,'#0B2E63',3)+n(5,j=>p(`M${311+j*4.5} 24V328`,j%2?C:S,2))),

 network:()=>{const pts=[[110,90],[110,270],[320,60],[530,90],[530,270]];
  return svg(r(0,0,640,360,'#0A1F44')+n(17,i=>p(`M0 ${i*24}H640`,'#10305F',1))+n(28,i=>p(`M${i*24} 0V360`,'#10305F',1))
  +pts.map(([x,y],i)=>p(`M320 190${i==2?`V${y}`:`H${x}V${y}`}`,i%2?B:C,5)+`<circle r="5" fill="${S}"><animateMotion dur="${2.4+i*.4}s" repeatCount="indefinite" path="M320 190${i==2?`V${y}`:`H${x}V${y}`}"/></circle>`).join('')
  +pts.map(([x,y],i)=>r(x-46,y-34,92,62,S,6)+r(x-40,y-28,80,44,i%2?B:N,3)+r(x-16,y+28,32,8,S)+n(3,j=>r(x-32,y-20+j*11,[52,38,46][j],4,i%2?S:C,2))).join('')
  +r(196,160,248,64,K,8)+r(196,160,248,8,B,4)+n(16,j=>r(208+(j%8)*26,176+(j>7?20:0),20,14,j%3?C:M,2))+led(430,184,C,1)+led(430,204,S,4))},

 firewall:()=>svg(r(0,0,640,360,K)+r(0,0,300,360,'#0C1629')+r(360,0,280,360,'#0A2C5E')
  +n(9,y=>n(4,x=>{const q=y>=4&&y<5;return q?'':r(236+x*46-(y%2?23:0),y*40+2,42,36,(x+y)%3?L:'#5C7CB0',3)}))
  +r(222,158,206,44,K)+r(222,158,206,3,C)+r(222,199,206,3,C)
  +n(5,i=>c(36+i*42,180,8,C,`class="pass" style="animation-delay:${-i*.5}s"`))
  +[[60,60],[120,110],[40,250],[150,300],[90,320]].map(([x,y],i)=>p(`M${x} ${y}h${190-x+(i%2)*10}`,L,2,'stroke-dasharray="2 9"')+r(200,y-9,18,18,S,4)+p(`M205 ${y-4}l8 8m0-8l-8 8`,K,2.5)).join('')
  +r(500,96,104,168,S,8)+n(4,j=>r(512,110+j*36,80,26,N,3)+led(582,123+j*36,C,j)+r(520,121+j*36,34,4,B,2))
  +p('M430 180H498',C,4)),

 wifi:()=>svg(r(0,0,640,360,C)
  +[[170,120,B],[430,110,B],[330,270,B]].map(([x,y,f],k)=>n(4,i=>c(x,y,150-i*34,f,`opacity=".16" class="wave" style="animation-delay:${-i*.4-k*.5}s;transform-origin:${x}px ${y}px"`))).join('')
  +p('M40 34H600V326H40zM250 34V130M250 180V326M250 210H40M400 34V170H520M560 170H600M400 326V230',K,9,'stroke-linecap="butt"')
  +n(4,i=>r(66+i*44,250,30,44,'#0A5C86',4))+r(440,250,120,40,'#0A5C86',6)+r(70,70,60,34,'#0A5C86',5)+r(500,60,60,60,'#0A5C86',30)
  +[[170,120],[430,110],[330,270]].map(([x,y])=>c(x,y,21,K)+c(x,y,17,S)+p(`M${x-8} ${y-1}q8-8 16 0M${x-4} ${y+4}q4-4 8 0`,B,2.5)+c(x,y+8,1.8,B)).join('')),

 web:()=>svg(r(0,0,640,360,S)+r(36,30,330,270,'#fff',10)+r(36,30,330,34,N,10)+r(36,50,330,14,N)+n(3,i=>c(54+i*15,47,4,[C,B,L][i]))+r(108,39,236,16,M,8)+t(118,51,'/account/login',S,11)
  +c(201,112,20,B)+c(201,107,7,'#fff')+`<path d="M188 123a13 11 0 0 1 26 0z" fill="#fff"/>`
  +r(96,150,210,32,'#fff',6,`stroke="${L}" stroke-width="2"`)+t(108,171,'mostafa',N,13)+r(96,194,210,32,'#fff',6,`stroke="${B}" stroke-width="3"`)+n(8,i=>c(114+i*13,210,3.6,N))+r(96,240,210,34,B,6)+t(178,262,'Sign in','#fff',13)
  +r(276,92,330,238,K,10,`stroke="${C}" stroke-width="2"`)+t(296,122,'POST /account/login',C,14)+t(296,146,'Host: app.example.test',S,13)+t(296,168,'Content-Type: form',S,13)+p('M296 184H586',M,2)
  +t(296,212,'user=mostafa',S,14)+r(288,222,206,28,B,4)+t(296,241,"id=1042 → 1043",'#fff',14)+t(296,274,'role=viewer',S,14)+r(288,292,9,17,C,0,'class="caret"')),

 scan:()=>{const h=[['22','ssh',1],['80','http',1],['443','https',1],['445','smb',0],['3389','rdp',0]];
  return svg(r(0,0,640,360,'#0B2350')+n(5,i=>c(176,180,150-i*30,'none',`stroke="${i%2?B:L}" stroke-width="1.500"`))+p('M26 180H326M176 30V330',L,1)
  +`<path d="M176 180L176 30A150 150 0 0 1 306 105z" fill="${C}" opacity=".32" class="sweep"/>`
  +[[230,96,7],[110,130,6],[260,220,9],[140,260,6],[190,150,5],[90,200,5]].map(([x,y,q],i)=>c(x,y,q+5,i==2?S:C,'opacity=".25"')+c(x,y,q,i==2?S:C)).join('')
  +r(356,40,256,280,K,10)+t(376,72,'host 10.0.0.12',C,14)+p('M376 86H592',M,2)+h.map(([a,b,o],i)=>t(376,116+i*34,a+'/tcp',S,14)+t(462,116+i*34,b,S,14)+r(534,102+i*34,58,20,o?B:M,10)+t(544,116+i*34,o?'open':'shut','#fff',12)).join('')+t(376,300,'3 services to review',C,13))},

 cables:messy=>{const g=rnd(messy?9241:7),k=20,X=i=>66+i*26.700;let o=Array.from({length:k},(_,i)=>i);
  if(messy)o=o.map(v=>[g(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);
  const cols=messy?[C,B,S,'#6E8FC4','#0A5FC4',L]:[C,B];
  return svg(r(0,0,640,430,messy?'#0C1629':'#0A2C5E')+r(26,16,588,398,K,8)+r(40,26,560,378,N,4)
  +r(48,36,544,46,'#CBD5E4',4)+n(k,i=>r(X(i)-9,50,18,16,K,2))+r(48,262,544,46,'#22395f',4)+n(k,i=>r(X(i)-9,276,18,16,K,2)+led(X(i),269,C,i))
  +n(2,j=>r(48,320+j*40,544,34,M,4)+n(9,i=>r(60+i*52,330+j*40,42,14,K,2))+led(562,337+j*40,C,j)+led(576,337+j*40,B,j+3))
  +(messy?'':r(48,150,544,30,M,4)+n(10,i=>r(76+i*52,146,8,38,L,2)))
  +o.map((q,i)=>{const a=X(i),b=X(q),f=messy?cols[i%6]:cols[i<10?0:1];
    return p(messy?`M${a} 60C${a+(g()-.5)*260} ${150+g()*190},${b+(g()-.5)*300} ${120+g()*210},${b} 284`:`M${a} 60V${150}Q${a} 165 ${a} 180V284`,f,messy?6:7)+r(a-6,54,12,14,f,2)+r(b-6,276,12,14,f,2)}).join('')
  +(messy?'':n(10,i=>r(76+i*52,146,8,38,L,2))),430)}
};
}
