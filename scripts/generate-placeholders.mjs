// Draws the labelled illustrative placeholders in public/images. Replace these files with real photography.
import { writeFileSync, mkdirSync } from 'node:fs';
const N='#1D2A3D', I='#E8E2D6', W='#FFFFFF', T='#B9745F';
const r=(x,y,w,h,f,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" opacity="${o}"/>`;
const c=(x,y,rad,f,o=1)=>`<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" opacity="${o}"/>`;
const p=(d,f,o=1,s='')=>`<path d="${d}" fill="${f}" opacity="${o}" ${s}/>`;
const line=(d,col,sw=3,o=1)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" opacity="${o}"/>`;
const arch=(x,y,w,h,f,o=1)=>p(`M${x} ${y+h}V${y+w/2}a${w/2} ${w/2} 0 0 1 ${w} 0V${y+h}Z`,f,o);
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const tree=(x,y,s,col)=>r(x-5*s,y,10*s,90*s,col)+c(x,y-20*s,55*s,col,.92)+c(x-40*s,y+10*s,35*s,col,.92)+c(x+40*s,y+8*s,38*s,col,.92);
const scenes={
 campus:()=>r(0,0,1600,1100,I)+c(1220,250,120,T,.85)+r(180,360,1240,520,N)+rep(8,i=>arch(240+i*145,640,95,240,I,.95))+rep(8,i=>r(250+i*145,430,75,130,T,.55))+r(150,340,1300,28,T)+r(0,880,1600,220,T,.28)+tree(120,740,1.6,N)+tree(1490,760,1.4,N),
 classroom:()=>r(0,0,1600,1100,I)+rep(3,i=>arch(130+i*500,120,340,560,W)+line(`M${300+i*500} 120V680`,N,6,.4))+r(0,680,1600,420,N)+rep(4,i=>r(120+i*380,760,260,28,T)+line(`M${145+i*380} 788v190M${355+i*380} 788v190`,I,8)+c(250+i*380,720,38,I)),
 library:()=>r(0,0,1600,1100,N)+rep(5,row=>r(0,210+row*180,1600,14,T)+rep(46,i=>{const h=90+((i*37+row*53)%70);return r(20+i*34,210+row*180-h,22+(i%3)*3,h,[I,T,W,I][(i+row)%4],.35+((i*7+row)%5)/10)}))+arch(600,230,400,870,I)+c(800,560,90,T),
 lab:()=>r(0,0,1600,1100,I)+r(0,760,1600,340,N)+[[300,T],[700,N],[1100,T]].map(([x,f])=>p(`M${x+70} 300h90v190l150 270H${x-80}l150-270Z`,W,.9)+p(`M${x+5} 620h220l85 140H${x-80}Z`,f,.85)+r(x+55,285,120,22,N)).join('')+c(380,230,24,T)+c(840,180,40,T,.5)+c(1180,240,18,N),
 computer:()=>r(0,0,1600,1100,N)+rep(3,i=>r(120+i*480,330,400,270,I)+r(140+i*480,350,360,230,T,.25)+rep(5,j=>r(170+i*480,385+j*36,120+((j*71+i*40)%180),12,N))+r(300+i*480,600,40,110,I)+r(230+i*480,710,180,20,I))+r(0,800,1600,30,T),
 music:()=>r(0,0,1600,1100,T)+r(200,560,1200,400,W)+rep(20,i=>line(`M${200+i*60} 560v400`,N,3))+rep(19,i=>[2,6,9,13,16].includes(i)?'':r(240+i*60,560,40,250,N))+rep(5,i=>line(`M0 ${140+i*55}C400 ${40+i*55} 900 ${300+i*55} 1600 ${120+i*55}`,I,3))+c(520,270,40,N)+line('M558 268V100',N,8),
 art:()=>r(0,0,1600,1100,I)+r(180,160,520,660,W)+c(440,420,170,T)+p('M180 820L430 500l270 320Z',N)+r(820,240,620,480,N)+c(1000,480,100,I)+r(1120,320,220,320,T)+line('M300 820l-90 260M580 820l90 260',N,14),
 auditorium:()=>r(0,0,1600,1100,N)+p('M430 120h740l200 560H230Z',I,.14)+r(330,520,940,190,I,.9)+rep(5,row=>rep(14,i=>arch(70+i*108+(row%2)*30,760+row*75,70,90,T,.9-row*.12)))+p('M0 0h320c-60 300-90 500-320 700ZM1600 0h-320c60 300 90 500 320 700Z',T),
 sprouts:()=>r(0,0,1600,1100,I)+arch(420,160,760,800,N)+p('M420 540c120 80 200 260 200 420H420ZM1180 540c-120 80-200 260-200 420h200Z',T)+c(800,520,95,I)+p('M660 800l140-190 140 190Z',T)+r(300,960,1000,40,N)+c(230,300,50,T)+p('M1330 230l35 70 75 10-55 52 14 76-69-36-69 36 14-76-55-52 75-10Z',T),
 sports:()=>r(0,0,1600,1100,N)+rep(6,i=>`<rect x="${110+i*55}" y="${140+i*55}" width="${1380-i*110}" height="${820-i*110}" rx="${410-i*55}" fill="none" stroke="${i?I:T}" stroke-width="${i?4:40}" opacity="${i?.6:1}"/>`)+c(800,550,110,T),
 swim:()=>r(0,0,1600,1100,I)+r(0,330,1600,770,N)+rep(12,i=>line(`M0 ${390+i*60}q100-30 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0`,i%3?I:T,5,.65))+rep(7,i=>c(200+i*200,330,22,T)),
 chess:()=>r(0,0,1600,1100,I)+rep(8,i=>rep(8,j=>(i+j)%2?p(`M${800+(i-j)*95} ${420+(i+j)*42}l95 42-95 42-95-42Z`,N):''))+c(800,250,70,T)+p('M740 560l35-240h50l35 240Z',T)+r(715,560,170,35,T),
 yoga:()=>r(0,0,1600,1100,T)+c(800,500,330,I)+c(800,500,240,W,.6)+r(0,760,1600,340,N)+c(800,520,55,N)+p('M800 580c-70 40-60 120-30 160l-190 40v35h440v-35l-190-40c30-40 40-120-30-160Z',N),
 performing:()=>r(0,0,1600,1100,N)+p('M500 0h120l280 900H320ZM980 0h120l300 900H720Z',I,.13)+r(0,900,1600,200,T)+rep(3,i=>c(480+i*320,560-(i%2)*60,55,I)+p(`M${480+i*320} ${620-(i%2)*60}l-100 280h200Z`,i%2?T:I)),
 science:()=>r(0,0,1600,1100,N)+rep(3,i=>`<ellipse cx="800" cy="550" rx="520" ry="180" transform="rotate(${i*60} 800 550)" fill="none" stroke="${I}" stroke-width="5"/>`)+c(800,550,100,T)+c(1320,550,34,I)+c(540,100,34,T)+c(540,1000,34,I),
 event:()=>r(0,0,1600,1100,I)+rep(2,k=>line(`M0 ${140+k*190}Q800 ${380+k*190} 1600 ${140+k*190}`,N,4)+rep(14,i=>{const x=60+i*112,t=x/1600,y=140+k*190+480*t*(1-t);return p(`M${x} ${y}h80l-40 100Z`,[T,N,T,N][(i+k)%4])}))+r(0,880,1600,220,N)+rep(12,i=>c(100+i*130,850+(i%3)*15,48,[N,T][i%2])),
 food:()=>r(0,0,1600,1100,I)+c(800,560,430,W)+c(800,560,330,I,.6)+c(660,470,120,W)+c(940,450,105,T)+c(930,700,125,N)+c(670,690,95,T,.6)+rep(40,i=>c(600+(i*53)%140,420+(i*31)%110,8,N,.2))+line('M250 250v620M1350 250v620',N,26),
 kitchen:()=>r(0,0,1600,1100,N)+rep(14,i=>line(`M${i*120} 0v620`,I,2,.2))+rep(6,i=>line(`M0 ${i*120}h1600`,I,2,.2))+r(0,720,1600,380,I)+[[220,300],[660,260],[1080,340]].map(([x,w],i)=>r(x,500,w,220,i%2?T:W)+r(x-20,478,w+40,26,I)+c(x+w/2,455,22,T)).join(''),
 bus:()=>r(0,0,1600,1100,I)+c(1280,220,90,T,.8)+r(220,400,1160,400,T)+r(220,400,1160,60,N)+rep(6,i=>r(280+i*175,500,135,150,W))+r(1210,500,120,300,N)+c(460,810,100,N)+c(460,810,42,I)+c(1140,810,100,N)+c(1140,810,42,I)+r(0,910,1600,190,N)+rep(8,i=>r(60+i*210,1000,110,14,I)),
};
mkdirSync('public/images',{recursive:true});
for (const [name,draw] of Object.entries(scenes)) {
  const ink = '<g><rect x="520" y="1030" width="560" height="46" fill="#1D2A3D" opacity=".85"/><text x="800" y="1060" text-anchor="middle" font-family="Arial" font-size="21" letter-spacing="3" fill="#FFFFFF">ILLUSTRATION · NOT A SCHOOL PHOTO</text></g>';
  writeFileSync(`public/images/${name}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1100" width="1600" height="1100" preserveAspectRatio="xMidYMid slice">${draw()}${ink}</svg>`);
}
console.log(Object.keys(scenes).length,'images');
