// ---------- tree drawings for the woods ----------
// Each tree is drawn in its species' own growth habit. Ground level is y=0 and up is negative.
// w,h: trunk half width at the base and height. bark: [color, dark, texture].
// ever: keeps its leaves in winter. dots: small fruits, by color. balls: 1, or a color. stems: extra trunks from the base.
// g: summer leaf color, if not the species color. rise: how steeply limbs climb to the leaves (0 is level). c: leaf clumps [x, y, half width, half height].
const rng=s=>()=>((s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296));
const HABIT={
wo:{w:19,h:225,bark:['#aaa698','#6d695d','flake'],rise:.3,c:[[-112,-158,38,24],[112,-164,38,24],[-78,-196,46,30],[80,-202,46,30],[-104,-222,34,24],[106,-226,34,24],[-34,-222,44,32],[38,-228,44,32],[-66,-256,42,28],[68,-260,42,28],[0,-272,48,30],[-30,-296,34,20],[34,-298,34,20]]},
ro:{w:15,h:270,bark:['#7f7a6e','#46423a','ridge'],rise:.75,c:[[-72,-170,36,28],[74,-178,36,28],[-82,-218,38,32],[84,-224,38,32],[-34,-206,42,34],[36,-212,42,34],[-66,-268,40,32],[66,-272,40,32],[0,-256,46,36],[-34,-308,38,30],[34,-310,38,30],[0,-334,34,24]]},
rm:{w:12,h:255,bark:['#9b9890','#5f5b54','smooth'],rise:1.1,g:'#7a9c48',red:1,c:[[-54,-150,32,26],[56,-156,32,26],[-66,-196,34,32],[66,-202,34,32],[-22,-190,38,34],[26,-196,38,34],[-56,-248,34,32],[56,-252,34,32],[0,-244,42,36],[-30,-294,32,30],[30,-296,32,30],[0,-328,26,26]]},
sg:{w:12,h:335,bark:['#85796a','#4c443a','ridge'],rise:.35,balls:1,c:[[-68,-124,32,20],[68,-130,32,20],[-28,-142,38,24],[30,-146,38,24],[-56,-172,32,22],[56,-178,32,22],[0,-188,40,26],[-44,-218,30,22],[44,-224,30,22],[0,-238,34,26],[-30,-264,26,22],[30,-268,26,22],[0,-294,26,24],[-12,-322,18,18],[8,-346,13,20]]},
tt:{w:16,h:345,bark:['#8d8778','#57524a','ridge'],rise:.95,g:'#8fae48',tips:1,c:[[-44,-206,28,24],[46,-214,28,24],[-52,-250,30,28],[52,-256,30,28],[-10,-236,34,28],[-42,-298,30,28],[42,-302,30,28],[4,-284,36,30],[-26,-342,28,26],[26,-344,28,26],[0,-370,24,22]]},
be:{w:17,h:225,bark:['#b3b5b0','#7d807b','smooth'],rise:.6,tan:1,c:[[-92,-112,34,20],[94,-118,34,20],[-100,-154,38,28],[102,-160,38,28],[-46,-142,40,26],[50,-148,40,26],[-92,-204,40,30],[92,-208,40,30],[-34,-194,46,34],[38,-198,46,34],[-62,-252,42,30],[62,-256,42,30],[0,-246,46,34],[-28,-290,38,24],[30,-292,38,24]]},
sa:{w:9,h:205,bark:['#8a5a40','#4f3022','ridge'],rise:.12,lean:9,c:[[-52,-122,30,13],[50,-144,34,14],[-60,-172,34,15],[-6,-162,26,12],[60,-196,32,14],[-30,-212,36,15],[34,-234,32,14],[-14,-256,30,15],[14,-274,20,11]]},
wp:{w:12,h:365,bark:['#665a50','#3c342e','ridge'],pine:1,c:[[-66,-100,50,13],[58,-116,54,13],[-14,-128,36,13],[-84,-146,52,14],[78,-164,56,14],[22,-178,38,13],[-62,-190,54,14],[66,-208,46,13],[-20,-218,38,13],[-70,-236,50,14],[54,-252,46,13],[-44,-272,42,13],[12,-280,34,12],[42,-296,38,12],[-32,-308,34,11],[24,-328,30,11],[-14,-344,24,10],[4,-364,15,10]]},
sh:{w:13,h:310,bark:['#8f8a7f','#4d4841','shag'],rise:.55,g:'#8ba649',c:[[-42,-168,28,20],[46,-184,30,22],[-56,-212,30,24],[8,-206,30,22],[56,-232,30,24],[-26,-248,34,26],[-54,-272,28,22],[32,-274,34,26],[-14,-302,34,26],[34,-316,28,22],[4,-338,26,20]]},
sy:{w:22,h:265,bark:['#e4dfcd','#8a7a5c','peel'],rise:.7,balls:1,c:[[-106,-172,36,24],[104,-156,36,24],[-112,-226,36,28],[112,-218,38,28],[-54,-200,42,28],[52,-194,40,28],[-78,-240,38,26],[78,-246,38,26],[0,-226,40,28],[-66,-312,34,24],[70,-306,34,24],[4,-304,40,28],[-84,-280,40,30],[86,-272,40,30],[-24,-262,42,30],[32,-256,40,30],[-40,-326,42,28],[44,-322,42,28],[2,-354,36,22]]},
su:{w:16,h:280,bark:['#8b867b','#55503f','ridge'],rise:.95,g:'#6f9c45',c:[[-62,-132,34,26],[64,-138,34,26],[-84,-178,38,32],[86,-184,38,32],[-26,-168,44,34],[30,-174,44,34],[-84,-230,38,34],[84,-236,38,34],[0,-222,48,36],[-60,-280,38,32],[60,-284,38,32],[0,-280,44,36],[-30,-326,34,28],[32,-328,34,28],[0,-356,26,20]]},
do:{w:8,h:135,bark:['#7b6a5c','#3b3029','flake'],rise:.15,lean:6,dots:'#c8352b',c:[[-66,-92,36,12],[62,-100,38,12],[-88,-126,36,13],[84,-134,38,13],[-22,-122,38,14],[28,-130,38,14],[-62,-158,40,14],[60,-166,40,14],[0,-164,42,15],[-32,-190,38,14],[34,-194,36,13],[0,-212,30,11]]},
as:{w:14,h:320,bark:['#a19c8f','#5d584e','ridge'],rise:.8,g:'#7ea24e',c:[[-50,-170,30,24],[54,-178,30,24],[-72,-214,32,28],[74,-222,32,28],[-20,-206,34,26],[26,-216,34,26],[-66,-264,34,30],[66,-270,34,30],[0,-260,40,32],[-44,-312,32,28],[44,-316,32,28],[0,-318,36,30],[-18,-354,26,20],[20,-356,24,18]]},
bw:{w:16,h:275,bark:['#6a5d50','#332b24','ridge'],rise:.6,g:'#8fae4a',balls:'#a3b44c',c:[[-74,-150,34,18],[78,-158,34,18],[-102,-192,36,20],[104,-200,36,20],[-36,-190,36,20],[42,-198,36,20],[-88,-240,38,22],[90,-248,38,22],[-4,-236,40,24],[-50,-284,38,22],[54,-290,38,22],[2,-300,36,24],[-24,-334,30,18],[28,-336,28,16]]},
bc:{w:13,h:320,bark:['#6b5b50','#2f2620','flake'],rise:.7,g:'#557f3c',c:[[46,-176,28,20],[-50,-196,30,22],[62,-222,32,24],[-14,-216,32,24],[-62,-248,32,26],[26,-256,36,28],[66,-280,30,24],[-34,-294,36,28],[34,-318,32,26],[-10,-340,32,24],[16,-364,20,14]]},
ri:{w:10,h:285,bark:['#c79a7c','#7a5540','peel'],peel:['#f0dcc6','#8f5f45','#e2b795'],stems:1,rise:.9,g:'#86a852',c:[[-78,-150,28,24],[80,-156,28,24],[-92,-196,30,28],[92,-202,30,28],[-38,-190,32,28],[40,-196,32,28],[-80,-250,32,30],[82,-256,32,30],[0,-242,36,30],[-46,-300,32,28],[48,-304,32,28],[0,-300,34,30],[-18,-340,26,20],[24,-342,24,18]]},
ho:{w:9,h:225,bark:['#b4b3a9','#77766d','smooth'],rise:.2,g:'#3f7040',ever:1,dots:'#d0362c',c:[[-54,-62,34,20],[54,-66,34,20],[0,-78,42,24],[-58,-102,32,22],[58,-106,32,22],[0,-122,42,26],[-46,-144,32,22],[46,-148,32,22],[0,-166,38,26],[-32,-186,28,20],[32,-190,28,20],[0,-210,30,22],[0,-240,18,20]]},
pp:{w:13,h:240,bark:['#80604e','#3d2a20','flake'],rise:.2,lean:10,pine:1,c:[[-9,-74,12,9],[12,-112,12,9],[-70,-150,40,18],[78,-164,42,18],[-30,-184,34,18],[-88,-206,38,18],[56,-214,42,18],[94,-226,28,15],[-46,-246,42,18],[18,-256,42,18],[-10,-286,36,16],[52,-272,30,15]]},
he:{w:12,h:330,bark:['#75604f','#3e3027','ridge'],rise:-.12,pine:1,c:[[-78,-66,50,15],[78,-72,50,15],[0,-84,48,15],[-72,-108,48,15],[72,-114,48,15],[0,-126,46,15],[-62,-150,44,15],[62,-156,44,15],[0,-168,42,14],[-52,-192,40,14],[52,-198,40,14],[0,-210,36,14],[-40,-234,34,13],[40,-240,34,13],[0,-252,30,13],[-26,-276,28,12],[26,-282,28,12],[-6,-306,24,12],[6,-332,16,11]]},
rc:{w:9,h:235,bark:['#9a6a50','#5a3a2a','shag'],rise:.9,g:'#4d6d49',ever:1,dots:'#9db6cc',c:[[-26,-46,26,24],[28,-50,26,24],[0,-66,32,28],[-32,-90,24,28],[32,-94,24,28],[0,-114,32,30],[-26,-136,22,28],[26,-140,22,28],[0,-160,28,30],[-16,-186,18,26],[16,-190,18,26],[0,-212,18,28],[0,-246,10,24]]}};
const treeArt=(()=>{
const shade=(h,f)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.slice(i,i+2),16)*f))).toString(16).padStart(2,'0')).join('');
const n=v=>+v.toFixed(1),cache={};
function leafy(r,[x,y,a,q],col){const j=a=>(r()-.5)*2*a,p=['','','',''];let base='';
  for(let i=0;i<11;i++){const u=i/11*6.283,f=.74+r()*.2;base+=(i?'L':'M')+n(x+Math.cos(u)*a*f)+' '+n(y+Math.sin(u)*q*f)}
  for(let i=0;i<a*q/17;i++){const u=r()*6.283,d=Math.sqrt(r())*1.08,dx=Math.cos(u)*d,dy=Math.sin(u)*d,z=3.6+r()*3.2,v=r()*3.142,c=Math.cos(v)*z,s=Math.sin(v)*z,lit=-dy*.75-dx*.4+j(.45),X=x+dx*a,Y=y+dy*q;
   p[lit<-.35?0:lit<.15?1:lit<.62?2:3]+=`M${n(X-c)} ${n(Y-s)}Q${n(X-s*.75)} ${n(Y+c*.75)} ${n(X+c)} ${n(Y+s)}Q${n(X+s*.75)} ${n(Y-c*.75)} ${n(X-c)} ${n(Y-s)}`}
  return`<path d="${base}Z" fill="${shade(col,.58)}"/>`+p.map((d,i)=>`<path d="${d}" fill="${shade(col,[.6,.78,.97,1.17][i])}"/>`).join('')}
function draw(id,g,wint){const t=HABIT[id],r=rng(id.charCodeAt(0)*31+id.charCodeAt(1)*7),j=a=>(r()-.5)*2*a,{w,h}=t,[bc,bd,tex]=t.bark,lean=t.lean||0;
 const half=y=>w*(1-.8*Math.min(1,-y/h)),mid=y=>lean*Math.sin(-y/h*5);
 const line=(d,c,sw,o='')=>d?`<path d="${d}" stroke="${c}" stroke-width="${sw}" fill="none" stroke-linecap="round"${o}/>`:'';
 // trunk, with flared roots, shadow side and bark
 const ys=Array.from({length:12},(_,i)=>-h*i/11),L=ys.map(y=>`${n(mid(y)-half(y))} ${n(y)}`),R=ys.map(y=>`${n(mid(y)+half(y))} ${n(y)}`).reverse(),M=ys.map(y=>`${n(mid(y)+half(y)*.25)} ${n(y)}`);
 let b=`<ellipse cx="12" cy="3" rx="${w*5+20}" ry="11" fill="#0003"/><path d="M${n(-w*1.7)} 6Q${-w} 0 L${L.slice(1).join('L')}L${R.slice(0,-1).join('L')}Q${w} 0 ${n(w*1.7)} 6Q0 1 ${n(-w*1.7)} 6Z" fill="${bc}"/>`.replace(/Q(\S+) 0 L(\S+ \S+?)L/,'Q$1 0 $2L');
 b+=`<path d="M${M.slice(1).join('L')}L${R.slice(0,-1).join('L')}Q${w} 0 ${n(w*1.7)} 6L${n(w*.3)} 3Z" fill="${bd}" opacity=".38"/>`;
 let k='',k2='';const top=h*.72;
 if(tex=='ridge'||tex=='flake')for(let i=0;i<w*5;i++){const y=-r()*top,x=mid(y)+j(half(y)*.88),l=tex=='flake'?5+r()*7:12+r()*18;k+=`M${n(x)} ${n(y)}q${n(j(1.6))} ${n(-l/2)} ${n(j(1))} ${n(-l)}`}
 if(tex=='smooth')for(let i=0;i<9;i++){const y=-10-r()*top,q=half(y);k+=`M${n(mid(y)-q*r()*.8)} ${n(y)}q${n(q*.4)} 2 ${n(q*.8)} 0`}
 if(tex=='shag')for(let i=0;i<42;i++){const y=-8-r()*top,q=half(y),e=i%3,x=mid(y)+(e==0?-q:e==1?q:j(q*.8)),o=e==0?-5:e==1?5:j(2);k+=`M${n(x)} ${n(y-15)}q${n(o*.1)} 9 ${n(o)} 16`}
 if(tex=='peel')for(let i=0;i<30;i++){const y=-4-Math.pow(r(),1.7)*h*.75,q=half(y),z=3+r()*5,x=mid(y)+j(Math.max(0,q-z*.7));k2+=`<path d="M${n(x-z*.6)} ${n(y)}q${n(-z*.2)} ${n(-z*1.6)} ${n(z*.6)} ${n(-z*1.8)}q${n(z)} ${n(z*.5)} ${n(z*.5)} ${n(z*1.7)}q${n(-z*.5)} ${n(z*.6)} ${n(-z*1.1)} ${n(z*.1)}z" fill="${(t.peel||['#8a7a5c','#a89a78','#9aa083'])[i%3]}" opacity=".85"/>`}
 b+=line(k,bd,tex=='shag'?2.6:tex=='smooth'?.9:1.7,` opacity="${tex=='smooth'?.45:.75}"`)+k2;
 // extra trunks curve out from the base, and the outer clumps grow from them
 const sp=(q,v)=>{const m=1-v;return[q*(m*m*w*.5+2*m*v*w*1.5+v*v*78),-h*(2*m*v*.42+v*v*.84)]},sw=v=>w*.72*(1-.72*v);
 if(t.stems)b=[-1,1].map(q=>{const P=Array.from({length:13},(_,i)=>[...sp(q,i/12),sw(i/12)]),e=(k)=>P.map(([x,y,z])=>`${n(x+z*k)} ${n(y)}`);let s=`<path d="M${e(-1).join('L')}L${e(1).reverse().join('L')}Z" fill="${bc}"/><path d="M${e(.25).join('L')}L${e(1).reverse().join('L')}Z" fill="${bd}" opacity=".38"/>`;
  for(let i=0;i<13;i++){const v=.05+r()*.8,[x,y]=sp(q,v),z=sw(v)*(.5+r()*.4);s+=`<path d="M${n(x-z)} ${n(y)}q${n(z*.2)} ${n(-z*1.8)} ${n(z*1.2)} ${n(-z*1.6)}q${n(z*.7)} ${n(z)} ${n(z*.2)} ${n(z*1.8)}z" fill="${t.peel[i%3]}" opacity=".85"/>`}return s}).join('')+b;
 // limbs run from the trunk to every clump, and stay visible in winter
 const limb=t.c.map(([x,y,a,q])=>{if(t.stems&&Math.abs(x)>60){const k=Math.sign(x);let v=1;while(v>.3&&sp(k,v)[1]<y+q*.5+30)v-=.02;const[ax,ay]=sp(k,v);return{x,y:y+q*.35,ax,ay,W:Math.max(3,sw(v)*1.3)}}const ay=Math.max(-h*.97,Math.min(-h*.3,y+Math.abs(x)*(t.rise||0)+q*.5+j(9)));return{x,y:y+q*.35,ax:mid(ay),ay,W:Math.max(2,Math.min(half(ay)*1.1,2+Math.abs(x)*.055+a*.03))}});
 const lc=id=='sy'?'#d8d2bd':shade(bc,.8);
 const limbs=limb.map(l=>{const X=l.ax+(l.x-l.ax)*.5+j(5),Y=l.ay+(l.y-l.ay)*(t.pine?.1:.35)+j(7),u=Math.atan2(l.y-l.ay,l.x-l.ax),sx=-Math.sin(u)*l.W/2,sy=Math.cos(u)*l.W/2;return`<path d="M${n(l.ax+sx)} ${n(l.ay+sy)}Q${n(X+sx*.8)} ${n(Y+sy*.8)} ${n(l.x+sx*.32)} ${n(l.y+sy*.32)}L${n(l.x-sx*.32)} ${n(l.y-sy*.32)}Q${n(X-sx*.8)} ${n(Y-sy*.8)} ${n(l.ax-sx)} ${n(l.ay-sy)}Z" fill="${lc}"/>`}).join('');
 const needles=([x,y,a,q])=>{const p=['','',''];const N=a*2.3;for(let i=0;i<N;i++){const e=i*3/N|0,u=j(1),X=x+u*a,Y=y+(1-e)*q*.42-Math.sign(x)*u*4+j(q*.6)*(1-u*u*.6);for(const m of[-6,0,6])p[e]+=`M${n(X)} ${n(Y)}l${n(m+j(1))} ${n(-9+Math.abs(m)*.45-r()*3)}`}
  return p.map((d,i)=>line(d,shade(g,[.62,.88,1.14][i]),1.7)).join('')};
 const balls=()=>{let s='';t.c.forEach(([x,y,a,q],i)=>{if(i%2&&!wint)return;const X=x+j(a*.6),Y=y+q*.75;s+=`<path d="M${n(X)} ${n(Y-6)}v9" stroke="#5d4a34" stroke-width="1"/><circle cx="${n(X)}" cy="${n(Y+5)}" r="3.4" fill="${wint?'#5f4732':t.balls!=1?t.balls:id=='sg'?'#7d8a3f':'#a08a52'}"/>`});return s};
 let c='';
 if(t.pine)c=limbs+t.c.map(needles).join('');
 else if(wint&&!t.ever){const tw=['','','',''];limb.forEach((l,i)=>{const[, ,a,q]=t.c[i];const go=(x,y,u,z,d)=>{const X=x+Math.sin(u)*z,Y=y-Math.cos(u)*z;tw[d]+=`M${n(x)} ${n(y)}Q${n((x+X)/2+j(3))} ${n((y+Y)/2+j(2))} ${n(X)} ${n(Y)}`;if(d<3){go(X,Y,u-.28-r()*.4,z*.78,d+1);go(X,Y,u+.28+r()*.4,z*.78,d+1)}};
   const u=Math.max(-1.35,Math.min(1.35,Math.atan2(l.x-l.ax,(l.ay-l.y)||1)))*.8,z=(a+q)*.3;go(l.x,l.y,u,z,0);go(l.ax+(l.x-l.ax)*.55,l.ay+(l.y-l.ay)*.42,u*.3+j(.3),z*.9,1)});
  c=limbs+tw.map((d,i)=>line(d,shade(lc,[1,.95,.88,.8][i]),[2.6,1.8,1.2,.8][i])).join('');
  if(t.tan)c+=t.c.slice(0,6).map(k=>{let d='';for(let i=0;i<34;i++){const X=k[0]+j(k[2]),Y=k[1]+j(k[3]);d+=`M${n(X)} ${n(Y)}q3 2 1 8q-4 -3 -1 -8`}return`<path d="${d}" fill="#cfa671"/>`}).join('');
  if(t.tips)c+=t.c.map(([x,y,a,q])=>[-.5,0,.5].map(f=>`<path d="M${n(x+f*a)} ${n(y-q*.7)}q-3 -4 0 -9q3 5 0 9z" fill="#b08d5c"/>`).join('')).join('');
  if(t.balls)c+=balls()}
 else{c=limbs+t.c.map(k=>leafy(r,k,t.g||g)).join('');
  if(t.balls)c+=balls();
  if(t.dots){let s='';t.c.forEach(([x,y,a,q])=>{for(let i=0;i<4;i++)s+=`<circle cx="${n(x+j(a*.8))}" cy="${n(y+j(q*.8))}" r="2.6" fill="${t.dots}"/>`});c+=s}
  if(t.red){let d='';t.c.forEach(([x,y,a,q])=>{for(let i=0;i<5;i++)d+=`M${n(x+j(a*.8))} ${n(y+j(q*.8))}l${n(j(4))} 5`});c+=line(d,'#a8442f',1.2)}}
 return`<rect x="-100" y="-385" width="200" height="395" fill="transparent"/>${b}<g class="crown">${c}</g>`}
// The knowledge tree. nodes: {x,y,px,py,st} in pixels, st is own, can or no. Learned branches are in leaf, the rest are bare.
let kKey,kArt;
function know(W,H,nodes){const key=W+'|'+H+'|'+nodes.map(k=>k.st);if(key==kKey)return kArt;kKey=key;
 const u=Math.max(.62,Math.min(1,W/640)),cx=W/2,gy=H*.985,bark='#7d6650',dark='#46372a';let back='',wood='',front='';
 const limb=(r,A,B,C,D,w0,w1,on)=>{const P=[],N=16;for(let i=0;i<=N;i++){const t=i/N,m=1-t,x=m*m*m*A[0]+3*m*m*t*B[0]+3*m*t*t*C[0]+t*t*t*D[0],y=m*m*m*A[1]+3*m*m*t*B[1]+3*m*t*t*C[1]+t*t*t*D[1],dx=m*m*(B[0]-A[0])+2*m*t*(C[0]-B[0])+t*t*(D[0]-C[0]),dy=m*m*(B[1]-A[1])+2*m*t*(C[1]-B[1])+t*t*(D[1]-C[1]),l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*Math.pow(t,.7))*(1+(r()-.5)*.1);P.push([x,y,-dy/l,dx/l,w])}
  const side=(k)=>P.map(([x,y,a,b,w])=>`${n(x+a*w*k)} ${n(y+b*w*k)}`),col=on?bark:shade(bark,.92);let s=`<path d="M${side(-.5).join('L')}L${side(.5).reverse().join('L')}Z" fill="${col}"/>`;
  s+=`<path d="M${side(.12).join('L')}L${side(.5).reverse().join('L')}Z" fill="${dark}" opacity=".42"/>`;
  let d='';for(let i=0;i<w0*2.2;i++){const q=P[1+r()*(N-3)|0],q2=P[P.indexOf(q)+2],k=(r()-.5)*.8;d+=`M${n(q[0]+q[2]*q[4]*k)} ${n(q[1]+q[3]*q[4]*k)}L${n(q2[0]+q2[2]*q2[4]*k)} ${n(q2[1]+q2[3]*q2[4]*k)}`}
  return[s+`<path d="${d}" stroke="${dark}" stroke-width="${n(1.3*u)}" fill="none" stroke-linecap="round" opacity=".55"/>`,P]};
 const twigs=(r,P,sc,buds)=>{const d=['','',''],tips=[];const go=(x,y,a,l,g)=>{const X=x+Math.sin(a)*l,Y=y-Math.cos(a)*l;d[g]+=`M${n(x)} ${n(y)}Q${n((x+X)/2+(r()-.5)*6)} ${n((y+Y)/2+(r()-.5)*4)} ${n(X)} ${n(Y)}`;if(g<2){go(X,Y,a-.25-r()*.4,l*.74,g+1);go(X,Y,a+.25+r()*.4,l*.74,g+1)}else tips.push([X,Y])};
  [.55,.68,.8,.92,1].forEach((t,i)=>{const q=P[Math.round(t*(P.length-1))];go(q[0],q[1],(i%2?1:-1)*(.55+r()*.5)*(t==1?.6:1),(24+r()*12)*sc,0)});
  return d.map((e,i)=>`<path d="${e}" stroke="${shade(bark,.88)}" stroke-width="${n([3.2,2,1.2][i]*sc)}" fill="none" stroke-linecap="round"/>`).join('')+(buds?tips.map(([x,y])=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="2.6" ry="3.8" fill="#b9cf5a"/>`).join(''):'')};
 // trunk with roots, forking into the first limbs
 const r0=rng(41),fork=H*.79,tw=58*u;
 for(const[dx,w]of[[-78,20],[-44,26],[46,26],[82,18]])wood+=limb(r0,[cx+dx*.18*u,gy-H*.075],[cx+dx*.3*u,gy-H*.03],[cx+dx*.7*u,gy-H*.012],[cx+dx*1.25*u,gy+3],w*u,3,1)[0];
 const greens=['#7fa04b','#6c9443','#8aa84a','#5f8a3e'];
 nodes.forEach((k,i)=>{if(k.px==null)return;const r=rng(i*97+13),on=k.st=='own',first=k.py>H*.8,dx=k.x-cx;let A,B,C,w0,w1;
  if(first){const far=Math.abs(dx)>W*.25;A=[cx+Math.sign(dx)*tw*(far?.2:.16),fork+(far?H*.035:0)];B=[A[0]+dx*(far?.3:.12),A[1]-H*(far?.03:.07)];C=[k.x-dx*(far?.02:.0),k.y+H*(far?.15:.1)];w0=(far?25:31)*u;w1=13*u}
  else{A=[k.px,k.py];const v=(k.x-k.px)||((i%2?1:-1)*W*.03);B=[k.px+(k.x==k.px?v:0),k.py-H*.1];C=[k.x-(k.x==k.px?v:v*.1),k.y+H*.09];w0=13*u;w1=5.5*u}
  const[s,P]=limb(r,A,B,C,[k.x,k.y-6],w0,w1,on);wood+=s;back+=twigs(r,P,u,k.st=='can');
  if(on){const a=W*.072+12*u,q=27*u+4,g=greens[i%4];for(const[p,o,z]of[[-1.15,.35,.8],[1.15,.3,.8],[-.55,.95,.7],[.6,.9,.7],[-1.05,-.6,.95],[1.05,-.65,.95],[-.35,-1.25,1],[.45,-1.3,1],[0,-.2,1.1],[.05,-2,.8]])front+=leafy(r,[k.x+p*a,k.y+o*q,a*.78*z,q*z],g)}});
 wood+=limb(r0,[cx,gy],[cx-4*u,gy-H*.08],[cx+3*u,fork+H*.05],[cx,fork-H*.012],tw*1.12,tw*.86,1)[0];
 let gr='';for(let i=0;i<46;i++){const x=cx+(r0()-.5)*W*.86,y=gy+4+(r0()-.5)*8;gr+=`M${n(x)} ${n(y)}q-3 -9 -6 -11M${n(x)} ${n(y)}q0 -10 2 -14M${n(x)} ${n(y)}q4 -8 7 -9`}
 return kArt=`<ellipse cx="${cx}" cy="${n(gy+5)}" rx="${n(W*.47)}" ry="11" fill="var(--floor)"/>${back}${wood}<path d="${gr}" stroke="light-dark(#5f8a3e,#5d8a45)" stroke-width="1.8" fill="none" stroke-linecap="round"/>${front}`}
const art=(s,x,y,k,wint)=>`<g transform="translate(${x} ${y}) scale(${k})">${cache[s.id+!!wint]??=draw(s.id,s.g,wint)}</g>`;
art.know=know;return art})();
