(()=>{var Sp=Object.defineProperty;var Tp=(i,t)=>{for(var e in t)Sp(i,e,{get:t[e],enumerable:!0})};var _n=["QB","RB","FB","WR","TE","OT","OG","C","EDGE","DT","LB","CB","S","K","P"],ha={QB:"Quarterback",RB:"Running back",FB:"Fullback",WR:"Wide receiver",TE:"Tight end",OT:"Tackle",OG:"Guard",C:"Center",EDGE:"Edge rusher",DT:"Defensive tackle",LB:"Linebacker",CB:"Cornerback",S:"Safety",K:"Kicker",P:"Punter"},at=(i,t,e)=>i<t?t:i>e?e:i,Xs=class{constructor(t){this.s=t>>>0}r(){let t=this.s=this.s+1831565813>>>0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}n(){return Math.sqrt(Math.max(0,-2*Math.log(this.r()+1e-9)))*Math.cos(6.28318*this.r())}i(t,e){return t+Math.floor(this.r()*(e-t+1))}pick(t){return t[Math.floor(this.r()*t.length)]}w(t,e){let n=0;for(let r of t)n+=e(r);let s=this.r()*n;for(let r of t)if(s-=e(r),s<=0)return r;return t[t.length-1]}},hn=(i,t)=>{let e=Math.imul(i^2654435769,2654435761)^Math.imul(t+77,1597334677);return e^=e>>>15,e=Math.imul(e,2246822519),e^=e>>>13,(e>>>0)/4294967296},xo={spd:"Pace",acc:"Acceleration",str:"Strength",agi:"Agility",awr:"Awareness",sta:"Stamina",thp:"Throw power",tas:"Short accuracy",tad:"Deep accuracy",dec:"Decisions",poi:"Pocket poise",cth:"Hands",rte:"Route running",rel:"Release",btk:"Break tackle",elu:"Elusiveness",vis:"Vision",pbk:"Pass block",rbk:"Run block",psr:"Pass rush",rst:"Run stopping",tak:"Tackling",man:"Man coverage",zon:"Zone coverage",bsk:"Ball skills",kpw:"Kick power",kac:"Kick accuracy"},ns={QB:["thp","tas","tad","dec","poi","awr"],RB:["vis","btk","elu","cth","pbk","awr"],FB:["rbk","pbk","btk","cth","vis","awr"],WR:["rte","cth","rel","elu","bsk","awr"],TE:["cth","rte","rbk","pbk","btk","awr"],OT:["pbk","rbk","awr"],OG:["pbk","rbk","awr"],C:["pbk","rbk","awr"],EDGE:["psr","rst","tak","awr"],DT:["psr","rst","tak","awr"],LB:["tak","rst","zon","man","psr","awr"],CB:["man","zon","bsk","tak","awr"],S:["zon","man","tak","bsk","awr"],K:["kpw","kac"],P:["kpw","kac"]},Ap={QB:[66,60,70],RB:[86,64,86],FB:[70,76,66],WR:[89,52,86],TE:[73,72,70],OT:[45,86,50],OG:[45,88,50],C:[47,85,52],EDGE:[75,79,72],DT:[54,89,55],LB:[78,72,74],CB:[90,50,88],S:[86,59,82],K:[55,45,50],P:[56,46,50]},qd={thp:30,tas:30,tad:28,dec:35,poi:35,cth:38,rte:25,rel:25,btk:35,elu:35,vis:35,pbk:28,rbk:32,psr:25,rst:30,tak:30,man:22,zon:25,bsk:28,kpw:20,kac:18,awr:50},Wn={QB:[["Pocket",{thp:4,tas:4,dec:3,poi:4,spd:-12}],["Dual threat",{spd:14,elu:22,btk:14,tas:-4,poi:-2}],["Gunslinger",{thp:9,tad:7,dec:-7}]],RB:[["Power",{btk:9,str:10,spd:-4,elu:-6,cth:-6}],["Elusive",{elu:8,spd:4,acc:4,btk:-6}],["Receiving",{cth:14,rte:20,pbk:6,btk:-5}]],WR:[["Deep threat",{spd:5,rel:3,rte:-4,cth:-3}],["Possession",{cth:6,rte:4,str:6,spd:-5}],["Slot",{rte:5,elu:6,agi:5,str:-8}],["After catch",{elu:10,btk:12,rte:-4}]],TE:[["Receiving",{cth:7,rte:9,spd:5,rbk:-12,pbk:-10}],["Blocking",{rbk:12,pbk:10,cth:-9,rte:-11,spd:-6}],["Complete",{}]],OT:[["Pass protector",{pbk:5,rbk:-5,agi:4}],["Road grader",{rbk:6,pbk:-5,str:4}],["Balanced",{}]],EDGE:[["Speed rusher",{psr:5,spd:5,acc:4,str:-6,rst:-8}],["Power rusher",{psr:2,str:6,rst:3,spd:-4}],["Run defender",{rst:8,tak:4,psr:-8}]],DT:[["Nose",{rst:7,str:5,psr:-10,spd:-5}],["Penetrator",{psr:7,acc:6,rst:-5}],["Balanced",{}]],LB:[["Thumper",{tak:5,rst:7,str:6,man:-10,zon:-6}],["Coverage",{zon:7,man:7,spd:4,rst:-6}],["Blitzer",{psr:16,rst:2,zon:-5,man:-5}]],CB:[["Man cover",{man:5,rel:0,zon:-5,spd:2}],["Zone cover",{zon:6,man:-5,awr:3}],["Ball hawk",{bsk:8,tak:-6}]],S:[["Box",{tak:8,rst:16,str:6,man:-4,zon:-5}],["Free",{zon:6,spd:3,tak:-5}],["Ball hawk",{bsk:9,tak:-5}]]};Wn.OG=Wn.C=Wn.OT;Wn.FB=[["Lead blocker",{}]];Wn.K=Wn.P=[["Specialist",{}]];function dn(i){if(i._a&&i._o===i.o&&i._g===i.ag)return i._a;let t=i.pos,e={},n=Ap[t],s=Wn[t][i.ar%Wn[t].length][1],r=i.o-70,a=0,o=()=>hn(i.id,++a)-.5,c=i.f40?at(99-(i.f40-428)*.55,30,99):n[0]+o()*14+r*.12,l=Math.max(0,i.ag-(t==="QB"?33:29));e.spd=(i.f40?c*.7+n[0]*.3:c)-l*1.3,e.str=n[1]+o()*14+r*.15,e.agi=n[2]+o()*12+r*.15-l,e.acc=e.spd+o()*10,e.sta=78+o()*24-l;for(let h in qd)e[h]=qd[h]+o()*14;for(let h of ns[t])e[h]=i.o+o()*13;if(e.awr=i.o*.8+12+Math.min(10,(i.ag-22)*1.2)+o()*8,i.sty&&i.sty.length)(t==="QB"?[...ns.QB,"spd"]:ns[t]).forEach((d,u)=>{i.sty[u]!=null&&(i.sty[u]||u<4)&&(e[d]=i.o+i.sty[u]+o()*3)}),t==="QB"&&i.sty.length>6&&(e.acc=e.spd,e.elu=e.spd-8,e.btk=e.spd-14);else for(let h in s)e[h]=(e[h]||40)+s[h];if(i.gr)for(let h in i.gr)e[h]+=i.gr[h];for(let h in e)e[h]=at(Math.round(e[h]),10,108);return Object.defineProperty(i,"_a",{value:e,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(i,"_o",{value:i.o,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(i,"_g",{value:i.ag,writable:!0,enumerable:!1,configurable:!0}),e}function tn(i){if(i.tn&&i.tn.length)return i.tn;let t=hn(i.id,61),e=i.o-70;if(i.pos==="QB"){let n=dn(i).spd;return[Math.max(5,(n-52)*3),Math.max(0,(n-64)*1.2),i.ar===2?8:(t-.5)*10]}return i.pos==="RB"?[at(28+e*1.6,3,75),at(8+e*.2+(i.ar===2?6:0),2,18),0]:i.pos==="FB"?[3,3,0]:i.pos==="WR"?[0,at(13+e*.42,4,30),[9,-6,-9,-2][i.ar%4]]:i.pos==="TE"?[0,at(10+e*.35+[4,-5,0][i.ar%3],2,26),0]:[0,0,0]}var Li={QB:[["Pocket passer",{},["tas","poi","dec"]],["Game manager",{risk:-.5},["dec","awr","tas"]],["Gunslinger",{risk:.6,deep:.5},["thp","tad","poi"]],["Dual threat",{scr:1},["spd","elu","tas"]]],RB:[["Workhorse",{load:.25},["vis","btk","sta"]],["Slasher",{bounce:.5},["spd","elu","vis"]],["Bruiser",{bounce:-.5,pow:4},["btk","str","vis"]],["Receiving back",{tgt:.35},["cth","rte","elu"]]],FB:[["Lead blocker",{},["rbk","str","awr"]]],WR:[["Balanced",{},["rte","cth","spd"]],["Deep threat",{deep:1},["spd","rel","bsk"]],["Possession",{deep:-1,hands:3},["cth","rte","str"]],["Number one",{tgt:.4},["rte","cth","rel"]]],TE:[["Balanced",{},["cth","rbk","rte"]],["Receiving end",{tgt:.3},["cth","rte","spd"]],["Inline blocker",{tgt:-.5,blk:4},["rbk","pbk","str"]]],OT:[["Balanced",{},["pbk","rbk","awr"]],["Pass set first",{pb:3,rb:-4},["pbk","agi","awr"]],["Fire off the ball",{pb:-4,rb:4},["rbk","str","acc"]]],EDGE:[["Balanced",{},["psr","rst","awr"]],["Speed rush",{pr:4,rs:-6,wide:1},["psr","spd","acc"]],["Set the edge",{pr:-4,rs:5,contain:1},["rst","str","tak"]]],DT:[["Balanced",{},["psr","rst","str"]],["Two-gap nose",{pr:-6,rs:6},["rst","str","awr"]],["Penetrate",{pr:5,rs:-4},["psr","acc","agi"]]],LB:[["Balanced",{},["tak","awr","zon"]],["Downhill",{run:.35},["rst","tak","acc"]],["Coverage first",{run:-.35},["zon","man","spd"]]],CB:[["Balanced",{},["man","zon","awr"]],["Press",{press:1},["man","str","acc"]],["Off and read",{press:-1,read:1},["zon","bsk","awr"]],["Gamble",{gam:1},["bsk","spd","acc"]]],S:[["Balanced",{},["zon","tak","awr"]],["Play the box",{box:1},["tak","rst","str"]],["Center field",{box:-1},["zon","spd","bsk"]],["Robber",{gam:1},["bsk","awr","acc"]]],K:[["Kicker",{},["kac","kpw","kac"]]],P:[["Punter",{},["kpw","kac","kpw"]]]};Li.OG=Li.C=Li.OT;var Xd=(i,t)=>{let e=dn(i),n=Li[i.pos][t]?.[2]||[];return n.length?e[n[0]]*.5+e[n[1]]*.3+e[n[2]]*.2:50};var vr=(i,t,e,n,s,r)=>({p:[i,t,e,n,s],gun:r}),un={Spread:{per:"11",...vr([-.3,-19],[-1.2,20],[-1.2,-11],[-.8,5.2],[-5.2,2.4],1)},Trips:{per:"11",...vr([-.3,-20],[-1.2,20],[-1.2,13],[-.8,5.4],[-5.2,-2.2],1)},Empty:{per:"11",...vr([-.3,-21],[-1,21],[-1.2,-12],[-1.2,8],[-1.2,14],1)},Singleback:{per:"12",...vr([-.3,-17],[-1.2,17],[-.8,-5.2],[-.8,5.2],[-6.8,0],0)},"I-Form":{per:"21",...vr([-.3,-17],[-1.2,17],[-4.2,0],[-.8,5.2],[-7,0],0)},"Goal line":{per:"22",...vr([-.8,-5.2],[-1.2,14],[-3.8,1],[-.8,5.2],[-6.5,0],0)}},Cn=(...i)=>({w:i}),ws=(...i)=>({w:i,stop:1}),is={go:Cn([45,0]),seam:Cn([8,.5],[45,1.5]),slant:Cn([3.5,0],[14,9]),out:Cn([10,0],[10.5,-14]),quickout:Cn([5,0],[5.5,-12]),in:Cn([13,0],[13.5,24]),dig:Cn([16,0],[16.5,24]),curl:ws([12.5,0],[10.5,1.5]),hitch:ws([6.5,0],[5.5,.5]),post:Cn([13,0],[40,11]),corner:Cn([12,0],[25,-13]),cross:Cn([5,2],[11,34]),drag:Cn([2.5,2],[4,32]),flat:Cn([1,-3],[3,-14]),comeback:ws([16,0],[13.5,-3]),wheel:Cn([2,-7],[8,-9],[40,-9]),stick:ws([6,0],[6,-2.5]),over:Cn([9,2],[18,32]),check:ws([3.5,1],[4.5,3]),sit:ws([4.5,1],[4.5,3]),fade:Cn([5,-1.5],[45,-3]),screen:ws([-2.5,-7],[-2,-10]),bubble:ws([-1.5,-3.5],[-1,-5]),block:null},Me=(i,t,e,n,s,r={})=>({n:i,f:t,k:"pass",r:e,drop:n,t:s,...r}),oi=(i,t,e,n,s,r={})=>({n:i,f:t,k:"run",gap:e,style:n,t:s,...r}),qn=[oi("Inside zone","Spread",1.2,"zone","in"),oi("Outside zone","Singleback",5.5,"wide","out"),oi("Power","I-Form",3,"gap","in"),oi("Counter","Singleback",-3.2,"gap","in"),oi("Draw","Trips",.3,"draw","in"),oi("Toss","I-Form",8,"wide","out"),oi("Dive","Goal line",1,"gap","short"),oi("QB sneak","Goal line",.4,"sneak","short"),oi("Read option","Spread",1.5,"read","in"),oi("Trap","Singleback",-1,"zone","in"),Me("Slants","Spread",["slant","slant","flat","flat","check"],1.1,"quick"),Me("Stick","Trips",["hitch","fade","flat","stick","check"],1.2,"quick"),Me("Quick outs","Empty",["quickout","quickout","seam","stick","flat"],1.2,"quick"),Me("Hitches","Spread",["hitch","hitch","seam","sit","flat"],1.2,"quick"),Me("Mesh","Trips",["drag","corner","drag","curl","wheel"],1.7,"short"),Me("Curl flat","Spread",["curl","curl","flat","sit","flat"],1.8,"short"),Me("Shallow cross","Spread",["dig","go","drag","curl","flat"],2,"short"),Me("Spacing","Empty",["hitch","hitch","sit","sit","flat"],1.4,"short"),Me("Smash","Spread",["hitch","hitch","corner","corner","check"],2,"medium"),Me("Levels","Trips",["in","drag","sit","flat","check"],2.1,"medium"),Me("Flood","Trips",["post","go","out","flat","check"],2.2,"medium"),Me("Dagger","Spread",["dig","go","seam","drag","flat"],2.4,"medium"),Me("Drive","Singleback",["go","in","drag","corner","check"],2,"medium"),Me("Four verticals","Spread",["fade","fade","seam","seam","check"],2.5,"deep"),Me("Mills","Singleback",["post","dig","block","over","check"],2.6,"deep"),Me("Post wheel","Trips",["go","post","cross","wheel","check"],2.6,"deep"),Me("PA boot","Singleback",["go","comeback","cross","flat","block"],2.4,"medium",{pa:1,boot:1}),Me("PA deep shot","I-Form",["post","go","block","over","block"],2.8,"deep",{pa:1}),Me("PA crossers","I-Form",["over","post","flat","cross","block"],2.3,"medium",{pa:1}),Me("PA goal line","Goal line",["corner","fade","flat","drag","block"],1.7,"short",{pa:1}),Me("RB screen","Trips",["go","go","block","block","screen"],1.5,"screen",{scr:1}),Me("Bubble screen","Spread",["slant","block","bubble","block","check"],.6,"screen",{scr:1}),Me("Hail Mary","Trips",["go","go","go","go","check"],3.4,"hail"),oi("QB power","Spread",2.4,"qb","in"),oi("QB draw","Empty",.4,"qbdraw","in"),Me("TE seam","Singleback",["hitch","dig","flat","seam","check"],2,"medium"),Me("Y cross","Trips",["go","hitch","flat","cross","check"],2,"short"),Me("TE out","I-Form",["curl","go","flat","out","flat"],1.8,"short"),Me("Slant flat","Singleback",["slant","slant","sit","flat","flat"],1.1,"quick"),Me("Quick hitch","Singleback",["hitch","hitch","sit","stick","flat"],1.2,"quick"),Me("Double slants","I-Form",["slant","hitch","flat","stick","check"],1.1,"quick"),Me("Curls","I-Form",["curl","curl","flat","sit","flat"],1.6,"short"),Me("Bench","Singleback",["quickout","curl","sit","flat","check"],1.5,"short"),Me("Fullback flat","I-Form",["hitch","comeback","flat","cross","check"],1.6,"short"),Me("HB screen","I-Form",["go","go","block","block","screen"],1.5,"screen",{scr:1})],Ss=Object.fromEntries(qn.map((i,t)=>[i.n,t])),Ys={"4-3":["EDGE","DT","DT","EDGE","LB","LB","LB","CB","CB","S","S"],"3-4":["EDGE","DT","DT","DT","EDGE","LB","LB","CB","CB","S","S"],Nickel:["EDGE","DT","DT","EDGE","LB","LB","CB","CB","CB","S","S"],Dime:["EDGE","DT","DT","EDGE","LB","CB","CB","CB","CB","S","S"],"Goal line":["EDGE","DT","DT","DT","EDGE","LB","LB","LB","CB","CB","S"]},Yd=["Cover 1","Cover 2","Cover 3","Cover 4","2-Man","Tampa 2","Cover 0"],jd=["None","Linebacker","Nickel","Safety","All out"];var Ve=.1,de=53.33,Ep={11:["WR","WR","WR","TE","RB"],12:["WR","WR","TE","TE","RB"],21:["WR","WR","FB","TE","RB"],22:["TE","WR","FB","TE","RB"]},Rp=i=>6.5+i*.03,Cp=i=>5+i*.045,Gl=i=>Ep[un[i].per],qt={stance:0,run:1,block:2,throw:3,catch:4,tackle:5,down:6,cele:7,idle:8,drop:9,kick:10};function da(i){let t=i.rng,e=i.play,n=un[e.f],s=i.x0,r=i.by??de/2,a=e.flip?-1:1,o=22,c=[],l=new Float32Array(o),h=new Float32Array(o),d=new Float32Array(o),u=new Float32Array(o),f=new Uint8Array(o),m=new Int8Array(o).fill(-1),b=new Float32Array(o),g=new Float32Array(o),p=[...i.off,...i.def],x=p.map(dn),_=p.map(E=>i.eff(E)),T=p.map(E=>.86+.14*at((E.e??100)/85,0,1)),A=x.map((E,F)=>Rp(E.spd)*T[F]*(i.wet?.97:1)),w=x.map((E,F)=>Cp((E.acc+E.agi)/2)*T[F]*(i.wet?.93:1)),y=i.fw?p.map(E=>i.fw.get(E.id)):[],v=s>72?(tn(p[0])[3]||0)*.3+(y[0]?y[0].t*.3:0):0,I=E=>(E<11?i.om+(i.play.k==="pass"?v:0):i.dm)||0,S=(E,F)=>(70+(x[E][F]-70)*.8)*T[E]+I(E)+(y[E]?y[E].a:0),P={acc:1,yac:1,int:1,rush:1,run:0,scr:1,cov:1,tg:3,...i.env},O=p.slice(0,11).map((E,F)=>{let G=tn(E),M=y[F];return M&&F>5?[G[0]||0,(G[1]||0)*(E.pos==="RB"?Math.sqrt(M.u):M.u),G[2]||0,(G[3]||0)+M.t,G[4]]:G}),N=p.map((E,F)=>F>10&&(E.tn&&E.tn[3]||y[F])?Math.exp(((E.tn&&E.tn[3]||0)+(y[F]?y[F].t:0))/20):1),D=i.opp||{},X=6;for(let E=6;E<11;E++)(O[E][4]??O[E][1]??0)>(O[X][4]??O[X][1]??0)&&(X=E);let $=(E,F,G)=>{l[E]=F,h[E]=at(G,1.2,de-1.2)},K=!n.gun;$(0,s-(K?1.4:5.2),r),[-3.3,-1.65,0,1.65,3.3].forEach((E,F)=>$(1+F,s-(F===2?.6:1),r+E*a*a)),(e.al||n.p).forEach((E,F)=>$(6+F,s+E[0],r+E[1]*a));let H=e.k==="pass"?e.r:null,B=E=>h[E]<r?1:-1,tt=Ys[i.dc.front],pt=[],wt=new Set,Ot=11,V=0,ot=[],xt=[],Tt=[],bt=[];tt.forEach((E,F)=>{let G=Ot+F;E==="EDGE"||E==="DT"?bt.push(G):E==="LB"?ot.push(G):E==="CB"?xt.push(G):Tt.push(G)});let Vt=bt.length;bt.forEach((E,F)=>{let G=_[E].wide?1.2:0,M=(Vt===4?[-5,-1.4,1.7,5]:[-6,-3,0,3,6])[F];$(E,s+1,r+M+Math.sign(M)*(Math.abs(M)>4?G:0))});let Xe=i.dc.front==="3-4"?1:0;ot.forEach((E,F)=>$(E,s+4.3,r+(ot.length===3?[-5.5,0,5.5]:ot.length===2?[-3.2,3.2]:[0])[F]));let Xt=[6,7,8,9,10].slice().sort((E,F)=>Math.abs(h[F]-r)-Math.abs(h[E]-r)),ge=E=>i.dc.press+(_[E].press||0)*.4>.5,Le=D.shadow&&X===7?[7,6]:D.shadow&&X>7?[X,6]:[6,7];xt.forEach((E,F)=>{let G=F<2?Le[F]:F===2?Le[0]>7?7:8:9,M=ge(E);$(E,s+(M?1.6:6),h[G]+B(G)*.5)});let fe=i.dc.cov==="Cover 1"||i.dc.cov==="Cover 3"||i.dc.cov==="Cover 0";Tt.forEach((E,F)=>{let G=_[E].box||0;F===0&&(fe||G>0)||i.dc.front==="Goal line"?$(E,s+(6.5-G),r+(fe?6:9)):$(E,s+13-G*1.5,fe?r:r+(F?-10:10))});let Je=i.dc.blitz,ke=[];Je==="Linebacker"&&ot.length&&ke.push(ot[t.i(0,ot.length-1)]),Je==="Nickel"&&ke.push(xt[2]??ot[ot.length-1]),Je==="Safety"&&ke.push(Tt[0]),Je==="All out"&&ke.push(...ot.slice(0,2),Tt[0]),ke.forEach(E=>wt.add(E));let wn=[...bt],Se=-1;Xe&&Vt===5&&(Se=bt[x[bt[0]].psr<=x[bt[4]].psr?t.r()<.8?0:4:t.r()<.8?4:0],wn.splice(wn.indexOf(Se),1));let He={},cn={},Sn=[...xt,...Tt,...ot,...Se>=0?[Se]:[]].filter(E=>!wt.has(E)),Ye=i.dc.cov,Bn=["Cover 1","2-Man","Cover 0"].includes(Ye),j=(E,F,G,M)=>{He[E]={z:1,x:s+F,y:G,deep:M}};if(Bn){let E=Ye==="Cover 1"?1:Ye==="2-Man"?2:0,F=Tt.filter(Q=>!wt.has(Q)).slice(-E||99).slice(0,E);F.forEach((Q,W)=>j(Q,Ye==="Cover 1"?21:16,Ye==="Cover 1"?de/2:W?14:39,1));let G=Sn.filter(Q=>!F.includes(Q)),M=[...Xt],q=[...xt.filter(Q=>G.includes(Q)),...Tt.filter(Q=>G.includes(Q)),...ot.filter(Q=>G.includes(Q)),Se].filter(Q=>G.includes(Q));[6,7,8,9,10].forEach(Q=>{let W=-1,et=1e9;for(let it of q)if(!He[it]){let ft=Math.abs(h[it]-h[Q])+(ot.includes(it)&&Q<9?9:0)+(xt.includes(it)&&Q>8?5:0);ft<et&&(et=ft,W=it)}W>=0&&(He[W]={m:Q},cn[Q]=W)}),q.forEach(Q=>{He[Q]||j(Q,6,r+(h[Q]<r?-4:4))})}else{let E,F;Ye==="Cover 3"?(E=[[17,8.5],[17,de-8.5],[18,de/2]],F=[[7,20],[7,33],[6,8],[6,45],[8,26.6]]):Ye==="Cover 4"?(E=[[14,7],[14,de-7],[13,19.5],[13,33.8]],F=[[7,26.6],[6,12],[6,41],[8,20]]):(E=[[16,39],[16,14]],F=[[5,5.5],[5,de-5.5],[9,18],[9,35],Ye==="Tampa 2"?[15,26.6]:[9,26.6],[6,12]]);let G=[...Sn],M=(q,Q,W,et)=>{let it=-1,ft=1e9;for(let Ft of G){let lt=Math.abs(h[Ft]-Q)+Math.abs(l[Ft]-s-q)*.6+(W.includes(Ft)?0:14);lt<ft&&(ft=lt,it=Ft)}it>=0&&(G.splice(G.indexOf(it),1),j(it,q,Q,et))};E.forEach(q=>M(q[0],q[1],Ye==="Cover 3"?q[1]===de/2?Tt:xt:Ye==="Cover 4"&&(q[1]<10||q[1]>43)?xt:Tt,1)),F.forEach(q=>G.length&&M(q[0],q[1],[...ot,...xt],0)),G.forEach(q=>j(q,8,r))}if(D.dbl&&H){let E=[...Tt].reverse().find(F=>!wt.has(F));E!=null&&(He[E]={m:X,dbl:1})}let Rn=-1;D.spy&&(Rn=ot.find(E=>!wt.has(E)&&He[E]?.z)??-1);let ve=[...wn,...wt],De=[],Ct=[],Ee={x:l[0],y:h[0],z:1},St=0,Nt="pre",L=0,R=null,Y=null,Mt=0,rt=null,Rt=!1,Et=1,ct=null,ht=null,At=()=>{if(i.fast)return;let E=new Int16Array(o*2);for(let F=0;F<o;F++)E[F*2]=l[F]*100,E[F*2+1]=h[F]*100;De.push([E,f.slice()]),Ct.push([Ee.x,Ee.y,Ee.z,St])};At();for(let E=0;E<4;E++)At();let yt=(E,F,G,M=1)=>{if(b[E]>0){b[E]-=Ve,d[E]*=.6,u[E]*=.6,l[E]+=d[E]*Ve,h[E]+=u[E]*Ve;return}let q=F-l[E],Q=G-h[E],W=Math.hypot(q,Q)||1e-6,et=Math.min(A[E]*M,W*3.2),it=q/W*et-d[E],ft=Q/W*et-u[E],Ft=Math.hypot(it,ft),lt=w[E]*Ve*1.6;Ft>lt&&(it*=lt/Ft,ft*=lt/Ft),d[E]+=it,u[E]+=ft,l[E]+=d[E]*Ve,h[E]+=u[E]*Ve,f[E]!==qt.block&&(f[E]=qt.run)},U=(E,F)=>Math.hypot(l[E]-l[F],h[E]-h[F]),st=new Int8Array(o).fill(-1),dt=e.k==="run",_t=[1,2,3,4,5];dt?[6,7,8,9].forEach(E=>_t.push(E)):[8,9,10].forEach(E=>{(!H[E-6]||H[E-6]==="block")&&_t.push(E)});let Pt=r+(e.gap||0)*a;{let E=dt?[...ve,...ot.filter(M=>!wt.has(M)),...xt,...Tt].filter(M=>M!==Se||1):[...ve],F={},G=[..._t].sort((M,q)=>dt?(M>5)-(q>5):0);for(let M of[...ve].filter(q=>l[q]<s+7).sort((q,Q)=>Math.abs(h[Q]-r)-Math.abs(h[q]-r))){let q=-1,Q=dt?4.6:7.5;for(let W of _t){if(st[W]>=0||W===6&&l[6]<s-3)continue;let et=Math.abs(h[M]-h[W])+(W>5&&!dt?2.2:0)+(l[W]<s-3?2:0);et<Q&&(Q=et,q=W)}q>=0&&(st[q]=M,F[M]=1)}for(let M of dt?G:_t){if(st[M]>=0)continue;let q=-1,Q=1e9;for(let W of E){if(F[W])continue;let et=Math.abs(h[W]-h[M])+Math.abs(l[W]-l[M])*(dt?.55:.2)+(dt?Math.abs(h[W]-Pt)*.12:0);et<Q&&(Q=et,q=W)}q>=0&&(dt||Q<7.5)&&(st[M]=q,F[q]=1)}if(e.scr){for(let M of _t)if(M>5&&M<10){let q=-1,Q=14;for(let W of[...xt,...Tt,...ot])if(!F[W]){let et=U(M,W);et<Q&&(Q=et,q=W)}q>=0&&(st[M]>=0&&(F[st[M]]=0),st[M]=q,F[q]=1)}}if(!dt){for(let M of _t)if(st[M]<0){let q=-1,Q=1e9;for(let W of ve){let et=Math.abs(h[W]-h[M])-x[W].psr*.007+t.r()*2.6;et<Q&&(Q=et,q=W)}st[M]=q}}}let kt=new Int8Array(o),Yt={};H&&[6,7,8,9,10].forEach(E=>{let F=typeof H[E-6]=="object"?H[E-6]:is[H[E-6]];if(!F||st[E]>=0)return;let G=B(E),M=((_[E].deep||0)*.6+(p[E].pos==="RB"?0:O[E][2]||0)*.07)*(F.w[0][0]>4?1:0);Yt[E]={w:F.w.map(q=>[Math.max(-3,q[0]+M)+s,at(h[E]+q[1]*G,2,de-2)]),stop:F.stop,hold:0},e.f!=="Empty"&&E===10&&(Yt[E].hold=.5)});let vt=e.scr,ae=e.t==="hail";for(let E of xt){let F=He[E]?.m;if(F&&Yt[F]&&ge(E)){let G=(S(E,"man")+S(E,"str")*.5-S(F,"rel")-S(F,"str")*.5)/60;Yt[F].hold+=at(.22+G*.4+t.n()*.15,0,.9),t.r()<.18-G*.2&&(b[E]=.35)}}let $t=[],It=E=>at(.42-(x[E].awr-60)*.006,.15,.6),he=e.drop+(K?.25:0)+(e.pa?.3:0),Qe=s-(K?e.t==="quick"?4.5:7:e.t==="quick"?6:7.6),si=e.boot?1:0,Vs=(S(0,"dec")+S(0,"awr"))/2,mr=he-.15,ca=0,Ms=!1,gr=-1,Un=0,la=(_[0].risk||0)+(i.ot.risk||0),Ws=[6,7,8,9,10].filter(E=>Yt[E]),Pi=dt?e.style==="sneak"?.1:e.style==="qb"?.35:e.style==="qbdraw"?.95:e.style==="draw"?.9:K?.65:.4:99,Qi=!1;e.style==="read"&&(Qi=t.r()<.05+(O[0][1]||0)*.006+(_[0].scr?.08:0));let yr=e.pa?.3+.3*(1-Vs/150):e.style==="draw"||e.style==="qbdraw"?.5:0,go=(E,F)=>{let G=m[E];m[E]=-1;for(let M=0;M<o;M++)m[M]===E&&(m[M]=-1);f[E]=qt.run,G>=0&&(st[G]=-1,b[G]=.35,f[G]=qt.run,m[G]=-1)},qs=(E,F)=>{let G=Yt[E];if(!G)return[l[E]+d[E]*F,h[E]+u[E]*F];let M=l[E],q=h[E],Q=kt[E],W=A[E]*.93*F;for(;Q<G.w.length&&W>0;){let et=G.w[Q][0]-M,it=G.w[Q][1]-q,ft=Math.hypot(et,it);ft>W?(M+=et/ft*W,q+=it/ft*W,W=0):(M=G.w[Q][0],q=G.w[Q][1],W-=ft+(Q<G.w.length-1?1.3:0),Q++)}return Q>=G.w.length&&!G.stop&&(M+=d[E]*W/A[E],q+=u[E]*W/A[E]),[M,q]},Ul=()=>19+S(0,"thp")*.075,yo=E=>{let F=.4,G,M;for(let et=0;et<3;et++){[G,M]=qs(E,F);let it=Math.hypot(G-l[0],M-h[0]);F=it/(Ul()*(it>22?.86:it<9?.85:1))+.12}let q=Math.hypot(G-l[0],M-h[0]);if(G>109||M<1||M>de-1)return null;let Q=9,W=9;for(let et=Ot;et<o;et++){if(m[et]>=0&&et!==Se)continue;let it=Math.hypot(l[et]+d[et]*.25-G,h[et]+u[et]*.25-M)-Math.max(0,F-.42)*A[et]*.8;if(it<W&&(Q=Math.min(Q,it),W=it),q>8){let ft=((l[et]-l[0])*(G-l[0])+(h[et]-h[0])*(M-h[0]))/(q*q);if(ft>.25&&ft<.8){let Ft=Math.hypot(l[0]+ft*(G-l[0])-l[et],h[0]+ft*(M-h[0])-h[et]),lt=q>24?4:0;Ft<1.7&&!lt&&(Q-=1.8-Ft)}}}return{i:E,fx:G,fy:M,ft:F,d:q,mg:Q}},xr=(E,F)=>{let G=Un>0?1:0,M=E.d<14?S(0,"tas"):S(0,"tad")*.75+S(0,"tas")*.25,q=(.2+E.d*.025+Math.max(0,E.d-13)*.036)*(1.55-M/125)*P.acc*(1+G*(.75-S(0,"poi")/190))*(i.wind?1+i.wind*.012*(E.d>15):1)*(Math.hypot(d[0],u[0])>3.5?1.2:1);F&&(q=0);let Q=E.fx+t.n()*q,W=E.fy+t.n()*q*.8;R={x:l[0],y:h[0],tx:Q,ty:W,t:0,T:E.ft,d:E.d,to:E.i,away:F},rt={to:E.i,air:Q-s,ty:W,mg:E.mg,pr:G,t:L},f[0]=qt.throw,St=-1,Nt="air",c.push([L,"throw",E.i,F?1:0])},ts=(E,F)=>{Nt==="air"&&(d[E]*=F>0?R.d>18?.4:.45:.3,u[E]*=.5),St=E,Et=F,Nt="run",ct=l[E]},zl=()=>h[St]<=.3||h[St]>=de-.3,$l=170;for(let E=0;E<$l&&!Y;E++){L+=Ve,$t.push([l.slice(),h.slice()]);let F=Nt;Nt==="pre"&&(Nt="drop");let G=L;for(let M of _t){let q=st[M];if(q<0){if(Nt==="run"&&Et>0){let W=-1,et=9;for(let it=Ot;it<o;it++)if(m[it]<0&&b[it]<=0){let ft=U(M,it)+Math.hypot(l[it]-l[St],h[it]-h[St])*.3;ft<et&&(et=ft,W=it)}W>=0&&et<7?U(M,W)<1.1&&t.r()<.4?(st[M]=W,m[W]=M,m[M]=W,f[M]=f[W]=qt.block):yt(M,l[W],h[W],.9):yt(M,l[M]+4,h[M],.6)}else Nt==="run"&&Et<0?yt(M,l[St]-3,h[St]):Nt!=="run"&&M<6?yt(M,s-2.6,h[M],.3):yt(M,l[M]+1,h[M],.4);continue}if(m[M]===q){f[M]=f[q]=qt.block;continue}if(U(M,q)<1.25&&b[M]<=0&&b[q]<=0){m[M]=q,m[q]<0&&(m[q]=M);continue}if(dt){let W=l[q]-.4,et=h[q];yt(M,W,et,.92)}else vt&&M>5&&M<10?yt(M,l[q]-.6,h[q],.8):yt(M,Math.min(s-1.6,(l[q]+l[0]*.35)/1.35),(h[q]*2+h[0])/3+(h[M]-h[0])*.12,.75)}for(let M=Ot;M<o;M++){let q=m[M];if(q<0||m[q]!==M&&m[M]<0)continue;let Q=0;for(let et of _t)m[et]===M&&Q++;if(!Q){m[M]=-1;continue}let W;if(dt||Nt==="run"){let et=S(M,"rst")*.7+S(M,"str")*.3+(_[M].rs||0)-(S(q,"rbk")*.7+S(q,"str")*.3+(_[q].rb||0)+(_[q].blk||0));W=(M>=Ot+Vt?.044:.0165)*Math.exp(-P.run*.8)*Math.exp(et/26)*(Q>1?.45:1)*(e.style==="wide"?1.7:e.style==="gap"?1.35:1)*((e.style==="draw"||e.style==="qbdraw")&&L<Pi?.35:1),St>=0&&U(M,St)<2.2&&(W*=2.4);let it=at(-et*.032+(K?.2:1.1)+P.run*.5,-1,2)*Ve;l[M]+=it,l[q]+=it;let ft=e.style==="wide"?Math.sign(e.gap*a)*.8*Ve:0;h[q]+=ft,h[M]+=ft}else{let et=S(M,"psr")*.75+S(M,"acc")*.15+S(M,"str")*.1+(_[M].pr||0)-(S(q,"pbk")*.8+S(q,"str")*.1+S(q,"awr")*.1+(_[q].pb||0)+(_[q].blk||0));W=(q>5?.028:.0122)*P.rush*Math.exp(at(et,-32,34)/25)*(Q>1?.5:1)*(L<.7?.35:1)*(vt?1.5:1)*N[M];let it=at(.55+et*.018,.1,1.3)*Ve,ft=l[0]-l[M],Ft=h[0]-h[M],lt=Math.hypot(ft,Ft)||1,zt=Math.abs(h[M]-r)>3.5?.6:1;for(let Ut of _t)m[Ut]===M&&(l[Ut]+=ft/lt*it,h[Ut]+=Ft/lt*it*zt);l[M]+=ft/lt*it,h[M]+=Ft/lt*it*zt}t.r()<W&&(go(M,q),!dt&&Nt==="drop"&&c.push([L,"beat",M,q]))}if(Nt==="drop")if(dt)if(e.style==="sneak")yt(0,s+4,r+.3),L>.15&&ts(0,1);else if(e.style==="qb"||e.style==="qbdraw")yt(0,l[0]-(e.style==="qb"?-.6:.5),h[0]+Math.sign(e.gap*a)*.5,.5),L>=Pi&&(Qi=!0,ts(0,1),c.push([L,"keep",0]));else{yt(0,s-(K?4:5.4),r+(e.style==="wide"?1.4:.8)*Math.sign(e.gap*a||1),.6);let M=10;if(yt(M,l[0]-.3,h[0]+.3,L<.2?.5:.9),L>=Pi&&(U(0,M)<1.8||L>Pi+.6)){if(Rt=!0,Qi)ts(0,1),c.push([L,"keep",0]);else if(ts(M,1),c.push([L,"hand",M]),i.dbg){let q="";for(let Q of ve)q+=p[Q].pos+" x"+(l[Q]-s).toFixed(1)+" y"+(h[Q]-r).toFixed(1)+" eng"+m[Q]+" asgBy"+_t.filter(W=>st[W]===Q)+"; ";console.log(q)}}}else{f[0]=qt.drop;let M=[];for(let it of ve)m[it]<0&&M.push([U(it,0),it]);M.sort((it,ft)=>it[0]-ft[0]);let q=M[0]?M[0][0]:9,Q=0;for(let it of ve)U(it,0)<2.6&&Q++;Un=q<3.3||Q>1?Un+Ve:0;let W=e.boot?s-6.5:Qe,et=e.boot?r+9*a*Math.min(1,L/2):r;if(Ms){let it=s+8,ft=h[0]+(h[0]<r?-3:3);yt(0,it,ft,1),l[0]>s-.5&&(ts(0,1),c.push([L,"scramble",0]))}else if(q<3.5&&L>.9){let it=M[0][1],ft=(x[0].agi+x[0].spd)/2,Ft=l[0]-l[it],lt=h[0]-h[it],zt=q||1;yt(0,l[0]+Ft/zt*2+.8,h[0]+lt/zt*3,.45+ft*.003)}else yt(0,W,et,L<he?.62:.28);if(q<1.15){let it=M[0][1],ft=at(.5+(S(it,"tak")-(x[0].agi*.5+x[0].btk*.3+x[0].spd*.2))/130,.25,.88);g[it]<=0&&(t.r()<ft?(gr=it,Y={t:"sack"},f[it]=qt.tackle,f[0]=qt.down):(g[it]=1,b[it]=.7,f[it]=qt.tackle))}if(!Y&&!Ms&&L>=mr){mr+=.28-(Vs-60)*.0015,ca++;let ft=Ws.map((lt,zt)=>{let Ut=yo(lt);if(!Ut||vt&&H[lt-6]!=="screen"&&H[lt-6]!=="bubble")return null;let Gt=Math.log(Math.max(.025,(O[lt][1]||8)/100)/.17),Kt=O[lt][3]||0,Be=(zt<=ca?0:.5)-Gt*P.tg-(s>72?Kt*.12:Ut.d>22?Kt*.03:0)-(i.feat===p[lt].id?1.5:0),Lt=t.n()*(1.5-Vs/90)*.8,_e=Ut.mg+Lt,ce=1/(1+Math.exp(-(_e*1.15+.55+(1-P.cov)*1.6)))*(1-Math.max(0,Ut.d-9)*.0165),ri=at(Ut.fx-s,-4,24)+4.2+(_e>4?3.5:0),je=i.togo||10,es=(i.down===3&&Ut.fx-s>=je?3:0)+(i.down===4?Ut.fx-s>=je?14:-8:0),ai=(Ut.d>16?P.yac:1)+(i.ot.deep||0)*(Ut.d>16?.26:-.12)+((_[0].deep||0)*.25+(O[0][2]||0)*.018)*(Ut.d>16?1:-.25);return{...Ut,v:ce*(ri*ai+es)*(1+(_[lt].tgt||0)*.35+(S(lt,"cth")-70)*.003)-(1-ce)*(_e<.6?5.2-la*2.4:1.4)-Be}}).filter(Boolean).sort((lt,zt)=>zt.v-lt.v)[0],Ft=vt?-9:ae?L>3.2?-50:50:5.6-ca*.33+(Un>0?-1.9:0)-(L>3.4?1.8:0)-(L>4.2?3:0)-(i.ot.quick||0)*.8;if(ft&&ft.v>Ft&&q>1.2)xr(ft);else if(Un>.15||L>4||L>2.2&&t.r()<.35){let lt=((O[0][0]||12)/1e3+.004+(_[0].scr?.03:0))*P.scr*14;t.r()<lt*(L>2?1:.5)&&l[0]<s?Ms=!0:Un>0&&q<2.4&&t.r()<.32+Vs*.003&&L>1.6&&i.down<4?xr({i:ft?ft.i:Ws[0]??6,fx:s+4,fy:h[0]<r?-3:de+3,ft:1,d:20,mg:9},!0):ft&&L>5.2&&xr(ft)}}}for(let M of[6,7,8,9,10]){let q=Yt[M];if(!(!q||M===St)){if(Nt==="run"&&St<11){let Q=-1,W=8;for(let et=Ot;et<o;et++)if(m[et]<0){let it=U(M,et);it<W&&(W=it,Q=et)}Q>=0?W<1.1&&m[M]<0&&b[Q]<=0&&t.r()<.3?(m[Q]=M,m[M]=Q,st[M]=Q,_t.includes(M)||_t.push(M)):m[M]<0&&yt(M,l[Q],h[Q],.85):yt(M,l[M]+5*Et,h[M],.7);continue}if(Nt==="run"){yt(M,l[St]-1.5,h[St]);continue}if(R&&R.to===M&&!R.away){yt(M,R.tx,R.ty,1.04);continue}if(q.hold>0){q.hold-=Ve,yt(M,l[M]+.3,h[M],.25);continue}if(kt[M]<q.w.length){let Q=q.w[kt[M]],W=Math.hypot(Q[0]-l[M],Q[1]-h[M]),et=kt[M]===q.w.length-1;if(W<(et?.5:1.1)){if(kt[M]++,!et){let it=.72+S(M,"rte")*.0026;d[M]*=it,u[M]*=it}}else{let it=(Q[0]-l[M])/W,ft=(Q[1]-h[M])/W,Ft=et&&q.stop?W:6;yt(M,l[M]+it*Ft,h[M]+ft*Ft)}}else q.stop?yt(M,l[M]-.2,h[M]+(Nt==="drop"&&L>3.5?Math.sin(M+L)*2:0),.35):yt(M,l[M]+d[M],at(h[M]+u[M],2,de-2))}}Nt!=="drop"&&St!==0&&(f[0]=f[0]===qt.throw&&rt&&L-rt.t<.5?qt.throw:qt.idle,St>=11&&yt(0,l[St]-3,h[St],.9)),Nt!=="drop"&&dt&&St!==10&&!_t.includes(10)&&yt(10,l[10]+3,h[10]+2,.6);for(let M=Ot;M<o;M++){if(g[M]>0&&(g[M]-=Ve),m[M]>=0||M===St)continue;let q=It(M);if(Nt==="run"){if(St>=11){let Ut=-1,Gt=7;for(let Kt=0;Kt<11;Kt++){let Be=U(M,Kt);Be<Gt&&(Gt=Be,Ut=Kt)}Ut>=0&&Gt>1?yt(M,l[Ut],h[Ut],.8):yt(M,l[M]-3,h[M],.6),Ut>=0&&Gt<1.2&&t.r()<.12&&(b[Ut]=.5);continue}let W=A[M],et=U(M,St),it=at(et/(W+3),0,1.6),ft=l[St]+d[St]*it,Ft=h[St]+u[St]*it;He[M]?.deep&&l[St]<l[M]-7&&(ft=Math.max(ft,l[M]-5),Ft=(Ft+h[M])/2);let zt=dt?Pi+q+(Tt.includes(M)?.3:.08)-(_[M].run||0)*.35+yr*0:0;if(dt&&L<zt&&!ve.includes(M)){yt(M,l[M]-.3,h[M],.3);continue}_[M].contain&&l[St]<s+1&&Math.abs(h[St]-r)<4&&(ft=s-1,Ft=r+Math.sign(h[M]-r)*5),yt(M,ft,Ft);continue}if(Nt==="air"){let W=R,et=W.T-W.t;if(L-rt.t>q*.8&&!W.away&&Math.hypot(W.tx-l[M],W.ty-h[M])<A[M]*(et+.5)+2.5){yt(M,W.tx,W.ty,1);continue}if(He[M]?.m===W.to){yt(M,l[W.to]+d[W.to]*.2,h[W.to]+u[W.to]*.2,1);continue}if(He[M]?.m){let ft=He[M].m;yt(M,l[ft],h[ft],.8)}else yt(M,W.tx,W.ty,.7);continue}if(ve.includes(M)){let W=dt?L<Pi:!1;_[M].contain&&!dt&&Math.abs(h[M]-h[0])<3&&l[M]>l[0]+2?yt(M,l[0]+1,h[0]+Math.sign(h[M]-r)*2.5):_t.some(et=>st[et]===M&&m[et]!==M&&U(et,M)<4)?yt(M,l[0]+(l[M]-l[0])*.3,h[M]*.8+h[0]*.2,.7):yt(M,l[0],h[0],1);continue}if(M===Rn){Nt==="run"||Ms?yt(M,l[0]+d[0]*.5,h[0]+u[0]*.5,1):yt(M,Math.max(s+3,l[0]+6),h[0],.7);continue}let Q=He[M];if(yr&&L<yr+.35&&(ot.includes(M)||Q?.deep&&t.r()<.5)&&L>.2){yt(M,l[M]-1.5,h[M],.5+(_[M].run||0)*.4);continue}if(dt&&L<Pi+.2){yt(M,l[M]+(Q?.deep?.8:0),h[M],.3);continue}if(Q?.m){let W=Q.m,et=S(M,"man")*.7+S(M,"agi")*.3,it=at(Math.round((.37-(et-60)*.008+(S(W,"rte")-72)*.007+t.n()*.05)/Ve),1,8),ft=$t[Math.max(0,$t.length-1-it)],Ft=l[W]-ft[0][W],lt=h[W]-ft[1][W],zt=ft[0][W]+Ft*.45,Ut=ft[1][W]+lt*.45,Gt=at(l[M]-l[W],-1,3.2);l[W]<l[M]-1.3&&l[W]-s<9?yt(M,Gt>2.9&&d[W]<9&&l[M]-l[W]>4.2?l[M]+.6:l[W]+d[W]*.75+1.6,Ut+B(W)*.5,.97):yt(M,zt+(Gt>0?.6:.1),Ut+B(W)*.35,1);continue}if(Q){let W=Q.x,et=Q.y,it=-1,ft=Q.deep?14:8;for(let lt of Ws){let zt=Math.hypot(l[lt]+d[lt]*.4-Q.x,(h[lt]+u[lt]*.4-Q.y)*(Q.deep?1.15:1));zt<ft&&(ft=zt,it=lt)}let Ft=at((S(M,"zon")-35)/65,.1,1);if(Q.deep){let lt=0;for(let zt of Ws)Math.abs(h[zt]-et)<13&&(lt=Math.max(lt,l[zt]+d[zt]*.5));W=Math.max(W,lt+5),it>=0&&(et+=(h[it]+u[it]*.4-et)*(.35+.35*Ft)),yt(M,W,et,W>l[M]+3?.98:.8)}else it>=0&&L>1&&(W+=(l[it]+1-W)*(.35+.5*Ft),et+=(h[it]+u[it]*.3-et)*(.45+.5*Ft)),yt(M,W,et,.86)}}if(Nt==="air"){let M=R;M.t+=Ve;let q=Math.min(1,M.t/M.T),Q=M.d>10?M.d*M.d*.0062+.6:.35;if(Ee={x:M.x+(M.tx-M.x)*q,y:M.y+(M.ty-M.y)*q,z:1.9+(1.4-1.9)*q+4*Q*q*(1-q)*(M.away?.7:1)},q>=1)if(M.away||M.ty<0||M.ty>de||M.tx>110)Y={t:"inc",away:M.away};else{let W=M.to,et=Math.hypot(l[W]-M.tx,h[W]-M.ty),it=[];for(let Ut=Ot;Ut<o;Ut++){let Gt=Math.hypot(l[Ut]-M.tx,h[Ut]-M.ty);Gt<2.1&&b[Ut]<=0&&it.push([Gt,Ut])}it.sort((Ut,Gt)=>Ut[0]-Gt[0]);let ft=0;it.forEach(([Ut,Gt],Kt)=>{ft+=(1-Ut/2.1)*(.62+(S(Gt,"bsk")*.5+S(Gt,"man")*.5-65)*.009)*(Kt?.45:1)});let Ft=1+S(W,"spd")*.002+S(W,"cth")*.007,lt=et>Ft+.9?0:(.972-(96-S(W,"cth"))*.0022+(_[W].hands||0)*.004)*(1-Math.max(0,et-1.05)*.42);lt*=1-at(ft*P.cov*(.6-(S(W,"bsk")+S(W,"str")-110)*.002),0,.88);let zt=s>72||M.d>25?(O[W][3]||0)*.005:0;if(lt*=1+zt,M.d>13&&(lt*=(M.d>18?.84:.95)*(P.yac<1?1-(1-P.yac)*.9:1)),i.wet&&(lt*=.95),ae&&(lt*=.45),t.r()<lt)f[W]=qt.catch,ts(W,1),Ee.z=1.3,c.push([L,"catch",W,ft]),rt.ct=ft,l[W]>=100?Y={t:"td"}:it[0]&&it[0][0]<1.1&&t.r()<.62&&(Y={t:"tackle",by:it[0][1]},f[it[0][1]]=qt.tackle);else{let Ut=0,Gt=-1;if(it.length&&(Gt=it[0][1],Ut=at((.135+(S(Gt,"bsk")-65)*.0035-(S(0,"dec")-72)*.0022+(_[Gt].gam?.04:0))*(1-it[0][0]/2.3)*(et>1.6?2:1)*P.int*(ae?.6:1)*N[Gt],0,.5)),Gt>=0&&t.r()<Ut){c.push([L,"int",Gt]),ts(Gt,-1),rt.int=Gt;for(let Kt=0;Kt<o;Kt++)m[Kt]=-1,st[Kt]=-1}else Y={t:"inc",pd:Gt>=0&&ft>.35?Gt:-1,drop:ft<.15&&et<1.2&&M.d<13&&t.r()<.75},f[W]=qt.catch}}}if(Nt==="run"&&!Y&&St>=0){let M=St,q=Et,Q=q>0?[11,22]:[0,11],W=-1e9,et=0,it=dt&&!rt&&l[M]<s+.5&&q>0,ft=S(M,"vis");for(let lt=-7;lt<=7;lt++){let zt=lt*.2,Ut=Math.cos(zt)*q,Gt=Math.sin(zt),Kt=Math.cos(zt)*3.2,Be=l[M]+Ut*2.6,Lt=h[M]+Gt*2.6;(Lt<1.5||Lt>de-1.5)&&(Kt-=l[M]>95?1:3);for(let _e=Q[0];_e<Q[1];_e++){if(b[_e]>0)continue;let ce=l[_e]+d[_e]*.25-l[M],ri=h[_e]+u[_e]*.25-h[M],je=ce*Ut+ri*Gt;if(je<-1||je>9)continue;let es=Math.abs(ce*Gt-ri*Ut),ai=m[_e]>=0?.34:1,ki=m[_e]>=0?1.3:2.4;es<ki&&(Kt-=ai*(1-es/ki)*(9.5-je)*.52)}if(it){let _e=Pt-h[M],ce=Math.atan2(_e,Math.max(1.5,s+1-l[M]));Kt-=Math.abs(zt*q-ce)*(e.style==="wide"?1.5:2.1-(_[M].bounce||0))}Kt+=t.n()*(1.15-ft/110),Kt>W&&(W=Kt,et=zt)}let Ft=it?.9:rt?.87*P.yac:.935;if(yt(M,l[M]+Math.cos(et)*q*5,h[M]+Math.sin(et)*5,Ft),Ee={x:l[M]+.2*q,y:h[M],z:1.1},q>0?l[M]>=100:l[M]<=0)Y={t:q>0?"td":"dtd"};else if(zl())Y={t:"oob"};else for(let lt=Q[0];lt<Q[1]&&!Y;lt++){if(g[lt]>0||b[lt]>0)continue;let zt=U(lt,M),Ut=m[lt]>=0;if(zt>(Ut?.85:1.25))continue;let Gt=Math.max(S(M,"btk")+(_[M].pow||0),S(M,"elu"))*.6+S(M,"spd")*.1+S(M,"btk")*.3,Kt=(Ut?.12:.74)+(S(lt,"tak")-Gt)/115,Be=0;for(let Lt=Q[0];Lt<Q[1];Lt++)Lt!==lt&&U(Lt,M)<2&&Be++;if(Kt+=Be*.09+(rt?(1-P.yac)*.55:-P.run*.075-(M===10&&p[10].pos==="RB"?(O[10][2]||0)*.01:0)),ht||(ht=l[M]),t.r()<at(Kt,.06,.97)){Y={t:"tackle",by:lt},f[lt]=qt.tackle;let Lt=[];for(let ce=Q[0];ce<Q[1];ce++)ce!==lt&&U(ce,M)<1.6&&Lt.push(ce);Y.ast=Lt[0];let _e=at(.55+(S(M,"str")+S(M,"btk")-S(lt,"str")-S(lt,"tak"))*.012+t.r()*.9,0,2)*(Ut?.6:1);l[M]+=q*_e}else g[lt]=.9,Ut||(b[lt]=.75,f[lt]=qt.tackle),d[M]*=.55,u[M]*=.55,c.push([L,"miss",lt,M])}}else Nt==="drop"&&(Ee={x:l[0]+.2,y:h[0]+.2,z:1.3});At()}Y||(Y={t:St>=0&&Nt==="run"?"tackle":"inc",by:-1});let oe={end:Y.t,x:s,by:r,by0:r,play:e.n,kind:e.k,def:i.dc,ev:c,t:L,thrown:rt,off:i.off,df:i.def,pressure:!!rt?.pr||Y.t==="sack"},C=E=>p[E];if(Y.t==="sack"?(oe.yds=Math.min(0,l[0]-s),oe.sack=p[gr],oe.x=l[0]):rt?.int!=null?(oe.int=p[rt.int],oe.x=at(l[St],0,109),oe.yds=0,oe.tackler=Y.by>=0?p[Y.by]:null,oe.target=p[rt.to],oe.iy=ct,oe.itd=Y.t==="dtd"):Y.t==="inc"?(oe.yds=0,oe.x=s,oe.pd=Y.pd>=0?p[Y.pd]:null,oe.drop=Y.drop,oe.away=Y.away,oe.target=Y.away?null:p[rt?.to??6]):(oe.car=p[St],oe.x=Math.min(l[St],100),oe.yds=oe.x-s,oe.pass=!!rt,oe.tackler=Y.by>=0?p[Y.by]:null,oe.ast=Y.ast!=null?p[Y.ast]:null,oe.td=Y.t==="td",oe.oob=Y.t==="oob",oe.scr=Ms&&!rt,oe.yac=rt?oe.x-ct:0,oe.keep=Qi),oe.x<=0&&!oe.td&&!oe.int&&(oe.saf=!0),Y.t==="tackle"&&!oe.int||Y.t==="sack"){let E=Y.t==="sack"?0:St,F=(Y.t==="sack"?.085:.0125)*(1+(70-S(E,"awr"))*.012)*(i.wet?1.4:1);if(t.r()<F){oe.fum=p[E];let G=t.r()<.48;oe.flost=G,oe.ff=Y.t==="sack"?oe.sack:oe.tackler}}for(let E=0;E<9;E++){for(let F=0;F<o;F++)d[F]*=.7,u[F]*=.7,l[F]+=d[F]*Ve,h[F]+=u[F]*Ve,Y.t==="tackle"&&(F===St||F===Y.by)||Y.t==="sack"&&(F===0||F===gr)?f[F]=qt.down:(Y.t==="td"||Y.t==="dtd")&&F<11==(Y.t==="td")&&E>2?f[F]=qt.cele:Y.t!=="td"&&f[F]!==qt.down&&(f[F]=qt.idle);Y.t==="inc"?Ee.z=Math.max(.15,Ee.z-.35):St>=0&&Nt==="run"&&(Ee={x:l[St],y:h[St],z:.5}),At()}return oe.tape={T:De,B:Ct,players:p},oe.by=at(h[St>=0&&Nt==="run"?St:0],23.6,29.7),oe}function Kd(i){let t=i.rng,e=22,n=new Float32Array(e),s=new Float32Array(e),r=new Uint8Array(e),a=[],o=[],c=[...i.kick,...i.ret],l=c.map(dn),h=i.x0,d=i.type==="ko",u=l[0].kpw,f=l[0].kac,m=d?62+u*.13+t.n()*4.5:36.5+u*.115+t.n()*5+(i.wind||0)*.02*t.n(),b=h+m,g=at(de/2+t.n()*11,3,de-3),p=d?3.9+u*.003:4+u*.007+t.n()*.25,x=d?i.tb:80,_=!d&&t.r()<.005;for(let H=0;H<11;H++)n[H]=H?d?h-1:h-.5:d?h-7:h-14,s[H]=H?d?H*4.85:de/2+(H<3?(H*2-3)*21:(H-6.5)*2.2):de/2;for(let H=11;H<22;H++)H===11?(n[H]=at(b-1,0,99),s[H]=de/2):(n[H]=h+(d?H<17?14:30:H<18?1.2:9),s[H]=d?((H-12)%5+1)*8.8:de/2+(H-16.5)*(H>18?6:2.4));let T=H=>6.4+l[H].spd*.029,A={x:h,y:de/2,z:.2},w=0,y=0,v=-1,I=null,S=!1,P=new Float32Array(e),O=new Int8Array(e).fill(-1),N=d?.9:1.9,D=()=>{if(i.fast)return;let H=new Int16Array(44);for(let B=0;B<e;B++)H[B*2]=n[B]*100,H[B*2+1]=s[B]*100;a.push([H,r.slice()]),o.push([A.x,A.y,A.z,v])},X=(H,B,tt,pt=1)=>{let wt=B-n[H],Ot=tt-s[H],V=Math.hypot(wt,Ot)||1,ot=Math.min(V,T(H)*pt*Ve);n[H]+=wt/V*ot,s[H]+=Ot/V*ot,r[H]=qt.run};for(let H=0;H<4;H++)D();let $=!1;for(let H=0;H<150&&!I;H++){if(w+=Ve,w<N)d?X(0,h,de/2,.7):A={x:Math.max(h-13.5,h-w*20),y:de/2,z:1.2};else if(y===0&&(y=1,r[0]=qt.kick,_)){I={x:h-9,blk:1},D();break}if(y===1){let B=Math.min(1,(w-N)/p);if(A={x:h-(d?0:13)+(b-h+(d?0:13))*B,y:de/2+(g-de/2)*B,z:.5+4*B*(1-B)*(d?21:24)},B>=1)if(b>=(d?103+t.r()*4:99))$=!0,I={x:100,tb:1};else if(!d&&b>88&&t.r()<.5+f*.003)I={x:Math.min(99,b+t.r()*3),down:1};else{y=2,v=11;let tt=99;for(let pt=1;pt<11;pt++)tt=Math.min(tt,Math.hypot(n[pt]-b,s[pt]-g));!d&&(tt<7.5||t.r()<.25)&&(S=!0,I={x:b,fair:1}),n[11]=Math.min(b,99.5),s[11]=g}}if(w>=N||!d)for(let B=1;B<11;B++){if(P[B]>0){P[B]-=Ve;continue}if(!d&&w<(B<3?.3:2))continue;let tt=v>=0?n[11]:Math.min(b,96),pt=v>=0?s[11]:g+(B-5.5)*2.4,wt=1;for(let Ot=12;Ot<22;Ot++)Math.hypot(n[B]-n[Ot],s[B]-s[Ot])<1.4&&P[Ot]<=0&&(wt=.25,r[B]=r[Ot]=qt.block,t.r()<.08&&(P[Ot]=1.2));X(B,tt,pt,wt)}for(let B=12;B<22;B++){if(P[B]>0){P[B]-=Ve;continue}let tt=1+(B-12);y===2&&n[tt]>n[B]+2?X(B,n[B]-2,s[B],.7):X(B,n[tt]+1.2,s[tt],y===2?.9:d&&n[tt]<n[B]-14?.2:.75)}if(y<2&&X(11,Math.min(b,99.5),g,.9),y===2&&!I){let B=0,tt=-1e9;for(let pt=-5;pt<=5;pt++){let wt=pt*.25,Ot=Math.cos(wt)*3;for(let ot=0;ot<11;ot++){if(P[ot]>0)continue;let xt=n[ot]-n[11],Tt=s[ot]-s[11],bt=-xt*Math.cos(wt)+Tt*Math.sin(wt),Vt=Math.abs(xt*Math.sin(wt)+Tt*Math.cos(wt));bt>-1&&bt<10&&Vt<2.6&&(Ot-=(1-Vt/2.6)*(10-bt)*.4)}Ot+=t.n()*.5;let V=s[11]+Math.sin(wt)*3;(V<2||V>de-2)&&(Ot-=4),Ot>tt&&(tt=Ot,B=wt)}if(X(11,n[11]-Math.cos(B)*5,s[11]+Math.sin(B)*5,.95),A={x:n[11],y:s[11],z:1.1},n[11]<=0)I={x:0,td:1};else if(s[11]<.5||s[11]>de-.5)I={x:n[11]};else for(let pt=0;pt<11&&!I;pt++)P[pt]<=0&&Math.hypot(n[pt]-n[11],s[pt]-s[11])<1.3&&(t.r()<at((pt?.66:.4)+(l[pt].tak-l[11].elu)/200,.3,.95)?(I={x:n[11],by:pt},r[pt]=qt.tackle,r[11]=qt.down):P[pt]=1.4)}D()}I=I||{x:v>=0?n[11]:b};for(let H=0;H<6;H++)D();let K=I.tb?x:I.x;return{kick:i.type,x:h,spot:K,end:I,dist:I.tb&&!d?100-h:I.blk?0:Math.min(m,100-h),ret:v>=0&&!S?at(b-I.x,-5,109):null,returner:c[11],kicker:c[0],tackler:I.by>=0?c[I.by]:null,t:w,blk:I.blk,tape:{T:a,B:o,players:c}}}function Zd(i){let t=i.rng,e=100-i.x0+17,n=dn(i.k),s=2.45+(n.kac-70)*.035-Math.max(0,e-28)*.083+(n.kpw-70)*.022*Math.max(0,(e-40)/12)-(i.wind||0)*.018*Math.max(0,(e-30)/15)-(i.wet?.25:0)+(i.y<2005?-.15:i.y>2017?.2:0),r=52+(n.kpw-50)*.32,a=1/(1+Math.exp(-s));e>r&&(a*=Math.exp(-(e-r)*.35)),i.pat&&(a=i.x0>95?.988:.955+(n.kac-75)*.0015);let o=t.r()<a,c=!o&&t.r()<.16,l=22,h=[],d=[],u=new Float32Array(l),f=new Float32Array(l),m=new Uint8Array(l),b=[i.k,...i.off.slice(1,11),...i.def];for(let _=0;_<11;_++)u[_]=_?i.x0-1:i.x0-9.5,f[_]=de/2+(_?(_-5.5)*1.5:1.5);u[10]=i.x0-7,f[10]=de/2-.2;for(let _=11;_<22;_++)u[_]=i.x0+(_<20?1:6),f[_]=de/2+(_-15)*1.5;let g=o?t.n()*1.1:(3.6+t.r()*3)*(t.r()<.5?-1:1),p=!o&&e>r+3,x;for(let _=0;_<44;_++){let T=_*Ve;if(T<1.3)x={x:i.x0-Math.min(7,T*14),y:de/2,z:T<.5?.8:.2},T>.7&&(u[0]+=.4,f[0]-=.25,m[0]=qt.run);else{let w=Math.min(1.15,(T-1.3)/2.2);m[0]=qt.kick;let y=e*(p?.85:1);x={x:i.x0-7+y*w,y:de/2+g*w,z:Math.max(.1,.2+4*(e*.2+2.5)*w*(1.18-w)*.8)},c&&w>.05&&(x={x:i.x0+1,y:de/2,z:1})}for(let w=11;w<22;w++)T>.4&&T<1.4&&(u[w]-=.12,m[w]=qt.block);for(let w=1;w<10;w++)T>.4&&(m[w]=qt.block);let A=new Int16Array(44);for(let w=0;w<l;w++)A[w*2]=u[w]*100,A[w*2+1]=f[w]*100;h.push([A,m.slice()]),d.push([x.x,x.y,x.z,-1])}return{fg:1,good:o,blk:c,d:e,p:a,x:i.x0,t:4,kicker:i.k,pat:i.pat,tape:{T:h,B:d,players:b}}}function Jd(i){let t=i.rng,e=22,n=new Float32Array(e),s=new Float32Array(e),r=new Uint8Array(e),a=[],o=[],c=[...i.kick,...i.ret],l=c.map(dn),h=i.x0,d=t.r()<.5?-1:1,u=10.5+t.r()*4,f=h+u,m=at(de/2+d*(11+t.r()*7),4,de-4),b=t.r()<i.p;for(let v=0;v<11;v++)n[v]=v?h-1:h-6,s[v]=v?v*4.85:de/2;for(let v=11;v<22;v++)n[v]=h+(v<20?10.5+v%2*3:26),s[v]=v<20?(v-11)*5.6+4:de/2+(v-20.5)*18;let g=b?[1,11]:[11,22],p=g[0],x=1e9;for(let v=g[0];v<g[1];v++){let I=Math.hypot(n[v]-f,s[v]-m);I<x&&(x=I,p=v)}let _=(v,I,S,P)=>{let O=I-n[v],N=S-s[v],D=Math.hypot(O,N)||1,X=Math.min(D,(6.4+l[v].spd*.029)*P*Ve);n[v]+=O/D*X,s[v]+=N/D*X,r[v]=X>.05?qt.run:qt.idle},T={x:h,y:de/2,z:.2},A=-1,w=.8,y=w+1.75;for(let v=0;v<42;v++){let I=v*Ve;if(I<w)_(0,h,de/2,.75);else{I<w+.15&&(r[0]=qt.kick);let P=Math.min(1,(I-w)/(y-w));A<0&&(T={x:h+u*P,y:de/2+(m-de/2)*P,z:.15+Math.abs(Math.sin(P*9.4))*(1-P*.35)*1.5});for(let O=1;O<e;O++){if(r[O]===qt.down)continue;let N=Math.hypot(n[O]-f,s[O]-m);N<16?_(O,f+(O*7%5-2)*.55*(O===p?0:1),m+(O*3%5-2)*.55*(O===p?0:1),O===p?1.05:.86):_(O,n[O]+(O<11?3:0),s[O]+(m-s[O])*.1,.5),I>y&&N<1.9&&O!==p&&(r[O]=O*5%3?qt.tackle:qt.down)}I>=y&&A<0&&(A=p,r[p]=qt.down,n[p]=f,s[p]=m),A>=0&&(r[p]=qt.down,T={x:n[p],y:s[p],z:.3})}let S=new Int16Array(44);for(let P=0;P<e;P++)S[P*2]=n[P]*100,S[P*2+1]=s[P]*100;a.push([S,r.slice()]),o.push([T.x,T.y,T.z,A])}return{kick:"ons",won:b,spot:f,by:c[p],kicker:c[0],t:4,tape:{T:a,B:o,players:c}}}var _i=["gp","pc","pa","py","ptd","pi","sk","ra","ry","rtd","tg","rc","rey","retd","fum","tk","sck","int","pd","ff","fgm","fga","xpm","xpa","pn","pny","snp","rt"],z=Object.fromEntries(_i.map((i,t)=>[i,t])),fn={"West Coast":{f:{Spread:3,Trips:2,Singleback:3,"I-Form":1,Empty:1},ps:58,dp:30},Spread:{f:{Spread:5,Trips:3,Empty:1,Singleback:1},ps:60,dp:45},"Air Raid":{f:{Spread:4,Trips:4,Empty:3},ps:64,dp:50},Vertical:{f:{Spread:2,Trips:3,Singleback:3,"I-Form":1},ps:58,dp:72},"Power run":{f:{"I-Form":5,Singleback:3,Spread:1,Trips:1},ps:50,dp:50},"Wide zone":{f:{Singleback:5,"I-Form":3,Spread:1,Trips:1},ps:51,dp:55}},zn={"4-3 Zone":{fr:"4-3",man:22},"4-3 Man":{fr:"4-3",man:55},"3-4 Pressure":{fr:"3-4",man:45,bl:38},"3-4 Zone":{fr:"3-4",man:25},"Tampa 2":{fr:"4-3",man:10,t2:1},"Nickel base":{fr:"Nickel",man:35}},fa=(i,t,e=2026)=>({os:i,ds:t,ps:fn[i].ps-(e<2008?2:0),dp:fn[i].dp,tp:50,ag:e<2010?15:e<2018?25:50,gun:fn[i].f.Spread>1?70:35,man:zn[t].man,bl:zn[t].bl||24,pr:30,roles:{},depth:{}}),Pp={QB:["WR"],RB:["FB","WR"],FB:["TE","RB"],WR:["TE","RB"],TE:["FB","WR","OT"],OT:["OG","C"],OG:["C","OT"],C:["OG","OT"],EDGE:["LB","DT"],DT:["EDGE"],LB:["EDGE","S"],CB:["S","WR"],S:["CB","LB"],K:["P","QB"],P:["K","QB"]},vi=(i,t)=>{let e=i.pl.filter(s=>s.pos===t),n=i.tac.depth[t];if(e.sort((s,r)=>r.o-s.o),n){let s=new Map(n.map((r,a)=>[r,a]));e.sort((r,a)=>(s.get(r.id)??99)-(s.get(a.id)??99))}return e},ci=i=>!i.inj&&!i.ps&&!i.ir,ua=class{constructor(t,e,n){this.t=[t,e],this.rng=new Xs(n.seed),this.y=n.y,this.env=n.env||{},this.po=n.playoff,this.dome=n.dome,this.neutral=n.neutral,this.pre=n.pre;let s=this.rng.r(),r=n.week||1;this.wx=n.dome?"Dome":s<.13?r>13&&this.rng.r()<.45?"Snow":"Rain":s<.3?"Wind":s<.6?"Cloud":"Clear",this.night=this.rng.r()<.25,this.wind=this.wx==="Wind"?12+this.rng.r()*14:this.rng.r()*7,this.wet=this.wx==="Rain"||this.wx==="Snow",this.sc=[0,0],this.q=1,this.clk=900,this.to=[3,3],this.lines=[[0,0,0,0],[0,0,0,0]],this.st=[new Map,new Map],this.ts=[0,1].map(()=>({pl:0,yd:0,py:0,ry:0,fd:0,to:0,sk:0,td3:[0,0],pen:0,py2:0,top:0,dr:0})),this.log=[],this.mod=[0,0].map((a,o)=>at(((this.t[o].mor??65)-65)*.07,-2,2)+(o===0&&!n.neutral?1.1:0)),this.shout=[0,0],this.shT=[0,0],this.shUsed=[{},{}],this.last=[[],[]],this.kr=this.rng.r()<.5?0:1,this.rec1=this.kr,this.poss=this.kr,this.mode="ko",this.koBy=1-this.kr,this.dn=1,this.tg=10,this.x=25,this.by=26.6,this.over=!1,this.runClk=!1,this.warn=!1,this.inj=[],this.n=0,this.lag=0,this.ch=[0,0],this.chw=[0,0],this.fk=[0,0],this.man=[0,0],this.otP=[0,0];for(let a of[0,1])this.t[a].pl.forEach(o=>{o.e=100}),this.cache={}}stat(t,e,n,s=1){if(!e)return;let r=this.st[t].get(e.id);r||(r=new Float32Array(_i.length),r[0]=1,r[z.rt]=6,this.st[t].set(e.id,r)),r[z[n]]+=s}rate(t,e,n){e&&this.stat(t,e,"rt",n)}shr(t){let e=tn(t);return e[4]??e[1]??0}pick(t,e,n,s){let r=this.t[t],a=[],o=vi(r,e).filter(l=>(ci(l)||this.pre&&!l.inj)&&!s.has(l));if(this.pre&&this.q>1&&o.length>n){let l=Math.min(this.q>3?n*2:n,o.length-1);o=[...o.slice(l),...o.slice(0,l)]}let c=["DT","EDGE","RB"].includes(e);if((e==="WR"||e==="TE")&&o.length>n&&!r.tac.depth[e]){o=[...o].sort((l,h)=>h.o*.5+this.shr(h)*1.4-(l.o*.5+this.shr(l)*1.4));for(let l=0;l<n;l++)if(this.rng.r()<(e==="WR"?l===0?.1:.17:.2)){let h=n+(o.length>n+1&&this.rng.r()<.35?1:0);[o[l],o[h]]=[o[h],o[l]]}}if(c){let l=d=>-h.get(d)*3.2-(d.e<86?(86-d.e)*.8:0),h=new Map(o.map((d,u)=>[d,u]));if(o=[...o].sort((d,u)=>l(u)-l(d)),e==="RB"&&o.length>1){let d=r.tac.depth.RB,u=vi(r,"RB").filter(b=>ci(b)),f=b=>{let g=tn(b),p=Li.RB[r.tac.roles[b.id]??-1]?.[1]||{},x=this.fw?.get(b.id),_=this.kind==="pass"?(g[1]||0)*1.1+(g[0]||0)*.45:g[0]||0;return x&&(_*=x.u),this.kind!=="pass"&&this.x>90&&(_*=Math.exp(((g[3]||0)+(x?x.t:0))*.035)),r.tac.feat===b.id&&(_*=1.6),d&&(_=[62,27,9,2][u.indexOf(b)]??1),Math.max(.6,_)*(1+(p.load||0)*1.6+(this.kind==="pass"&&p.tgt||0))*(b.e<62?.35:1)},m=this.rng.w(o,f);o=[m,...o.filter(b=>b!==m)]}else if(o.length>n&&this.rng.r()<.42){let d=this.rng.i(0,n-1);o=[...o.slice(0,d),...o.slice(d+1,n+1),o[d],...o.slice(n+1)]}}for(let l of o){if(a.length>=n)break;a.push(l),s.add(l)}for(let l of Pp[e]){if(a.length>=n)break;for(let h of vi(r,l)){if(a.length>=n)break;ci(h)&&!s.has(h)&&(a.push(h),s.add(h))}}if(a.length<n)for(let l of r.pl)a.length<n&&!s.has(l)&&(a.push(l),s.add(l));return a}off(t,e){let n=new Set,s=Gl(e),r=this.pick(t,"QB",1,n),a=this.pick(t,"OT",2,n),o=this.pick(t,"OG",2,n),c=this.pick(t,"C",1,n),l=s==="22"?["TE","WR","FB","TE","RB"]:s==="21"?["WR","WR","FB","TE","RB"]:s==="12"?["WR","WR","TE","TE","RB"]:["WR","WR","WR","TE","RB"],h={};for(let u of new Set(l))h[u]=this.pick(t,u,l.filter(f=>f===u).length,n);let d=l.map((u,f)=>u==="TE"&&s==="12"?f===3?h.TE[0]:h.TE[1]:h[u].shift());return[r[0],a[0],o[0],c[0],o[1],a[1],...d]}def(t,e){let n=new Set,s=Ys[e],r={};for(let a of["EDGE","DT","LB","CB","S"])r[a]=this.pick(t,a,s.filter(o=>o===a).length,n);return r.EDGE&&r.EDGE,s.map(a=>r[a].shift())}eff(t){let e=this.t[t].tac.roles;return n=>{let s=e[n.id]??0;return(Li[n.pos][s]||Li[n.pos][0])[1]}}aiOff(){let t=this.poss,e=this.t[t].tac,n=this.rng,s=this.sc[t]-this.sc[1-t],r=this.q>=4&&this.clk<420,a=(this.q===2||this.q>=4)&&this.clk<120,o=fn[e.os];if((this.q===4||this.q===5)&&this.clk<12&&s<0&&s<-3&&this.x<62||this.q===2&&this.clk<7&&this.x>30&&this.x<55)return{p:Ss["Hail Mary"]};let c=e.ps;this.dn===1?c-=6:this.dn===2?c+=this.tg>7?9:this.tg<4?-9:0:c=this.tg>6?93:this.tg>3?85:this.tg>1.5?58:26,this.x>97&&(c=Math.min(c,this.env.f3==null?46:52)),r&&s>0&&(c-=Math.min(45,(420-this.clk)/420*28+s*1.6)),r&&s<0&&(c+=Math.min(40,-s*2+10)),a&&s<=0&&this.x<90&&(c=Math.max(c,90)),this.q===4&&s>13&&(c-=20),this.q===4&&s<-13&&(c+=20),e.gun==null&&(e.gun=50);let l=this.pick(t,"QB",1,new Set)[0],h=(tn(l)[1]||0)/10+(e.roles[l.id]===3?1.2:0);if(this.dn<4&&!a&&n.r()<Math.min(.2,Math.max(0,h-.55)/66))return{p:Ss[n.r()<.65?"QB power":"QB draw"],flip:n.r()<.5};{let m=e.script,b=this.scr??=[0,0];if(m&&b[t]<m.length&&this.dn<3&&!a&&!(this.x>92))return{p:m[b[t]++],flip:n.r()<.5}}e.rz!=null&&this.x>87&&this.dn<4&&(c=c*.35+(e.rz-(this.dn===1?4:0))*.65);let d=n.r()*100<c,u=this.tg<=1.5,f=qn.map((m,b)=>{if(m.n==="Hail Mary"||m.k==="pass"!==d)return[b,0];let g=(o.f[m.f]||.25)*(un[m.f].gun?e.gun:100-e.gun)/50;if(m.style==="qb"||m.style==="qbdraw")return[b,0];if(m.f==="Goal line"?g=u||this.x>96?6:0:this.x>97&&m.t==="deep"&&(g=0),m.k==="pass"){let p={quick:18,short:32,medium:58,deep:88,screen:30}[m.t];g*=Math.exp(-Math.pow((p-e.dp-(this.tg>9&&this.dn>1?14:0)+(this.tg<4?16:0))/30,2)),m.t==="screen"&&(g*=.75),m.pa&&(g*=this.dn<3&&!a?1.3:.1),100-this.x<16&&m.t==="deep"&&(g*=.2),this.dn>=3&&this.tg>12&&(g*=m.t==="deep"||m.t==="medium"?1.6:.4)}else m.style==="read"&&(g*=h>1.2?1.6:.12),m.style==="sneak"&&(g=this.tg<=1.2?5:0),m.style==="draw"&&(g*=this.tg>7?1.4:.4),u&&m.t==="out"&&(g*=.4);return e.fav&&e.fav[b]&&(g=(g+.6)*2.6),g*=Math.pow(.6,this.last[t].filter(p=>p===b).length),[b,g]});for(let[m,b]of(e.book||[]).entries())b.k==="pass"===d&&!b.off&&f.push([1e3+m,(e.fav&&e.fav[1e3+m]?7:2.2)*Math.pow(.5,this.last[t].filter(g=>g===1e3+m).length)]);return{p:n.w(f,m=>m[1])[0],flip:n.r()<.5}}aiDef(t){let e=1-this.poss,n=this.t[e].tac,s=this.rng,r=Gl(t||"Spread"),a=zn[n.ds].fr,o=r==="22"?"Goal line":r==="11"?"Nickel":a==="Nickel"?"4-3":a;r==="11"&&this.dn>=3&&this.tg>6&&(o="Dime"),this.x>97&&(o=r==="11"?"4-3":"Goal line");let c=n.man+(this.tg<4?15:0)-(this.tg>12?15:0),l=s.r()*100<c?s.r()<.68?"Cover 1":s.r()<.7?"2-Man":"Cover 0":zn[n.ds].t2&&s.r()<.6?"Tampa 2":s.pick(["Cover 3","Cover 3","Cover 2","Cover 4"]),h=n.bl+(this.dn===3&&this.tg>4?10:0),d=s.r()*100<h?s.w([["Linebacker",5],["Nickel",2],["Safety",2],["All out",n.bl>45?1.5:.4]],u=>u[1])[0]:"None";return{front:o,cov:o==="Goal line"?s.r()<.5?"Cover 1":"Cover 3":l,blitz:d,press:n.pr/100*(s.r()<.8?1.2:.5)}}sys(t,e,n,s){let r=this.t[s?e:t].tac.q,a=this.env,o=n==="pass",c=this.x>77?1:this.dn===3?.6:0,l=0;return s||(a.f3==null?l=(a.fin||0)*c+(r?r[4]*c:0):l=this.x>77?(o?a.fnp:a.fnr)+(r&&r[o?6:7]||0):(this.dn===3?a.f3+(r?r[4]:0):0)+(this.x>45&&a.mid||0)),l+=this.ctx(s?e:t,n,s,c),r&&(l+=s?r[o?2:3]+r[5]*c:r[o?0:1]),l}ctx(t,e,n,s){let r=this.t[t].tac,a=r.prep,o=n?r.fd||0:r.fo||0;return a&&(o+=-.88+.6*((n?e==="pass"?a.spass:a.srun:e==="pass"?a.pass:a.run)||0)+.28*(a.film||0),this.x>79&&(o+=.75*(a.red||0)),this.dn===3&&(o+=.75*(a.third||0))),o}play(t,e){return e>=1e3?this.t[t].tac.book?.[e-1e3]||qn[0]:qn[e]}opp(t,e){let n=this.t[t].tac,s=n.opp;return s?{dbl:s.dbl&&e.k==="pass"&&this.rng.r()<.7,shadow:s.shadow,spy:s.spy}:{dbl:e.k==="pass"&&this.rng.r()<.12}}four(){let t=this.poss,e=this.tg,n=this.x,s=this.sc[t]-this.sc[1-t],r=this.t[t].tac.ag/100,a=this.q>=4&&this.clk<200,o=100-n+17,c=this.y<2010?52:55;if(a&&s<0){if(s>=-3&&o<=c+2)return"fg";if(s<-3||o>c+2)return this.clk<130||e<4?"go":"punt"}return this.q===2&&this.clk<15&&o<=c+4?"fg":n>50&&e<=1+r*2.6&&this.rng.r()<.25+r&&!(s>=0&&s<=3&&a)?"go":o<=c?"fg":n>60&&e<4+r*3||n>40&&e<1.3&&this.rng.r()<r*.6?"go":"punt"}need(){return this.over?null:this.mode==="ko"?{k:"ko",i:this.koBy}:this.mode==="pat"?{k:"pat",i:this.poss}:{k:this.dn===4?"4th":"play",i:this.poss}}sub(t,e){for(let n of e)n.e=Math.max(35,n.e-(n.pos==="QB"||n.pos[0]==="O"||n.pos==="C"?.12:["RB","EDGE","DT"].includes(n.pos)?2.1:.42)*(1.5-dn(n).sta/160)*(this.t[t].tac.tp>70?1.2:1));for(let n of this.t[t].pl)n.e<100&&(n.e=Math.min(100,n.e+(e.includes(n)?.08:.85)))}say(t,e){let n={q:this.q,c:Math.max(0,Math.round(this.clk)),k:t,i:this.poss,s:[...this.sc],...e};return this.log.push(n),n}score(t,e){this.sc[t]+=e,this.lines[t][Math.min(this.q-1,4)]=(this.lines[t][Math.min(this.q-1,4)]||0)+e}flipB(t){this.poss=1-this.poss,this.x=at(t,1,99),this.dn=1,this.tg=Math.min(10,100-this.x),this.ts[this.poss].dr++,this.runClk=!1,this.otP[this.poss]++}tick(t){this.clk-=t,this.ts[this.poss].top+=t}periodEnd(){if(this.clk>0||this.mode==="pat")return;let t=this.q;if(t<4){if(this.q++,this.clk=900,this.runClk=!1,t===2){this.half=!0,this.poss=1-this.rec1,this.koBy=this.rec1,this.mode="ko",this.to=[3,3];for(let e of this.t)e.pl.forEach(n=>n.e=Math.min(100,n.e+18))}return}if(this.sc[0]!==this.sc[1]||t>=5&&!this.po){this.over=!0;return}if(this.q++,this.clk=this.po||this.y<2017?900:600,this.to=[2,2],t===4||t%2===0){let e=this.rng.r()<.5?0:1;this.koBy=1-e,this.poss=e,this.mode="ko",this.otP=[0,0]}}otCheck(t){if(this.q<5||this.over||this.sc[0]===this.sc[1])return;let e=this.po&&this.y>=2022||this.y>=2025;if(t==="saf"||t==="dtd"||this.otP[0]&&this.otP[1]&&this.otDone){this.over=!0;return}let n=this.otP[0]+this.otP[1]<=1;if(this.y<2010||this.y<2012&&!this.po){this.over=!0;return}if(t==="td"&&!e){this.over=!0;return}n||(this.over=!0)}step(t,e){let n=this.mode==="play"&&this.q<5?this.shot():null,s=this.step0(t,e);if(this.rv=null,n&&s.r&&this.close(n,s),this.rv&&!this.hold){let r=this.settle();r&&(s.rev=r)}return s}shot(){let t=this.poss,e=this.ts[t];return{i:t,x:this.x,dn:this.dn,tg:this.tg,q:this.q}}close(t,e){let n=e.log,s=e.r,r=this.rng,a=t.i,o=1-a;if(this.q!==t.q||this.over||!n.dn||n.fake)return;let c,l=a,h,d=t.tg-(s.x-t.x),u=s.thrown?Math.round(s.thrown.air):0;if(n.k==="inc"&&s.target&&!n.away&&u>=3&&u<42&&t.x+u<99?r.r()<.024&&(c="inc",h=r.r()<.42):n.lost&&(n.k==="run"||n.k==="pass")&&!n.td&&s.x>1&&s.x<99?r.r()<.35&&(c="fum",h=r.r()<.36):n.k==="pass"&&!n.td&&!n.fum&&n.yd>=4&&t.dn<4&&!n.saf&&!n.rough?r.r()<.014&&(c="catch",l=o,h=r.r()<.42):(n.k==="run"||n.k==="pass")&&t.dn>=3&&!n.td&&!n.fum&&!n.rough&&!n.fd&&d>0&&d<.9&&r.r()<.4&&(c="spot",h=r.r()<.3),!c)return;let f=h?.46+r.r()*.54:r.r()*.62;this.rv={k:c,side:l,w:h,v:f,s:t,o:e,air:u,auto:(t.q===2||t.q===4)&&this.clk<=120||c==="fum"&&this.y>=2012}}canCh(t){return this.to[t]>0&&this.ch[t]<(this.chw[t]>=2?3:2)}settle(t){let e=this.rv;if(!e||(this.rv=null,!e.auto&&!(t??e.v>.5)||!e.auto&&!this.canCh(e.side)))return null;let n=1-e.side;return e.auto||(this.ch[e.side]++,e.w?this.chw[e.side]++:this.to[e.side]--),e.w&&this.redo(e),this.say("rev",{i:e.s.i,rk:e.k,side:e.side,up:e.w?1:0,auto:e.auto?1:0})}redo(t){let{s:e,o:n,k:s}=t,r=n.log,a=n.r,o=e.i,c=1-o,l=this.ts[o],h=r.p;this.poss!==o&&(this.ts[this.poss].dr--,this.otP[this.poss]--),this.poss=o,this.mode="play",this.runClk=!1;let d=(u,f)=>{u=at(u,1,99),this.tg=e.tg-(u-e.x),this.x=u,f||this.tg<=.05?(this.dn=1,this.tg=Math.min(10,100-u),l.fd++,e.dn===3&&l.td3[0]++,r.fd=1,r.tod=0):(this.dn=e.dn+1,this.dn>4&&(r.tod=1,this.flipB(100-u)))};if(s==="inc"){let u=t.air;this.stat(o,h,"pc"),this.stat(o,h,"py",u),this.stat(o,a.target,"rc"),this.stat(o,a.target,"rey",u),l.py+=u,l.yd+=u,Object.assign(r,{k:"pass",yd:u,yac:0,d:null,drop:0}),d(e.x+u)}else if(s==="catch"){let u=r.yd;this.stat(o,r.p,"pc",-1),this.stat(o,r.p,"py",-u),this.stat(o,r.w,"rc",-1),this.stat(o,r.w,"rey",-u),a.tackler&&this.stat(c,a.tackler,"tk",a.ast?-.5:-1),a.ast&&this.stat(c,a.ast,"tk",-.5),l.py-=u,l.yd-=u,r.fd&&(l.fd--,e.dn===3&&l.td3[0]--),Object.assign(r,{k:"inc",yd:0,fd:0,d:null}),this.x=e.x,this.tg=e.tg,this.dn=e.dn+1}else s==="fum"?(this.stat(o,r.fum,"fum",-1),r.ff&&this.stat(c,r.ff,"ff",-1),l.to--,r.fum=null,r.lost=0,e.dn===3&&l.td3[1]++,d(a.x)):d(e.x+e.tg+.01,1)}timeout(t){return this.to[t]<1?0:(this.to[t]--,this.lag=0,this.runClk=!1,1)}osOK(t){let e=this.sc[t]-this.sc[1-t];return!this.free&&(this.y<2024||e<0&&(this.y>2024||this.q>=4))}aiOns(){let t=this.koBy,e=this.sc[t]-this.sc[1-t];return this.pre||!this.osOK(t)?0:this.q===4&&e<0&&e>=-17&&(this.clk<125||e<=-9&&this.clk<230)?this.rng.r()<.88:this.rng.r()<.004}onside(){let t=this.rng,e=this.koBy,n=1-e,s=new Set,r=new Set,a=this.pick(e,"K",1,s)[0],o=this.sc[e]-this.sc[n],c=this.q>=4&&o<0,l=(f,m,b)=>{let g=this.t[f].pl.filter(p=>ci(p)&&!m.has(p)&&["LB","S","CB","WR","RB","TE","FB"].includes(p.pos)).sort((p,x)=>p.o-x.o);return g.slice(-22,-22+b).concat(g).slice(0,b)},h=this.y<2011?30:35,d=Jd({kick:[a,...l(e,s,10)],ret:l(n,r,11),x0:h,rng:t,p:c?this.y>=2018?.09:.19:.46});this.tick(Math.min(4,this.clk)),this.mode="play",this.dn=1,this.runClk=!1,this.by=26.6,this.poss=d.won?e:n,this.x=at(d.won?d.spot:100-d.spot,1,99),this.tg=Math.min(10,100-this.x),this.ts[this.poss].dr++,this.otP[this.poss]++;let u=this.say("ons",{i:e,kp:a,won:d.won?1:0,p:d.by});return this.otAfter(),this.periodEnd(),{r:d,log:u}}step0(t,e){this.lag&&(this.mode==="play"&&t?.go!=="spike"&&this.tick(Math.min(this.lag,Math.max(0,this.clk-1))),this.lag=0);let n=this.rng;this.n++,this.half=!1;let s=this.poss,r=1-s;for(let V of[0,1])this.shT[V]>0&&--this.shT[V]===0&&(this.shout[V]=0);if(this.mode==="ko")return(t?t.go==="onside"&&this.osOK(this.koBy):this.aiOns())?this.onside():this.kick("ko");if(this.mode==="pat")return this.pat(t,e);let a=t;if(this.dn===4&&!(a&&(a.go||a.p!=null))){let V=this.four();V!=="go"&&(a={go:V}),V!=="go"&&this.q<4&&!this.pre&&this.tg<=5&&this.x>32&&this.x<90&&n.r()<.016&&(a={go:(V==="punt"?"fp":"ff")+(n.r()<.6?"r":"p")})}if(a?.go==="spike"&&this.dn<4){let V=this.off(s,"Spread")[0];this.stat(s,V,"pa"),this.ts[s].pl++,this.tick(Math.min(1,this.clk)),this.runClk=!1,this.dn++;let ot=this.say("spike",{p:V});return this.periodEnd(),{log:ot}}let o="";if(/^f[pf][rp]$/.test(a?.go||"")&&(o=a.go,a={p:Ss[o[2]==="r"?"Draw":"Slant flat"]}),a?.go==="punt")return this.kick("punt");if(a?.go==="fg")return this.fg(!1);let c=this.sc[s]-this.sc[r];if((!t&&this.q===4&&c>0&&this.clk<(3-this.dn+1)*40-this.to[r]*38||t?.go==="kneel")&&this.dn<4){let V=this.off(s,"Singleback")[0];this.stat(s,V,"ra"),this.stat(s,V,"ry",-1),this.tick(Math.min(this.clk,this.to[r]>0?(this.to[r]--,3):41)),this.dn++,this.tg+=1,this.x=Math.max(1,this.x-1);let ot=this.say("kneel",{p:V});return this.periodEnd(),{log:ot}}(this.qb===void 0||this.qbT!==s)&&(this.qb=this.pick(s,"QB",1,new Set)[0],this.qbT=s),(!a||a.p==null)&&(a=this.aiOff());let l=this.play(s,a.p),h=o?{front:"Nickel",cov:"Cover 4",blitz:"None",press:0}:e||this.aiDef(l.f);if(n.r()<.0235){let V=n.w([["False start",.0116,1],["Delay of game",.0022,1],["Illegal formation",.0022,1],["Illegal motion",.001,1],["Offside",.0045,0],["Neutral zone infraction",.0015,0],["Too many men on the field",5e-4,0]],bt=>bt[1]),ot=!!V[2],xt=ot?this.off(s,l.f):this.def(r,h.front),Tt=V[0]==="Delay of game"?xt[0]:ot?xt[V[0]==="Illegal motion"?n.i(6,9):n.i(1,5)]:xt[n.i(0,3)];return ot?(this.x=Math.max(1,this.x-Math.min(5,this.x/2)),this.tg+=5):(this.x=Math.min(99,this.x+Math.min(5,(100-this.x)/2)),this.tg-=5,this.tg<=0&&(this.dn=1,this.tg=Math.min(10,100-this.x),this.ts[s].fd++)),this.ts[ot?s:r].pen++,this.ts[ot?s:r].py2+=5,this.runClk=!1,{log:this.say("pen",{p:Tt,who:ot?s:r,t:V[0]})}}this.kind=l.k;let u=this.off(s,l.f),f=this.def(r,h.front);if(this.kind="",o){if(o[2]==="p"){let V=this.pick(s,"P",1,new Set)[0];V.pos==="P"&&(u[0]={...V,pos:"QB",o:60,sty:null,tn:[0,0,0]})}this.fkb=(V=>7-5*this.fk[s]-(this.tg<=2&&this.x>50?3:0))(),this.fk[s]++}else this.fkb=0;if(l.k==="pass"){let V=[6,7,8].filter(xt=>u[xt]&&u[xt].pos==="WR"),ot=xt=>{let Tt=is[l.r[xt-6]];return Tt?Math.min(30,Tt.w[Tt.w.length-1][0]):-5};if(n.r()<.62){let xt=V.map(bt=>u[bt]).sort((bt,Vt)=>tn(Vt)[2]-tn(bt)[2]);[...V].sort((bt,Vt)=>ot(Vt)-ot(bt)).forEach((bt,Vt)=>u[bt]=xt[Vt])}else if(V.length>1){let xt=n.pick(V),Tt=n.pick(V);[u[xt],u[Tt]]=[u[Tt],u[xt]]}}let m=this.last[s].filter(V=>V===a.p).length;this.last[s].push(a.p),this.last[s].length>14&&this.last[s].shift();let b=this.t[s].tac,g=this.mod[s]+this.shout[s]+this.fkb,p=this.mod[r]+this.shout[r]+m*1.3,x=this.eff(s),_=this.eff(r),T=new Set(u),A=this.x,w=this.tg,y=this.dn,v=da({off:u,def:f,play:{...l,flip:a.flip},dc:h,x0:this.x,by:this.by,rng:n,ot:{deep:(b.dp-50)/50,risk:this.q===4&&this.sc[s]-this.sc[r]<-7?.5:0,quick:0},eff:V=>T.has(V)?x(V):_(V),om:g+this.sys(s,r,l.k,0)+(a.p>=1e3?((l.fm??25)-62)*.045:0),feat:b.feat,dm:p+this.sys(s,r,l.k,1),env:this.env,fw:this.fw,opp:this.opp(r,l),fast:this.fast,wet:this.wet,wind:this.wind,down:this.dn,togo:this.tg});for(let V of u)this.stat(s,V,"snp");for(let V of f)this.stat(r,V,"snp");this.sub(s,u),this.sub(r,f),this.by=v.by;let I=this.ts[s];I.pl++;let S=n.r(),P=null;S<.022&&v.end!=="sack"&&(v.yds>3||v.td)?P={t:"Holding",who:s,p:u[n.i(1,5)]}:v.thrown&&v.end==="inc"&&v.thrown.air>6&&S<.075?P={t:"Pass interference",who:r,p:f[n.i(f.length-4,f.length-1)],spot:Math.min(99,A+v.thrown.air)}:v.pass&&S>.985?P={t:"Roughing the passer",who:r,p:f[0],add:15}:v.away&&v.pressure&&S>.87?P={t:"Intentional grounding",who:s,p:u[0],gr:1}:(v.end==="inc"||v.end==="sack")&&S>.9&&S<.926?P={t:S<.916?"Defensive holding":"Illegal contact",who:r,p:f[n.i(f.length-5,f.length-1)],spot:Math.min(99,A+Math.min(5,(100-A)/2))}:v.pass&&v.thrown?.air>7&&!v.td&&S>.9&&S<.909?P={t:"Offensive pass interference",who:s,p:v.car}:v.tackler&&!v.td&&!v.fum&&S>.978&&S<.984&&(P={t:n.pick(this.y>=2005?["Face mask","Unnecessary roughness","Unnecessary roughness","Horse-collar tackle"]:["Face mask","Unnecessary roughness"]),who:r,p:v.tackler,add:15});let O=P&&!P.add;if(P&&this.ts[P.who].pen++,O){let V;P.who===s?(V=Math.min(10,this.x/2),this.x-=V,this.tg+=V,P.gr&&(this.stat(s,u[0],"pa"),this.dn++)):(V=P.spot-A,this.x=P.spot,this.dn=1,this.tg=Math.min(10,100-this.x),I.fd++),this.ts[P.who].py2+=V,this.tick(v.t),this.runClk=!1;let ot=this.say("flag",{f:P.t,p:P.p,who:P.who,yd:Math.round(V),af:P.spot?1:0,ld:P.gr?1:0});return this.dn>4&&(ot.tod=1,this.flipB(100-this.x),this.otAfter()),this.periodEnd(),{r:v,log:ot}}let N=Math.round(v.yds),D=u[0],X=v.ev.filter(V=>V[1]==="beat").map(V=>v.tape.players[V[3]].id),$={fake:o?o[1]==="p"?"punt":"field goal":0,air:v.thrown&&!v.away?v.thrown.air:null,ty:v.thrown?v.thrown.ty-v.by0:null,bt:X,gp:l.k==="run"?(l.gap||0)*(a.flip?-1:1):null,pl:l.n,yd:N,x:Math.round(A),dn:y,tg:Math.round(w),dc:h,miss:v.ev.filter(V=>V[1]==="miss").length},K=at(v.x,0,100),H=v.end,B=u.slice(1,6),tt=!1,pt=!1,wt=()=>{pt=!0,this.score(s,6),this.mode="pat",this.tdq=1};if(H==="sack"){this.stat(s,D,"sk"),this.stat(r,v.sack,"sck"),this.stat(r,v.sack,"tk"),this.rate(r,v.sack,.55),this.rate(s,D,-.12),I.sk++,I.py+=N,I.yd+=N;let V=[...v.ev].reverse().find(ot=>ot[1]==="beat");V&&this.rate(s,v.tape.players[V[3]],-.35),$.k="sack",$.p=D,$.d=v.sack}else if(v.int)this.stat(s,D,"pa"),this.stat(s,D,"pi"),this.stat(s,v.target,"tg"),this.stat(r,v.int,"int"),this.rate(r,v.int,.95),this.rate(s,D,-.6),I.to++,$.k="int",$.p=D,$.d=v.int,$.w=v.target,v.itd&&(pt=!0,$.td=1);else if(H==="inc")this.stat(s,D,"pa"),v.target&&this.stat(s,v.target,"tg"),v.pd&&(this.stat(r,v.pd,"pd"),this.rate(r,v.pd,.22)),v.drop&&this.rate(s,v.target,-.2),this.rate(s,D,-.05),tt=!0,$.k="inc",$.p=D,$.w=v.target,$.d=v.pd,$.drop=v.drop,$.away=v.away;else{let V=v.car;if(v.pass)this.stat(s,D,"pa"),this.stat(s,D,"pc"),this.stat(s,D,"py",N),this.stat(s,V,"tg"),this.stat(s,V,"rc"),this.stat(s,V,"rey",N),I.py+=N,this.rate(s,D,.02+N*.012+(v.td?.35:0)),this.rate(s,V,.05+N*.02+(v.td?.5:0)),v.td&&(this.stat(s,D,"ptd"),this.stat(s,V,"retd")),$.k="pass",$.p=D,$.w=V,$.yac=Math.round(v.yac);else{this.stat(s,V,"ra"),this.stat(s,V,"ry",N),I.ry+=N,v.td&&this.stat(s,V,"rtd"),this.rate(s,V,(N-3.6)*.035+(v.td?.4:0));for(let ot of B)this.rate(s,ot,(N-3.5)*.012);$.k="run",$.p=V,$.scr=v.scr,N<=0&&v.tackler&&this.rate(r,v.tackler,.2)}I.yd+=N,v.tackler&&(this.stat(r,v.tackler,"tk",v.ast?.5:1),this.rate(r,v.tackler,N<4?.09:.02),v.ast&&this.stat(r,v.ast,"tk",.5),$.d=v.tackler),tt=v.oob&&(this.clk<120&&this.q===2||this.clk<300&&this.q>=4)}if(v.thrown&&!v.pressure)for(let V of B)this.rate(s,V,.018);if(this.tick(v.t),this.runClk=!tt,this.po,n.r()<.0105){let V=n.pick([...u.slice(1),...f,D]),ot=T.has(V)?s:r,xt=n.r()<.45?0:n.r()<.6?n.i(1,3):n.r()<.75?n.i(3,8):n.i(9,20);V.inj=xt+1,V.injN=n.pick(["Hamstring","Ankle sprain","Knee sprain","Concussion","Shoulder","Groin","Calf","Ribs"]),this.inj.push([ot,V,xt]),$.inj=[V,xt]}if(v.fum&&!v.td&&!pt&&(this.stat(s,v.fum,"fum"),this.rate(s,v.fum,-.5),v.ff&&(this.stat(r,v.ff,"ff"),this.rate(r,v.ff,.5)),$.fum=v.fum,$.lost=v.flost,$.ff=v.ff),v.saf&&!v.itd){$.saf=1,this.score(r,2),this.koBy=s,this.poss=r,this.mode="ko",this.free=1;let V=this.say($.k,$);return this.otCheck("saf"),this.periodEnd(),{r:v,log:V}}if(v.itd){this.poss=r,this.score(r,6),this.mode="pat";let V=this.say($.k,{...$,i:s});return this.otCheck("dtd"),{r:v,log:V}}if(v.int){let V=this.say($.k,$);return this.flipB(100-v.x),v.x>=100&&(this.x=20,this.tg=10),this.otAfter(),this.periodEnd(),{r:v,log:V}}if(v.td){$.td=1,I.fd++,wt();let V=this.say($.k,$);return this.q>=5&&this.y<2025&&this.otCheck("td"),{r:v,log:V}}if($.lost){I.to++;let V=this.say($.k,$);return this.flipB(100-K),this.otAfter(),this.periodEnd(),{r:v,log:V}}this.x=at(K,1,99),this.tg=w-(this.x-A),y===3&&(I.td3[1]++,this.tg<=0&&I.td3[0]++),P?.add&&(this.x=Math.min(99,this.x+Math.min(15,(100-this.x)/2)),this.tg=0,this.ts[r].py2+=15,$.rough=P.t),this.tg<=.05?(this.dn=1,this.tg=Math.min(10,100-this.x),I.fd++,$.fd=1):this.dn++;let Ot=this.say($.k,$);return this.dn>4?(Ot.tod=1,this.flipB(100-this.x),this.otAfter()):this.between(),this.periodEnd(),{r:v,log:Ot}}between(){let t=this.poss,e=1-t;if(!this.runClk)return;let n=this.sc[t]-this.sc[e],s=this.q===2||this.q>=4;if((this.q===2||this.q===4)&&this.clk<=120&&!this["w"+this.q]){this["w"+this.q]=1;return}let a=43-this.t[t].tac.tp*.12+(this.env.clk||0)+this.rng.r()*4;(s&&this.clk<130&&n<=0||this.q>=4&&n<-8&&this.clk<480)&&(a=this.clk<130?12:17),this.q>=4&&n>0&&this.clk<360&&(a=38);let o=this.man[t];if(o&&a<=17&&(this.lag=a-7,a=7),s&&this.clk<115){if(!o&&n<=0&&n>=-16&&this.to[t]>0&&this.clk>3&&(this.x>40||this.q===4)){this.to[t]--,this.runClk=!1;return}if(n>0&&n<=8&&this.q===4&&this.to[e]>0){this.to[e]--,this.lag=0,this.runClk=!1;return}}let c=this.clk;this.tick(Math.min(a,this.clk)),c>120&&this.clk<120&&(this.q===2||this.q===4)&&!this["w"+this.q]&&(this["w"+this.q]=1,this.clk=120)}otAfter(){this.q<5||this.over||this.sc[0]!==this.sc[1]&&this.otP[0]&&this.otP[1]&&(this.over=!0)}kick(t){let e=this.rng,n=t==="ko",s=n?this.koBy:this.poss,r=1-s,a=new Set,o=new Set,c=this.pick(s,n?"K":"P",1,a)[0],l=(p,x,_)=>{let T=this.t[p].pl.filter(A=>ci(A)&&!x.has(A)&&["LB","S","CB","WR","RB","TE","FB"].includes(A.pos)).sort((A,w)=>A.o-w.o);return T.slice(-22,-22+_).concat(T).slice(0,_)},h=this.t[r].pl.filter(p=>ci(p)&&["WR","RB","CB"].includes(p.pos)).map(p=>[p,dn(p).spd+dn(p).elu*.6-(p.o>84?30:0)]).sort((p,x)=>x[1]-p[1])[0][0];o.add(h);let d=this.y>=2024?this.y>=2025?35:30:this.y>=2016?25:20,u=n?this.free?20:this.y<2011?30:35:this.x,f=Kd({type:t,kick:[c,...l(s,a,10)],ret:[h,...l(r,o,10)],x0:u,tb:n?100-d:80,rng:e,wind:this.wind,fast:this.fast});this.free=0,this.poss=r;let m={kp:c,rr:h,dist:Math.round(f.dist),ret:f.ret==null?null:Math.round(f.ret),tb:f.end.tb,fair:f.end.fair,blk:f.blk,k:t,i:s};n||(this.stat(s,c,"pn"),this.stat(s,c,"pny",f.dist),this.rate(s,c,(f.dist-(f.ret||0)-41)*.03));let b=100-f.spot;f.ret>=9&&!f.end.td&&e.r()<.085&&(m.ib=1,this.ts[r].pen++,this.ts[r].py2+=10,b=Math.max(b/2,b-10)),this.clk-=n&&f.end.tb?0:f.t,this.mode="play",this.dn=1,this.runClk=!1,this.by=26.6,this.x=at(b,1,99),this.tg=Math.min(10,100-this.x),this.ts[r].dr++,this.otP[r]++,f.end.td&&(m.td=1,this.score(r,6),this.mode="pat",this.rate(r,h,1.5));let g=this.say(t,m);return f.end.td?this.otCheck("dtd"):this.otAfter(),this.periodEnd(),{r:f,log:g}}fg(t){let e=this.poss,n=new Set,s=this.pick(e,"K",1,n)[0],r=t?this.y<2015?98:85:this.x,a=Zd({k:s,off:this.off(e,"Singleback"),def:this.def(1-e,"4-3"),x0:r,rng:this.rng,wind:this.wind,wet:this.wet,y:this.y,pat:t});if(t)return this.stat(e,s,"xpa"),a.good?(this.stat(e,s,"xpm"),this.score(e,1)):this.rate(e,s,-.5),{r:a,log:this.say("xp",{kp:s,good:a.good})};if(this.stat(e,s,"fga"),this.rate(e,s,a.good?a.d>45?.8:.4:-.8),this.tick(4),this.runClk=!1,a.good){this.stat(e,s,"fgm"),this.score(e,3);let c=this.say("fg",{kp:s,good:1,d:Math.round(a.d)});return this.koBy=e,this.mode="ko",this.otCheck("fg"),this.periodEnd(),{r:a,log:c}}let o=this.say("fg",{kp:s,good:0,d:Math.round(a.d),blk:a.blk});return this.flipB(Math.max(20,100-this.x+7)),this.otAfter(),this.periodEnd(),{r:a,log:o}}two(){let t=this.sc[this.poss]-this.sc[1-this.poss];return(this.q===4||this.q===2&&0)&&this.clk<600&&[-2,-5,-10,1,5,-13,-16].includes(t)}pat(t,e){let n=this.poss;if(this.q>=5&&this.sc[0]!==this.sc[1]&&this.y<2025)return this.over=!0,{log:this.say("note",{t:"Game over"})};let s;if(t?.go==="2"||t?.p!=null||!t&&this.two()){let r=[this.x,this.dn,this.tg,this.clk];this.x=98,this.dn=4,this.tg=2;let a=t?.p!=null?t:this.aiOff(),o=this.play(n,a.p),c=this.off(n,o.f),l=this.def(1-n,"4-3"),h=new Set(c),d=this.eff(n),u=this.eff(1-n),f=da({off:c,def:l,play:{...o,flip:a.flip},dc:e||this.aiDef(o.f),x0:98,by:26.6,rng:this.rng,ot:{},eff:m=>h.has(m)?d(m):u(m),om:this.mod[n]+this.shout[n],dm:this.mod[1-n]+this.shout[1-n],wet:this.wet,wind:this.wind,down:4,togo:2});f.td&&this.score(n,2),s={r:f,log:this.say("2pt",{good:!!f.td,p:c[0]})}}else s=this.fg(!0);return this.koBy=n,this.poss=1-n,this.mode="ko",this.q>=5&&this.otAfter(),this.periodEnd(),s}doShout(t,e){let n=this.sc[t]-this.sc[1-t],s=this.rng,r={Encourage:n<=0?1:.4,"Demand more":n<0?.8:n>10?.2:.5,Praise:n>0?1:-.4,"Calm down":n<0&&this.q>=3?.8:this.q>=4&&n>0?.7:.1,"Fire up":this.q===1||this.q===4?.8:.4,Focus:n>7?.9:.3,Berate:n<-10?.5:-.7}[e]??0,a=this.shUsed[t][e]=(this.shUsed[t][e]||0)+1,o=(r*2.4+s.n()*.8)/Math.sqrt(a);return this.shout[t]=at(o,-2.5,3),this.shT[t]=14,this.shout[t]}run(){for(this.fast=1;!this.over&&this.n<400;)this.step();return this}best(){let t=null,e=-1;for(let n of[0,1])for(let[s,r]of this.st[n])r[z.rt]>e&&(e=r[z.rt],t=[n,s]);return t}};var di={ARI:["Arizona","Cardinals","#97233f","#f2c14e"],ATL:["Atlanta","Falcons","#a71930","#c9ced1"],BAL:["Baltimore","Ravens","#3b2a86","#c9a227"],BUF:["Buffalo","Bills","#00418f","#d8283a"],CAR:["Carolina","Panthers","#0085ca","#c3c9cd"],CHI:["Chicago","Bears","#1c2c52","#e0632b"],CIN:["Cincinnati","Bengals","#e8501e","#1a1a1a"],CLE:["Cleveland","Browns","#5a2d12","#ff5a1f"],DAL:["Dallas","Cowboys","#14396d","#b9c2ca"],DEN:["Denver","Broncos","#f0531c","#0c2a50"],DET:["Detroit","Lions","#0077b6","#b9c2ca"],GB:["Green Bay","Packers","#1f4a38","#ffb81c"],HOU:["Houston","Texans","#0b2545","#c8283c"],IND:["Indianapolis","Colts","#0f3f8c","#e8edf2"],JAX:["Jacksonville","Jaguars","#006d7c","#d6a532"],KC:["Kansas City","Chiefs","#d11f38","#ffbf2b"],LV:["Las Vegas","Raiders","#262a2e","#b5bcc1"],LAC:["Los Angeles","Chargers","#0a80c4","#ffc421"],LA:["Los Angeles","Rams","#14409a","#ffd000"],MIA:["Miami","Dolphins","#008e97","#fb6a1c"],MIN:["Minnesota","Vikings","#53308f","#ffc62f"],NE:["New England","Patriots","#12284b","#c8203a"],NO:["New Orleans","Saints","#2a2620","#d3bc8d"],NYG:["New York","Giants","#143a8a","#c02032"],NYJ:["New York","Jets","#17603f","#eef2f0"],PHI:["Philadelphia","Eagles","#06505a","#aab4b8"],PIT:["Pittsburgh","Steelers","#23272b","#ffb612"],SF:["San Francisco","49ers","#b01818","#b99a5b"],SEA:["Seattle","Seahawks","#10294f","#6fc22e"],TB:["Tampa Bay","Buccaneers","#c81324","#3c3630"],TEN:["Tennessee","Titans","#3f86d1","#12284b"],WAS:["Washington","Commanders","#5f1a22","#ffb612"]},kp={STL:"LA",SD:"LAC",OAK:"LV"},Ip=i=>kp[i]||i,Ks=(i,t)=>{let[e,n]=di[i];return i==="LA"&&t<2016&&(e="St. Louis"),i==="LAC"&&t<2017&&(e="San Diego"),i==="LV"&&t<2020&&(e="Oakland"),i==="WAS"&&(n=t<2020?"Redskins":t<2022?"Football Team":n),[e,n]},Vl=(i,t)=>i==="LA"?t<2016?"STL":"LAR":i==="LAC"&&t<2017?"SD":i==="LV"&&t<2020?"OAK":i,tu={"AFC East":["BUF","MIA","NE","NYJ"],"AFC North":["BAL","CIN","CLE","PIT"],"AFC South":["HOU","IND","JAX","TEN"],"AFC West":["DEN","KC","LV","LAC"],"NFC East":["DAL","NYG","PHI","WAS"],"NFC North":["CHI","DET","GB","MIN"],"NFC South":["ATL","CAR","NO","TB"],"NFC West":["ARI","LA","SF","SEA"]},Lp={"AFC East":["BUF","IND","MIA","NE","NYJ"],"AFC Central":["BAL","CIN","CLE","JAX","PIT","TEN"],"AFC West":["DEN","KC","LV","LAC","SEA"],"NFC East":["ARI","DAL","NYG","PHI","WAS"],"NFC Central":["CHI","DET","GB","MIN","TB"],"NFC West":["ATL","CAR","NO","LA","SF"]},vo=i=>i<2002?Lp:tu,me={h:null,buf:null,people:null,s:{}};async function eu(i,t){me.buf=i;let e=new DataView(i),n=e.getUint32(0,!0);me.h=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,n))),me.o=4+n,me.inf=t,me.people=await _o("people"),me.years=Object.keys(me.h).filter(s=>+s).map(Number)}var _o=async i=>JSON.parse(await me.inf(new Uint8Array(me.buf,me.o+me.h[i][0],me.h[i][1])));async function Ce(i){if(!me.h[i])return null;let t=Object.keys(me.s);if(!me.s[i]){t.length>2&&delete me.s[t.sort((s,r)=>Math.abs(r-i)-Math.abs(s-i))[0]];let e=await _o(i),n=0;e.ix=new Map,e.r[0].forEach((s,r)=>{n+=s,e.ix.set(n,r)}),e.t=e.t.map(Ip),me.s[i]=e}return me.s[i]}var Dp={n:0,by:1,col:2,h:3,w:4,dy:5,rd:6,pk:7,f40:8,pos:9,peak:10,pa:11},ss=(i,t)=>me.people.c[Dp[t]][i],Ts=(i,t)=>{let e=[...i];return t.forEach((n,s)=>{e[s]=(e[s]||0)+n}),e},Hl=(i,t,e,n)=>{let s=i.tac[t],[r,a,o,c,l,h]=s,d="West Coast",u=1e9;for(let g in fn){let p=fn[g],x=(p.f.Spread||0)+(p.f.Trips||0)+(p.f.Empty||0),_=Object.values(p.f).reduce((A,w)=>A+w),T=Math.abs(p.ps-r)*1.5+Math.abs(p.dp-a)*.5+Math.abs(x/_*100-l)*.35;T<u&&(u=T,d=g)}let f=hn(i.y*40+t,5),m=h?f<.55?"3-4 Pressure":"3-4 Zone":f<.22&&e<2012?"Tampa 2":f<.62?"4-3 Zone":"4-3 Man",b=fa(d,m,e);return Object.assign(b,{ps:s[7]??r,dp:at(a,8,92),tp:o,ag:at(c*.9,3,95),gun:at(l,4,97),rz:s[6],q:i.q?i.q[t]:null})},Np=i=>me.people.coll[ss(i,"col")]||"",Fp={QB:.215,WR:.12,EDGE:.14,OT:.092,CB:.092,DT:.095,S:.068,LB:.066,OG:.074,C:.056,TE:.058,RB:.052,FB:.012,K:.02,P:.013},li=(i,t)=>{let e=at((i.o-57)/40,0,1),n=i.ag>31&&i.pos!=="QB"&&i.pos[0]!=="K"?Math.max(.35,1-(i.ag-31)*.17):i.ag>36?.7:1,s=Fp[i.pos];return i.pos==="QB"&&t.y<2012&&(s=.145),Math.max(.0033,s*Math.pow(e,2.5)*n)*t.cap},pa=(i,t)=>(i?.034*Math.exp(-(i-1)/20)+.0036+.004*Math.exp(-i/70):.0032)*t.cap,Pn=i=>.0032*i.cap,Ie=i=>i.c?i.c.s+i.c.b:0,xn=i=>{let t=e=>Math.round(hn(i.id,900+e)*19+1);return{amb:t(1),pro:at(Math.round(t(2)+(i.pb||0)),1,20),loy:t(3),tmp:t(4),led:at(Math.round(hn(i.id,905)*12+(i.ag-22)*.6+(i.o-60)*.1),1,20)}},_r=i=>{let t=xn(i);return t.pro>16&&t.led>13?"Model pro":t.led>15?"Natural leader":t.tmp<5&&t.amb>14?"Volatile":t.amb>16?"Driven":t.pro<5?"Easily distracted":t.loy>16?"Loyal":t.tmp>15?"Level-headed":t.pro>13?"Professional":"Balanced"};var Qd=()=>me.people.c[0],js={oc:["Offensive coordinator","Calls better plays and lifts the offense"],dc:["Defensive coordinator","Lifts the defense"],sc:["Head scout","Learns more about prospects each week"],dev:["Development coach","Players improve faster"],phys:["Head physio","Injuries heal sooner"]},hi=class i{constructor(){this.T=[],this.P=new Map}get rng(){return this._r||(this._r=new Xs(this.seed))}t(t){return this.T.find(e=>e.ab===t)}name(t,e){let n=this.T[t],[s,r]=Ks(n.ab,this.y);return e?s+" "+r:r}ab(t){return Vl(this.T[t].ab,this.y)}roster(t){return this.T[t].pl}human(t){return this.hum.includes(t)}async create(t,e,n,s){this.v=1,this.y=t,this.hist=n,this.seed=s,this.hum=[];let r=await Ce(t);this.cap=r.cap,this.wk=1,this.phase="reg",this.inbox=[],this.news=[],this.log=[],this.hof=[],this.champs=[],this.T=r.t.map((o,c)=>({ab:o,pl:[],mor:65,coach:r.coach[c],tac:Hl(r,c,t),dead:0,dead2:0,rec:[0,0,0,0,0],streak:0,fan:60,own:65,hist:[]})),this.FA=[];let a=r.r;for(let[o,c]of r.ix){let l=this.mk(o,t);l.pos=_n[a[2][c]],l.no=a[3][c],l.o=a[4][c],l.pt=Math.max(l.o,a[5][c]),t>=2024&&l.ag<27&&(l.pt=Math.max(l.pt,at(Math.round(l.o+(27-l.ag)*3.2*hn(o,31)+(l.pk&&l.pk<40?3:0)),l.o,97))),l.sty=a[10][c],l.tn=a[11][c],r.fx&&r.fx[o]&&(l.sty=Ts(l.sty,r.fx[o])),a[13]&&a[13][c].length&&(l.car=a[13][c]),this.arch(l);let h=a[8][c];h.length&&(l.cs=[[t-1,...h]]);let d=a[6][c],u=a[7][c],f=a[1][c];if(f>=0){let m=d/1e3*this.cap,b=t-l.dy,g=at(u||(b<4?4-b:1+Math.floor(hn(o,7)*3.6)),1,6);d||(m=b<4&&l.pk?pa(l.pk,this):b<4?Pn(this):li(l,this)*.62),l.c={y:g,s:m*.72,b:m*.28},l.t=f,this.T[f].pl.push(l)}else l.t=-1,this.FA.push(l);this.P.set(o,l)}for(let o of this.T){this.fill(o);let c=o.pl.reduce((h,d)=>h+Ie(d),0),l=this.cap*(.86+hn(o.ab.charCodeAt(0),o.ab.charCodeAt(1))*.1);if(c>l){let h=Pn(this),d=(l-h*o.pl.length)/(c-h*o.pl.length);for(let u of o.pl){let f=Ie(u),m=h+(f-h)*d;u.c.s*=m/f,u.c.b*=m/f}}}this.FA=this.FA.filter(o=>o.o>54).sort((o,c)=>c.o-o.o).slice(0,260);for(let o of[...this.P.keys()])this.P.get(o).t<0&&!this.FA.includes(this.P.get(o))&&this.P.delete(o);this.picks=[];for(let o=1;o<=3;o++)this.addPicks(t+o);return this.setSched(r),await this.nextClass(),this.hum=[this.T.findIndex(o=>o.ab===e)],this.know={},this.short=[],this.focus="",this.v=2,this.env=r.env,this.staffInit(),this.initX?.(r),this.goal(),this.msg("Welcome",`You're the new head coach and general manager of the ${this.name(this.hum[0],1)}. The owner expects you to ${this.goalT}. Start by checking your game plan and depth chart.`),await this.realWeek?.(),this}mk(t,e){let n=s=>ss(t,s);return{id:t,n:n("n"),by:n("by"),ag:e-n("by"),h:n("h"),w:n("w"),dy:n("dy"),rd:n("rd"),pk:n("pk"),f40:n("f40"),pos:_n[n("pos")],o:60,pt:60,mor:62+Math.round(hn(t,8)*16),t:-1,e:100,inj:0,ar:0}}arch(t){let e=Wn[t.pos];t.ar=Math.floor(hn(t.id,77)*e.length),t.pos==="QB"&&t.f40&&(t.ar=t.f40<465?1:t.ar===1?0:t.ar),t.pos==="WR"&&t.f40&&(t.ar=t.f40<440?0:t.w<190?2:t.ar);let n=t.tn;if(n&&n.length){if(t.pos==="QB"){t.ar=n[0]>62||n[1]>18?1:(n[2]||0)>8?2:0;return}if(t.pos==="WR"){t.ar=(n[2]||0)>6?0:(n[2]||0)<-7?2:t.sty&&t.sty[3]>t.sty[0]+3?3:1;return}if(t.pos==="RB"){t.ar=(n[5]??n[1]??0)>=14?2:t.w>=218?0:1;return}if(t.pos==="TE"){t.ar=(n[4]??n[1]??0)>=17?0:(n[4]??n[1]??0)<8?1:2;return}}t.pos==="RB"&&(t.ar=t.w>222?0:t.w<205?hn(t.id,3)<.5?1:2:t.ar)}col(t){return t.id<1e6?Np(t.id):t.col||""}fill(t){let e={QB:2,RB:3,FB:0,WR:5,TE:3,OT:3,OG:3,C:2,EDGE:4,DT:4,LB:5,CB:5,S:4,K:1,P:1};for(let n in e){let s=t.pl.filter(r=>r.pos===n).length;for(;s<e[n];){let r=this.FA.findIndex(o=>o.pos===n),a;r>=0?a=this.FA.splice(r,1)[0]:a=this.gen(n,46+this.rng.i(0,8),23+this.rng.i(0,4)),a.c={y:1,s:Pn(this),b:0},a.t=this.T.indexOf(t),t.pl.push(a),this.P.set(a.id,a),s++}}}gen(t,e,n){this.gid=(this.gid||1e6)+1;let s=this.rng,r=Qd(),a=r[s.i(0,r.length-1)].split(" "),o=r[s.i(0,r.length-1)].split(" "),c={id:this.gid,n:a[0]+" "+o.slice(1).join(" "),by:this.y-n,ag:n,h:{QB:75,WR:73,CB:71,OT:78,TE:77,RB:70,EDGE:76}[t]||74,w:{QB:220,WR:200,CB:193,OT:312,OG:315,C:304,TE:250,RB:212,FB:245,EDGE:262,DT:305,LB:236,S:206,K:195,P:210}[t]+s.i(-9,9),dy:this.y,rd:0,pk:0,f40:0,pos:t,o:e,pt:e,mor:70,t:-1,e:100,inj:0,no:s.i(1,99),col:me.people.coll[s.i(1,260)]};return this.arch(c),c}async nextClass(){let t=this.y+1,e=this.rng;if(this.cls=[],t<=Math.max(...me.years)){let n=await Ce(t),s=me.people.c[0].length;for(let r=0;r<s;r++){if(ss(r,"dy")!==t||this.P.has(r))continue;let a=ss(r,"pk"),o=ss(r,"peak");if(!a&&o<62)continue;let c=this.mk(r,t),l=n.ix.get(r);l!=null&&(c.pos=_n[n.r[2][l]]),c.no=l!=null?n.r[3][l]:e.i(1,99),l!=null&&(c.sty=n.fx&&n.fx[r]?Ts(n.r[10][l],n.fx[r]):n.r[10][l],c.tn=n.r[11][l]);let h=this.hist==="real";c.pt=h?o:at(Math.round(o*.5+(82-(a||230)*.085)*.5+e.n()*7),50,98),c.o=l!=null&&h?n.r[4][l]:at(c.pt-e.i(5,16),46,84),c.o=Math.min(c.o,c.pt),this.arch(c),c.br=(a||240+e.r()*60)+e.n()*Math.min(14,(a||200)*.12),this.cls.push(c)}}else{let n=["QB",12,"RB",20,"FB",2,"WR",36,"TE",16,"OT",24,"OG",18,"C",8,"EDGE",30,"DT",24,"LB",28,"CB",34,"S",22,"K",3,"P",3];for(let s=0;s<n.length;s+=2)for(let r=0;r<n[s+1];r++){let a=this.gen(n[s],60,e.i(20,23));a.ag=e.i(21,24),a.by=t-a.ag,a.dy=t;let o=Math.pow(e.r(),2.1);a.pt=Math.round(at(58+o*38+e.n()*2,50,98)),a.o=at(a.pt-e.i(6,17),46,83),a.f40=0;let c={QB:1.12,EDGE:1.06,OT:1.05,CB:1.03,WR:1.03,K:.72,P:.7,FB:.75,C:.96,RB:.96}[a.pos]||1;a._v=(a.pt*.62+a.o*.38)*c+e.n()*5.2,this.cls.push(a)}this.cls.sort((s,r)=>r._v-s._v),this.cls.forEach((s,r)=>{s.br=r+1,delete s._v})}this.cls.sort((n,s)=>n.br-s.br).forEach((n,s)=>n.br=s+1)}addPicks(t){this.T.forEach((e,n)=>{for(let s=1;s<=7;s++)this.picks.push({y:t,r:s,o:n,h:n})})}setSched(t,e){this.sch=[];for(let[n,s,r,a]of t.s){let o=h=>e?e[t.t[h]]:t.t[h],c=this.T.findIndex(h=>h.ab===o(s)),l=this.T.findIndex(h=>h.ab===o(r));c<0||l<0||this.sch.push({w:n,a:c,h:l,d:a===1})}this.nw=Math.max(...this.sch.map(n=>n.w))}msg(t,e,n={}){this.inbox.unshift({id:this.mid=(this.mid||0)+1,y:this.y,w:this.wk,ph:this.phase,t,b:e,...n}),this.inbox.length>80&&(this.inbox.length=80)}str(t){let e=this.T[t].pl.filter(o=>!o.inj),n={QB:1,RB:1,WR:3,TE:1,OT:2,OG:2,C:1,EDGE:2,DT:2,LB:3,CB:3,S:2},s={QB:4.2,WR:1,OT:1.1,EDGE:1.3,CB:1.1,RB:.8},r=0,a=0;for(let o in n)e.filter(c=>c.pos===o).sort((c,l)=>l.o-c.o).slice(0,n[o]).forEach(c=>{let l=s[o]||.9;r+=c.o*l,a+=l});return r/a}goal(){let t=this.hum[0],e=[...this.T.keys()].sort((n,s)=>this.str(s)-this.str(n)).indexOf(t)+1;this.goalN=e<=5?12:e<=12?10:e<=21?8:e<=27?6:4,this.goalT=e<=5?"go deep in the playoffs":e<=12?"make the playoffs":e<=21?"finish with a winning record":e<=27?`win at least ${this.goalN} games`:"show clear signs of progress"}capUsed(t){return this.T[t].pl.reduce((e,n)=>e+Ie(n),0)+this.T[t].dead}room(t){return this.cap-this.capUsed(t)}standings(t){let e=t?vo(this.y)[t].map(s=>this.T.findIndex(r=>r.ab===s)).filter(s=>s>=0):[...this.T.keys()],n=s=>(s.rec[0]+s.rec[2]*.5)/Math.max(1,s.rec[0]+s.rec[1]+s.rec[2]);return e.sort((s,r)=>n(this.T[r])-n(this.T[s])||(this._tb?this._tb[s]-this._tb[r]:0)||this.T[r].rec[3]-this.T[r].rec[4]-(this.T[s].rec[3]-this.T[s].rec[4]))}game(t){return this.sch.find(e=>e.w===this.wk&&(e.a===t||e.h===t)&&e.hs==null)}mkGame(t){this.gameTac&&[t.h,t.a].forEach(n=>this.gameTac(n));let e=new ua(this.T[t.h],this.T[t.a],{seed:Math.floor(this.rng.r()*4e9),y:this.y,week:t.w,playoff:t.po,dome:t.d,neutral:t.sb,env:this.env});for(let[n,s]of[[0,t.h],[1,t.a]])this.human(s)&&this.staff&&(e.mod[n]+=(this.staff.oc.r+this.staff.dc.r-20)*.035);for(let n of[t.h,t.a])this.human(n)&&(e.mod[n===t.h?0:1]+=this.talkB||0);return this.talkB=0,e}finish(t,e){this.rx&&(t.po||this.recGame(e),(this.human(t.h)||this.human(t.a))&&this.mkRep(t,e)),t.hs=e.sc[0],t.as=e.sc[1];let n=this.T[t.a],s=this.T[t.h],r=t.hs-t.as;if(t.po||(s.rec[3]+=t.hs,s.rec[4]+=t.as,n.rec[3]+=t.as,n.rec[4]+=t.hs,r>0?(s.rec[0]++,n.rec[1]++):r<0?(n.rec[0]++,s.rec[1]++):(n.rec[2]++,s.rec[2]++)),[[s,0,r],[n,1,-r]].forEach(([o,c,l])=>{o.streak=l>0?Math.max(1,o.streak+1):l<0?Math.min(-1,o.streak-1):0,o.mor=at(o.mor+(l>0?3.2:l<0?-3:0)+(65-o.mor)*.08,20,95),o.fan=at(o.fan+(l>0?1.6:-1.5),5,99);for(let h of o.pl){let d=e.st[c].get(h.id);if(d){if(!t.po){h.ss||(h.ss=new Array(_i.length).fill(0));for(let u=0;u<_i.length;u++)h.ss[u]+=d[u]}h.lr=at(Math.round((d[z.rt]+(l>0?.25:-.15))*10)/10,3,10),h.fr=[...(h.fr||[]).slice(-4),h.lr]}else h.lr=0;if(this.human(this.T.indexOf(o))){let u=xn(h),f=vi(o,h.pos).indexOf(h),m=h.o>=78?1:h.o>=70?.5:0,b=d?d[z.snp]>25:0;h.mor=at(h.mor+(l>0?1.6:l<0?-1.3:0)+(h.inj?0:m&&!b?-1.6*m*(u.amb/10):.3)+(h.lr>=7.5?1.2:h.lr&&h.lr<5.2?-.8:0)+(66-h.mor)*.03,5,100)}}}),!t.po)for(let[o,c]of[[s,0],[n,1]]){let l=o.ts||(o.ts=[Array(12).fill(0),Array(12).fill(0)]);[c,1-c].forEach((h,d)=>{let u=e.ts[h],f=l[d];f[0]++,f[1]+=e.sc[h],f[2]+=u.pl,f[3]+=u.yd,f[4]+=u.py,f[5]+=u.ry,f[6]+=u.fd,f[7]+=u.to,f[8]+=u.sk,f[9]+=u.td3[0],f[10]+=u.td3[1],f[11]+=u.pen})}let a=e.best();if(a){let o=this.P.get(a[1]);o&&(t.mv=o.id)}t.ot=e.q>4;for(let[o,c,l]of e.inj){c.inj=l>0?this.human(o?t.a:t.h)&&this.staff?Math.max(1,Math.round(l*(1.22-this.staff.phys.r*.022))):l:0;let h=o?t.a:t.h;this.human(h)&&l>0&&this.msg(`${c.n} injured`,`${c.injN}. Expected to miss ${c.inj} week${c.inj>1?"s":""}.`,{p:c.id})}}async simOthers(t){let e=this.sch.filter(s=>s.w===this.wk&&s.hs==null&&!this.human(s.a)&&!this.human(s.h)),n=0;for(let s of e)this.finish(s,await this.realGame?.(s)||this.mkGame(s).run()),t&&t(++n/e.length),n%2===0&&await new Promise(r=>setTimeout(r))}async endWeek(){await this.realLoad?.(),await this.endWeek0(),(this.phase==="reg"||this.phase==="po")&&await this.realWeek?.()}async endWeek0(){let t=this.rng;for(let r of this.inbox)r.a==="press"&&(r.dn=1);for(let r of this.hum)this.T[r].tac.opp=null;for(let r of this.T)for(let a of r.pl)a.inj>0&&a.inj--;for(let r of this.FA)r.inj>0&&r.inj--;let e=this.hum[0],n=this.T[e],s=this.sch.filter(r=>r.w===this.wk&&(r.a===e||r.h===e)&&r.hs!=null)[0];if(s){let r=s.h===e?s.hs:s.as,a=s.h===e?s.as:s.hs;n.own=at(n.own+(r>a?2:-2.2)*(n.rec[0]+n.rec[1]>8?1.2:.8),0,100),this.press(s,r,a)}if(this.train(1),this.scoutWeek(1),this.lockerEvents(),this.famWeek&&(this.famWeek(1),this.runWaivers()),this.phase==="reg"){if(!this.hm?.()){for(let r=0;r<this.T.length;r++)!this.human(r)&&t.r()<.18&&this.aiSign(r);this.wk<=this.nw-7&&t.r()<.28&&this.aiOffer(),this.liveWeek?.()}this.poach?.()}if(this.phase==="reg"){if(this.wk>=this.nw){this.startPO();return}this.wk++,await this.histWeek?.(),this.game(e)||this.msg("Bye week","No game this week. Injured players get an extra week to recover."),n.own<18&&n.rec[0]+n.rec[1]>8&&!this.fired&&(this.fired=1)}else this.nextPO()}seeds(){let t=this.y,e=vo(t),n={};for(let s of["AFC","NFC"]){let r=Object.keys(e).filter(h=>h.startsWith(s)),a=r.map(h=>this.standings(h)[0]),o=this.standings().filter(h=>r.some(d=>e[d].includes(this.T[h].ab))),c=o.filter(h=>a.includes(h)),l=o.filter(h=>!a.includes(h));n[s]=[...c,...l].slice(0,t>=2020?7:6)}return n}startPO(){this.recSeason?.(),this.phase="po",this._tb=this.tieR?.()||null,this.sd=this.seeds(),delete this._tb,this.alive={},this.wk++,this.awards();let t=this.y>=2020?1:2;for(let e in this.sd){let n=this.sd[e];this.alive[e]=n.map((r,a)=>({t:r,s:a+1}));let s=this.alive[e].slice(t);for(;s.length;)this.sch.push({w:this.wk,h:s.shift().t,a:s.pop().t,po:1,d:!1})}this.round=1,this.poCheck()}poCheck(){let t=this.hum[0],e=Object.values(this.alive).flat().some(n=>n.t===t);this.round===1&&this.msg(e?"You made the playoffs":"Season over",e?`You finished ${this.T[t].rec.slice(0,2).join("-")} and earned a seed. Win and keep going.`:`You finished ${this.T[t].rec.slice(0,2).join("-")} and missed the playoffs.`)}nextPO(){let t=this.wk,e=this.sch.filter(s=>s.w===t),n=new Set(e.map(s=>s.hs>s.as?s.a:s.h));for(let s in this.alive)this.alive[s]=this.alive[s].filter(r=>!n.has(r.t));if(this.round===4){let s=e[0],r=s.hs>s.as?s.h:s.a;this.champ=r,this.champs.push([this.y,this.T[r].ab,this.T[s.hs>s.as?s.a:s.h].ab,Math.max(s.hs,s.as),Math.min(s.hs,s.as),s.mv]),this.msg("Champions",`The ${this.name(r,1)} win the title, ${Math.max(s.hs,s.as)}-${Math.min(s.hs,s.as)}.`+(this.human(r)?" That's you.":"")),this.startOff();return}if(this.round++,this.wk++,this.round<4)for(let s in this.alive){let r=[...this.alive[s]].sort((a,o)=>a.s-o.s);for(;r.length;)this.sch.push({w:this.wk,h:r.shift().t,a:r.pop().t,po:1,d:!1})}else this.sch.push({w:this.wk,h:this.alive.AFC[0].t,a:this.alive.NFC[0].t,po:1,sb:1,d:this.rng.r()<.5})}awards(){let t=this.T.flatMap(c=>c.pl).filter(c=>c.ss),e={QB:c=>c.ss[z.py]/25+c.ss[z.ptd]*6-c.ss[z.pi]*5+c.ss[z.ry]/10+this.T[c.t].rec[0]*5,RB:c=>(c.ss[z.ry]+c.ss[z.rey])/10+(c.ss[z.rtd]+c.ss[z.retd])*5,D:c=>c.ss[z.sck]*8+c.ss[z.int]*11+c.ss[z.pd]*2.4+c.ss[z.tk]*.55+c.ss[z.ff]*5},n=(c,l)=>c.length?c.reduce((h,d)=>l(d)>l(h)?d:h):null,s=t.filter(c=>["RB","WR","TE"].includes(c.pos)),r=t.filter(c=>["EDGE","DT","LB","CB","S"].includes(c.pos)),a=t.filter(c=>c.pos==="QB"),o=t.filter(c=>c.dy===this.y);this.aw=[["Most valuable player",n(a,e.QB)],["Offensive player",n(s,e.RB)],["Defensive player",n(r,e.D)],["Rookie of the year",n(o.filter(c=>c.pos!=="K"),c=>c.pos==="QB"?e.QB(c)*.8:["RB","WR","TE"].includes(c.pos)?e.RB(c)*1.25:e.D(c)*1.7)]].filter(c=>c[1]).map(c=>[c[0],c[1].id]);for(let[c,l]of this.aw){let h=this.P.get(l);(h.hon??=[]).push([this.y,c])}}startOff(){this.phase="resign",this.hofYear?.(),this.liveOff&&!this.hn()&&this.liveOff(),this.staffPool();let t=this.hum[0],e=this.T[t],n=e.rec[0];e.own=at(e.own+(n-this.goalN)*4+(this.champ===t?35:0),0,100);let s=[...this.T.keys()].sort((o,c)=>this.standings().indexOf(c)-this.standings().indexOf(o)),r=new Set(Object.values(this.sd).flat());this.dorder=[...s.filter(o=>!r.has(o)),...s.filter(o=>r.has(o)&&o!==this.champ),this.champ];for(let o of this.T)o.hist.push([this.y,...o.rec.slice(0,3),this.T.indexOf(o)===this.champ?"Champions":r.has(this.T.indexOf(o))?"Playoffs":""]);let a=e.pl.filter(o=>o.c.y<=1&&o.o>=66).length;this.msg("Offseason",`${a} regular${a===1?"":"s"} on expiring deals. Re-sign anyone you want to keep before free agency opens.`),e.own<20&&(this.fired=1)}demand(t,e){let n=xn(t),s=this.T[e],r=1.02+(n.amb-10)*.012-(n.loy-10)*.012*(t.t===e?1:0)+(t.t===e?(65-t.mor)*.004:0)-(s.rec[0]-8)*.008+(t.cold||0)*.08;t.ag>31&&(r*=.95);let a=t.ag>=33?1:t.ag>=30?2:t.o>=80?4:3;return{apy:Math.max(Pn(this),li(t,this)*r),yr:a}}offer(t,e,n){let s=this.demand(t,e),r=n.apy/s.apy*(1+(n.gt-40)*.0022)*(1-Math.abs(n.yr-s.yr)*.025);return n.apy*(.72+.28)>this.room(e)+(t.t===e?Ie(t):0)+.001?{ok:0,txt:"You don't have the cap space for that."}:t.t===e&&t.mor<22&&r<1.35?{ok:0,txt:`${t.n} is unhappy here and won't discuss it.`}:(t.neg=(t.neg||0)+1,r>=.995?{ok:1}:t.neg>5?(t.cold=1,{ok:0,txt:"His agent has ended talks for now.",end:1}):{ok:0,txt:r>.93?"Close. A little more and he signs.":r>.8?"His agent wants a better number.":"His agent called that offer insulting.",v:r})}sign(t,e,n){let s=at(n.gt??40,0,90)/100,r=n.apy*s*.8;t.t>=0&&t.t!==e&&(this.T[t.t].pl=this.T[t.t].pl.filter(o=>o!==t));let a=this.FA.indexOf(t);a>=0&&this.FA.splice(a,1),this.phase==="fa"&&t.lt!=null&&t.lt!==e&&t.lv&&((this.T[t.lt]&&(this.T[t.lt].lost??=[])).push(t.lv),(this.T[e].got??=[]).push(t.lv),t.lv=0),t.ho=0,t.wv=0,t.ps=0,t.dst=null,t.c={y:n.yr+(this.phase==="resign"&&this.human(e)?1:0),s:n.apy-r,b:r},t.t!==e&&(this.T[e].pl.push(t),t.no=t.no||this.rng.i(1,99)),t.t=e,t.neg=0,t.cold=0,t.mor=at(t.mor+8,0,100),t.ext=1,delete t.exp,this.P.set(t.id,t)}cutCost(t){let e=t.c.b*t.c.y;return{dead:e,save:Ie(t)-e}}cut(t,e){let n=this.T[t.t];t.ps=0,n.dead+=t.c.b*t.c.y,n.pl=n.pl.filter(a=>a!==t);let s=xn(t).led>14||t.o>82;if(!e&&this.human(t.t)&&s){for(let a of n.pl)a.mor=at(a.mor-2.5,0,100);this.msg("Locker room reacts",`Players are upset that ${t.n} was released.`)}let r=t.t;if(t.t=-1,!e&&this.waive&&t.c&&(this.y-t.dy<4||this.phase==="reg")&&t.o>50){t.last=r,t.c={y:t.c.y,s:Ie(t),b:0},this.waive(t);return}t.c=null,t.o>50?this.FA.push(t):this.P.delete(t.id),this.FA.sort((a,o)=>o.o-a.o)}restructure(t){let e=(t.c.s-Pn(this))*.8;return t.c.y<2||e<=0?0:(t.c.s-=e,t.c.b+=e/t.c.y,t.c.rs=(t.c.rs||0)+e/t.c.y,e-e/t.c.y)}async advanceOff(){let t=this.hum[0];if(this.phase==="resign"&&this.hn?.()){await this.rollYear();let e=await Ce(this.y);this.phase="fa",this.faR=1,await this.histRoll(e),this.histTr(e,-6),this.msg("Free agency is open","Four rounds. Other teams sign the players they really signed, but you can outbid them.");return}if(this.phase==="resign"){for(let e=0;e<this.T.length;e++)if(!this.human(e)){let n=this.T[e].pl.filter(s=>s.c.y<=1).sort((s,r)=>r.o-s.o);for(let s of n){let r=this.demand(s,e),a=s.o>=90?.92:s.o>=80?.66:s.o>=70?.5:.38,o=this.room(e)+this.T[e].pl.filter(c=>c.c.y<=1).reduce((c,l)=>c+Ie(l),0);this.rng.r()<a&&r.apy<o*.45&&s.ag<35+(s.pos==="QB"?4:0)&&this.sign(s,e,{apy:r.apy,yr:r.yr+1,gt:45})}}await this.rollYear(),this.phase="fa",this.faR=1,this.msg("Free agency is open","Four rounds of bidding. Make offers now and players choose at the end of each round.");return}if(this.phase==="fa"){let e=this.hm?.()?await Ce(this.y):null;if(e)this.histFA(e);else if(this.faRound(),this.aiTrade){this.mkBlock();for(let n=0;n<2;n++)this.rng.r()<.7&&this.aiTrade()}if(this.runWaivers?.(),this.faR++,e&&this.faR<=4&&this.histTr(e,this.faR-7),!e&&this.faR>4&&this.comp?.(),this.faR>4){for(let n of this.FA)n.bids=null;this.phase="predraft",this.scoutWeek(6),this.msg("Combine results are in","Workouts, medicals and interviews have sharpened your scouting reports. Set your draft board.")}else this.scoutWeek(2);return}if(this.phase==="predraft"){if(this.phase="draft",this.hm?.()){let e=await Ce(this.y);this.histTr(e,-2),this.histDraft(e)}else this.setupDraft();return}if(this.phase==="draft"&&this.dp>=this.dl.length){if(this.endDraft(),this.phase="camp",this.train(5),this.hm?.()){let e=await Ce(this.y);this.histTr(e,-1),this.histSync(e)}this.famWeek?.(5),this.holdouts?.(),this.msg("Training camp","Rosters can hold 90 players through the preseason. After that you cut to 53 active and 16 on the practice squad.");return}if(this.phase==="camp"){this.preStart?(this.phase="pre",this.preStart()):await this.kickoff();return}if(this.phase==="pre"){for(;this.pn<this.pre.length;){let e=this.pre[this.pn];this.preFinish(e,this.mkPre(e).run())}return}this.phase==="cuts"&&await this.kickoff()}mkPre(t){return[t.h,t.a].forEach(e=>this.gameTac(e)),new ua(this.T[t.h],this.T[t.a],{seed:Math.floor(this.rng.r()*4e9),y:this.y,week:1,env:this.env,pre:1})}async rollYear(){let t=this.rng,e=this.y+1,n=await Ce(e),s=this.cap,r=this.hist==="real",a=r&&n&&this.histRoll;for(let c of this.T){let l=a&&!this.human(this.T.indexOf(c));c.dead=c.dead2,c.dead2=0;let h=[];for(let d of c.pl){this.archive(d),d.c.y--,d.ag++;let u=this.age1(d,n,r);if(l){h.push(d);continue}if(u){d.c.y>0&&(c.dead+=d.c.b*d.c.y*.5),this.retire(d);continue}d.c.y<=0?(d.lv=li(d,this)/this.cap,d.lt=this.T.indexOf(c),d.c=null,d.t=-1,d.ps=0,d.last=c.ab,this.FA.push(d)):h.push(d)}c.pl=h}this.FA=this.FA.filter(c=>((c.c===null||c.t===-1)&&c.last&&c._aged,!0));for(let c of[...this.FA])c.last||(c.ag++,(this.age1(c,n,r)||c.o<50)&&(this.FA.splice(this.FA.indexOf(c),1),this.P.delete(c.id)));for(let c of this.FA)delete c.last;this.y=e,this.cap=n?n.cap:Math.round(s*1.07*10)/10;let o=this.cap/s;if(o>1.12||o<.95)for(let c of this.T)for(let l of c.pl){let h=1+(o-1)*.35;l.c.s*=h}this.addPicks(e+3),this.picks=this.picks.filter(c=>c.y>=e),n&&n.t.length>this.T.length&&this.expand(n),this.FA.sort((c,l)=>l.o-c.o);for(let c of this.T)c.pr=[...c.rec];this.cls.forEach(c=>c.ag=e-c.by)}retire(t){if(this.hofScore){let e=this.hofScore(t);e>14&&this.hq.push({n:t.n,pos:t.pos,y:this.y+5,s:e,h:(t.hon||[]).length,l:this.carLine(t)})}this.human(t.t)&&t.o>68&&this.msg(`${t.n} retires`,`The ${ha[t.pos].toLowerCase()} calls it a career at ${t.ag-1}.`),this.P.delete(t.id)}age1(t,e,n){let s=this.rng;t.inj=0,t.fr=[],t.e=100;let r={QB:29,RB:25,FB:27,WR:26,TE:27,OT:28,OG:28,C:28,EDGE:27,DT:28,LB:26,CB:26,S:27,K:31,P:31}[t.pos],a=e&&t.id<1e6?e.ix.get(t.id):null,o=(this.human(t.t)&&this.T[t.t].tr||0)*.6+(t.ss&&t.ss[z.snp]>400?.6:-.2)+(xn(t).pro-10)*.06,c=t.ag<=r?(t.pt-t.o)*(.24+s.r()*.22)+s.n()*1.5+o:-(t.ag-r)*(t.pos==="QB"?.42:t.pos==="K"||t.pos==="P"?.15:.5)*(.4+s.r())+s.n()*1.4+o*.6;if(a!=null&&n&&(t.sty=e.fx&&e.fx[t.id]?Ts(e.r[10][a],e.fx[t.id]):e.r[10][a],t.tn=e.r[11][a],t.gr))for(let h in t.gr)t.gr[h]*=.7;t._a=null,n&&a!=null?(t.o=at(Math.round(e.r[4][a]*.75+(t.o+c)*.25),40,99),t.pt=Math.max(t.o,e.r[5][a])):(n&&e&&t.id<1e6&&(c-=3),t.o=at(Math.round(t.o+c),38,99),t.pt=t.ag>r?t.o:Math.max(t.o,t.pt+Math.round(s.n()*1.5)));let l=t.pos==="QB"?39:t.pos==="K"||t.pos==="P"?43:35;return n&&a!=null?t.ag>=l+3:t.ag>=l?s.r()<.5+(t.ag-l)*.15:t.ag>=31&&t.o<66?s.r()<.4:t.ag>26&&t.o<52?s.r()<.35:n&&e&&t.id<1e6&&t.ag>30?s.r()<.5:!1}carLine(t){let e=t.car||[];return t.pos==="QB"?`${e[0]||0} yards, ${e[1]||0} TD`:["RB","FB"].includes(t.pos)?`${e[2]||0} rushing yards`:["WR","TE"].includes(t.pos)?`${e[4]||0} catches, ${e[5]||0} yards`:["EDGE","DT","LB"].includes(t.pos)?`${(e[7]||0)/2} sacks`:["CB","S"].includes(t.pos)?`${e[8]||0} interceptions`:""}archive(t){if(t.top=Math.max(t.top||0,t.o),!t.ss)return;this.carAdd&&this.carAdd(t,t.ss);let e=t.ss.map(s=>Math.round(s*2)/2),n=s=>e[z[s]];(t.cs??=[]).push([this.y,n("pa"),n("pc"),n("py"),n("ptd"),n("pi"),n("ra"),n("ry"),n("rtd"),n("rc"),n("rey"),n("retd"),n("tk"),0,n("sck")*2,n("int"),n("pd"),n("fgm"),n("fga"),n("gp")]),t.ss=null}expand(t){let e=t.t.find(r=>!this.t(r));if(!e)return;let n={ab:e,pl:[],mor:65,coach:t.coach[t.t.indexOf(e)],tac:fa("West Coast","3-4 Zone",this.y),dead:0,dead2:0,rec:[0,0,0,0,0],streak:0,fan:75,own:65,hist:[]},s=this.T.length;for(let r of this.T){let a=[...r.pl].sort((o,c)=>c.o-o.o).slice(26,36);for(let o of a.slice(0,2))r.pl=r.pl.filter(c=>c!==o),o.t=s,n.pl.push(o)}this.T.push(n);for(let r=this.y;r<=this.y+3;r++)for(let a=1;a<=7;a++)this.picks.push({y:r,r:a,o:s,h:s});this.dorder.unshift(s),this.fill(n),this.msg("Expansion",`The ${this.name(s,1)} join the league and stock their roster from every other team.`)}need(t,e){let n={QB:1,RB:1,FB:.3,WR:3,TE:1,OT:2,OG:2,C:1,EDGE:2,DT:2,LB:3,CB:3,S:2,K:1,P:1}[e],s=this.T[t].pl.filter(a=>a.pos===e).sort((a,o)=>o.o-a.o),r=0;for(let a=0;a<Math.ceil(n);a++)r+=Math.max(0,82-(s[a]?.o??45));return r/Math.ceil(n)}faRound(){let t=this.rng,e=this.hum[0],n=this.FA.filter(s=>s.o>=58).slice(0,this.faR===1?90:200);for(let s of n){let r=this.demand(s,(s.lt??0)%this.T.length),a=li(s,this),o=[];if(s.bids){let u=s.bids.apy*(1+(s.bids.gt-40)*.002)*(1+(this.T[e].rec[0]-8)*.012);s.bids.apy<=this.room(e)+.01&&this.T[e].pl.length<90&&o.push([e,u,s.bids])}let c=[...this.T.keys()].filter(u=>!this.human(u)&&this.room(u)>a*.9&&this.T[u].pl.length<74).map(u=>[u,this.need(u,s.pos)+t.r()*7]).sort((u,f)=>f[1]-u[1]).slice(0,3),l=this.faR===1?s.o>=78?.9:.35:.55;if(t.r()<l)for(let[u,f]of c)f>6&&o.push([u,a*(.84+f*.011+t.r()*.14-(this.faR-1)*.09),null]);if(!o.length)continue;o.sort((u,f)=>f[1]-u[1]);let h=o[0],d=Math.max(Pn(this),this.demand(s,h[0]).apy*(1-this.faR*.09));if(h[1]<d){s.bids&&this.msg(`${s.n} turns you down`,"He's waiting for better offers. The price usually falls each round.",{p:s.id}),s.bids=null;continue}if(h[2])this.sign(s,e,h[2]),this.msg(`${s.n} signs`,`${h[2].yr} years at $${h[2].apy.toFixed(1)}M a year.`,{p:s.id});else{s.bids&&this.msg(`${s.n} signs elsewhere`,`He chose the ${this.name(h[0])} at about $${h[1].toFixed(1)}M a year.`),s.bids=null;let u=this.demand(s,h[0]);this.sign(s,h[0],{apy:Math.max(Pn(this),h[1]),yr:u.yr,gt:40})}}for(let s of this.FA)s.bids=null}aiSign(t){let e=this.T[t],n=["QB","RB","WR","TE","OT","OG","EDGE","DT","LB","CB","S","K"].map(a=>[a,this.need(t,a)]).sort((a,o)=>o[1]-a[1])[0][0],s=this.FA.find(a=>a.pos===n),r=e.pl.filter(a=>a.pos===n).sort((a,o)=>o.o-a.o)[0];if(s&&this.room(t)>li(s,this)&&(!r||s.o>r.o-4)){if(e.pl.length>=69){let a=[...e.pl].sort((o,c)=>o.o-c.o).find(o=>o.pos!=="K"&&o.pos!=="P");this.cut(a)}this.sign(s,t,{apy:Math.max(Pn(this),li(s,this)*.7),yr:1,gt:10})}}pickNo(t){let e=this.T.length,n=this.dorder?this.dorder.indexOf(t.o):-1,s=t.y===this.y&&this.phase!=="reg"&&this.phase!=="po"&&n>=0?n:this.estPos(t.o);return(t.r-1)*e+s+1}estPos(t){return Math.round(at([...this.T.keys()].sort((e,n)=>this.str(e)-this.str(n)).indexOf(t)*.6+this.T.length*.2,0,this.T.length-1))}setupDraft(){let t=this.T.length;this.dl=[];for(let n=1;n<=7;n++)for(let s of this.dorder){let r=this.picks.find(a=>a.y===this.y&&a.r===n&&a.o===s);r&&this.dl.push(r)}let e=[];for(let n=1;n<=7;n++)e.push(...this.dl.filter(s=>s.r===n),...this.picks.filter(s=>s.cp&&s.y===this.y&&s.r===n));this.dl=e,this.dq=null,this.dp=0,this.dn=[]}score(t,e){return(330-t.br)*.24+(t.br<40?(40-t.br)*.55:0)+this.need(e,t.pos)*({QB:.95,K:.05,P:.05,FB:.1,C:.5,OG:.6,S:.7}[t.pos]??.75)*(t.br<70?1:.7)+hn(t.id,e)*9}draftPick(t){let e=this.dl[this.dp],n=this.dp+1;this.cls.splice(this.cls.indexOf(t),1),t.pkN=n,t.dy=this.y,t.c={y:4,s:pa(n,this)*.6,b:pa(n,this)*.4},t.t=e.h,t.mor=74,t.nw=1,t.no||(t.no=this.rng.i(1,99)),this.T[e.h].pl.push(t),this.P.set(t.id,t),this.dn.push([n,e.r,e.h,t.id,t.br]),this.dp++}autoPick(){if(this.dq&&!this.human(this.dl[this.dp].h))return this.histPick();let t=this.dl[this.dp].h,e=null,n=-1e9;for(let s of this.cls.slice(0,Math.min(this.cls.length,40))){let r=this.score(s,t);r>n&&(n=r,e=s)}this.draftPick(e)}onClock(){return this.phase==="draft"&&this.dp<this.dl.length&&this.human(this.dl[this.dp].h)}endDraft(){this.cls.slice(0,170).forEach(t=>{t.c=null,t.t=-1,t.ag=this.y-t.by,t.o>=50&&(this.FA.push(t),this.P.set(t.id,t))}),this.FA.sort((t,e)=>e.o-t.o);for(let t=0;t<this.T.length;t++)if(!this.human(t)){if(this.hm?.())continue;let e=this.FA.filter(n=>n.dy===this.y).sort(()=>this.rng.r()-.5).slice(0,4);for(let n of e)this.T[t].pl.length<80&&this.sign(n,t,{apy:Pn(this),yr:3,gt:0})}this.picks=this.picks.filter(t=>t.y>this.y)}async kickoff(){let t=this.rng;for(let n=0;n<this.T.length;n++){let s=this.T[n];if(this.human(n))this.fill(s);else{if(this.fill(s),this.hm?.()){this.squad(n),s.rec=[0,0,0,0,0],s.ts=null,s.streak=0,s.mor=at(65+(s.mor-65)*.4,40,85);continue}for(;s.pl.length>69||this.room(n)<0&&s.pl.length>54;){let r=[...s.pl].sort((a,o)=>this.room(n)<0?Ie(o)/Math.max(4,o.o-50)-Ie(a)/Math.max(4,a.o-50):a.o-o.o).filter(a=>s.pl.filter(o=>o.pos===a.pos).length>({QB:2,K:1,P:1,WR:5,LB:5,CB:5,OT:3,OG:3,C:1,FB:0}[a.pos]??3)&&(this.room(n)>=0||a.o<88));if(!r.length)break;this.cut(r[0],1)}this.squad?.(n)}s.rec=[0,0,0,0,0],s.ts=null,s.streak=0,s.mor=at(65+(s.mor-65)*.4,40,85)}let e=await Ce(this.y);if(this.env=(e||await Ce(Math.max(...me.years))).env,e&&this.T.forEach((n,s)=>{let r=e.t.indexOf(n.ab);!this.human(s)&&r>=0&&(n.tac=Hl(e,r,this.y))}),e)this.setSched(e);else{let n=await Ce(Math.max(...me.years)),s=tu,r={};for(let a of["AFC","NFC"]){let o=Object.keys(s).filter(l=>l.startsWith(a)),c=[...o].sort(()=>t.r()-.5);o.forEach((l,h)=>{let d=[...s[l]],u=[...s[c[h]]].sort(()=>t.r()-.5);d.forEach((f,m)=>r[f]=u[m])})}this.setSched(n,r)}for(let n of this.T)for(let s of n.pl)s.lr=0,s.nw=0,s.ext=0;this.wk=1,this.phase="reg",this.champ=null;for(let n of this.T)for(let s of n.pl)s.ir&&(s.ir=0),s.ho&&this.human(s.t)&&(s.inj=2,s.injN="Holdout"),s.ho=0;this.know=Object.fromEntries(Object.entries(this.know).filter(([n])=>this.P.has(+n))),this.short=[],this.pressN=0,await this.nextClass(),this.goal(),this.msg(`${this.y} season`,`Week 1 is here. The owner expects you to ${this.goalT}.`),await this.realWeek?.()}pval(t,e){let n=t.ag,s={QB:1.75,EDGE:1.2,OT:1.15,WR:1.12,CB:1.1,DT:1,LB:.78,S:.75,TE:.75,OG:.75,C:.65,RB:.62,FB:.1,K:.08,P:.06}[t.pos],r={QB:34,K:40,P:40,RB:26}[t.pos]||29,a=t.o+(t.ag<26?(t.pt-t.o)*.45:0),o=(this.block&&this.block.includes(t.id)?.84:1)*Math.pow(at((a-56)/40,0,1),2.7)*3300*s*(n>r?Math.max(.15,1-(n-r)*.2):n<25?1.12:1),c=(li(t,this)-Ie(t))/this.cap;return o*=at(1+c*7*(t.c?Math.min(3,t.c.y)/3:.3),.25,1.5),e!=null&&(o*=1+(this.need(e,t.pos)-8)*.012),Math.max(2,o)}kval(t){let e=this.pickNo(t);return(2500*Math.exp(-e/17)+560*Math.exp(-e/62)+6)*Math.pow(.82,Math.max(0,t.y-this.y-(this.phase==="reg"||this.phase==="po"?1:0)))}trade(t,e,n,s,r,a){let o=(x,_)=>[...x.p.map(A=>this.pval(A,_)),...x.k.map(A=>this.kval(A))].sort((A,w)=>w-A).reduce((A,w,y)=>A+w*(y===0?1:Math.pow(.88,y)),0),c=o(n,e),l=o(s,e),h=l>0?c/(l*1.06+8):c>0?9:0,d=x=>x.p.reduce((_,T)=>_+Ie(T),0),u=x=>x.p.reduce((_,T)=>_+T.c.b*T.c.y,0),f=d(n)-u(n)-s.p.reduce((x,_)=>x+_.c.s,0),m=d(s)-u(s)-n.p.reduce((x,_)=>x+_.c.s,0),b="";if(this.room(t)+f<0?b="This would put you over the cap.":this.room(e)+m<0?b=`The ${this.name(e)} can't fit it under the cap.`:this.phase==="reg"&&this.wk>Math.max(9,this.nw-7)?b="The trade deadline has passed.":this.phase==="po"&&(b="No trades during the playoffs."),r)return{r:h,why:b};let g=`${this.ab(t)} send ${this.desc(n)} to ${this.ab(e)} for ${this.desc(s)}`;if(b&&!(a&&!b.includes("over the cap"))||h<1&&!a)return{ok:0,why:b||"They turned it down."};let p=(x,_,T)=>{for(let A of x.p){let w=this.T[_];w.dead+=A.c.b*A.c.y,w.pl=w.pl.filter(y=>y!==A),A.c.b=0,A.t=T,this.T[T].pl.push(A),A.mor=at(A.mor*.5+34,0,100),A.trd=0}for(let A of x.k)A.h=T};for(let x of[...n.p,...s.p])x.ps=0;if(p(n,t,e),p(s,e,t),this.human(t)){for(let x of n.p)if(xn(x).led>13&&x.o>75)for(let _ of this.T[t].pl)_.mor=at(_.mor-2,0,100)}for(let x of[...n.p,...s.p])x.tdy=this.y;return this.nws?this.nws(g,this.human(t)||this.human(e)):this.news.unshift([this.y,this.wk,g]),{ok:1}}kn(t){return`${t.y} round ${t.r}`+(t.o!==t.h?` (from ${this.ab(t.o)})`:"")}desc(t){return[...t.p.map(e=>e.n),...t.k.map(e=>this.kn(e))].join(", ")||"nothing"}aiOffer(){let t=this.hum[0],e=this.rng,n=this.T[t].pl.filter(s=>s.o>=70&&s.c).sort(()=>e.r()-.5);for(let s of n){let r=[...this.T.keys()].filter(d=>d!==t&&this.need(d,s.pos)>11&&this.room(d)>Ie(s));if(!r.length)continue;let a=e.pick(r),o=this.pval(s,a),c=this.picks.filter(d=>d.h===a).sort((d,u)=>this.kval(u)-this.kval(d)),l=[],h=0;for(let d of c)h+this.kval(d)<o*.98&&l.length<3&&(l.push(d),h+=this.kval(d));if(!(h<o*.72)){this.msg(`${this.name(a)} want ${s.n}`,`They're offering ${l.map(d=>this.kn(d)).join(", ")}.`,{a:"trade",from:a,p:s.id,k:l.map(d=>[d.y,d.r,d.o]),act:1});return}}}kno(t){return t.t===this.hum[0]?100:this.know[t.id]??(t.t>=0||!this.cls.includes(t)?Math.min(80,46+(t.o-60)*.8):t.br<33?22:t.br<100?14:7)}est(t,e="o"){let n=this.kno(t),s=t[e];if(n>=97)return[s,s];let r=(1-n/100)*(e==="pt"?13:9),a=(hn(t.id,e==="pt"?51:52)-.5)*r*1.5,o=at(s+a,40,99);return[Math.round(Math.max(35,o-r*.55)),Math.round(Math.min(99,o+r*.55))]}scoutWeek(t){let e=t*46*(this.staff?.45+this.staff.sc.r*.055:1),n=(o,c)=>{let l=this.kno(o);l<100&&(this.know[o.id]=Math.min(100,l+c))},s=this.short.map(o=>this.cls.find(c=>c.id===o)||this.P.get(o)).filter(Boolean),r=Math.min(16*t,e*.75/Math.max(1,s.length));for(let o of s)n(o,r),e-=r;let a=this.cls.filter(o=>!this.focus||this.focus.split(",").includes(o.pos)).slice(0,this.focus?28:60);for(let o of a)n(o,Math.max(0,e)/a.length*2.2)}train(t){let e=this.T[this.hum[0]],n=e.trn||"Balanced",s=this.staff?this.staff.dev.r/10:1;e.tr=(n==="Player development"?1.5:n==="Balanced"?.7:0)*s;for(let r of e.pl)if(r.tf&&!r.inj){let a=r.gr||(r.gr={}),o=a[r.tf]||0;o<7&&(a[r.tf]=o+t*.16*s*(n==="Player development"?1.35:1)*at(1.7-(r.ag-21)*.1,.25,1.7)*(.5+xn(r).pro/20),r._a=null)}if(n==="Match preparation"&&(this.talkB=(this.talkB||0)+.5),n==="Recovery")for(let r of e.pl)r.inj>1&&this.rng.r()<.3&&r.inj--}lockerEvents(){let t=this.rng,e=this.hum[0],n=this.T[e],s=this.leaders();n.mor=at(n.mor*.7+n.pl.slice().sort((r,a)=>a.o-r.o).slice(0,30).reduce((r,a)=>r+a.mor,0)/30*.3,10,95);for(let r of n.pl)if(r.prom&&this.wk>r.prom.w&&this.phase==="reg"&&((r.prom.k==="play"?(r.ss?.[z.snp]||0)-r.prom.v>60:r.ext)?r.mor=at(r.mor+10,0,100):(r.mor=at(r.mor-20,0,100),this.msg(`${r.n} feels let down`,"You didn't keep the promise you made him.",{p:r.id})),r.prom=null),r.mor<34&&!r.prom&&r.o>=72&&(!r.cmp||this.wk<r.cmp||this.wk-r.cmp>7)&&t.r()<.3){r.cmp=this.wk;let a=(r.ss?.[z.snp]||0)<this.wk*20,o=r.c.y<=1&&r.o>=78&&r.cy!==this.y?"contract":a?"play":"losing";o==="contract"&&(r.cy=this.y),this.msg(`${r.n} wants to talk`,{contract:"He wants a new deal before his contract runs out.",play:"He thinks he should be playing more.",losing:"He came here to win and is losing faith."}[o],{a:"talk",p:r.id,why:o,act:1})}}leaders(){return[...this.T[this.hum[0]].pl].map(t=>[t,xn(t).led*3+t.o*.6+(this.y-t.dy)*1.5]).sort((t,e)=>e[1]-t[1]).map(t=>t[0])}talk(t,e,n){let s=xn(t),r=this.rng,a=0,o="";return n==="promise"?(t.prom={k:e==="contract"||e==="holdout"?"ext":"play",w:this.wk+4,v:t.ss?.[z.snp]||0},t.ho=0,a=12,o="He takes you at your word. Keep it within four weeks."):n==="explain"?(a=(s.pro+s.tmp-18)*.9+r.n()*3,o=a>0?"He understands and appreciates the honesty.":"He heard you, but he isn't convinced."):n==="praise"?(a=t.lr>=6.8?6:s.pro>12?-1:2,o=a>3?"He walks out lifted.":"He doesn't think he has earned it."):n==="push"?(a=s.amb>11&&s.tmp>8?5:-6,o=a>0?"He likes the challenge.":"He reacts badly to being called out."):n==="firm"&&(a=s.tmp>12?1:-11,o=a>0?"He accepts it.":"He storms out."),t.mor=at(t.mor+a,0,100),t.tk=this.y*100+this.wk,o}teamTalk(t,e){let n=this.hum[0],s=this.rng,r=this.T[n],a=t.f,o=0,c=0;for(let h of r.pl.slice(0,60)){let d=xn(h),u=a+(d.pro-10)*.05+(t.h&&d.tmp<7?-1:0)+s.n()*.5;u>.3?o++:u<-.3&&c++,h.mor=at(h.mor+at(u,-1.5,1.5),0,100)}let l=r.pl.length;return{g:o,b:c,v:at((o-c)/l*2.2,-2,2)}}press(t,e,n){let s=[],r=e>n,a=this.hum[0],o=this.T[a],c=this.P.get(t.mv),l=o.pl.filter(h=>h.lr&&h.lr<5.2&&h.o>72).sort((h,d)=>h.lr-d.lr)[0];r&&e-n>=17?s.push({q:"A dominant win. Is this team a contender?",a:[["We can beat anyone.",{mor:1.5,own:-1,fan:2}],["One week at a time.",{mor:.3}],["We still made too many mistakes.",{mor:-1,pro:1}]]}):!r&&n-e>=17?s.push({q:"That got out of hand. What went wrong?",a:[["That's on me.",{mor:2,own:-1.5}],["The players know it wasn't good enough.",{mor:-2,own:1}],["We were beaten by a better team.",{mor:0,fan:-2}]]}):s.push(r?{q:"A tight one. What got you over the line?",a:[["Character in that locker room.",{mor:2}],["The game plan worked.",{mor:-.5,own:1}],["Some luck, honestly.",{mor:-1,fan:1}]]}:{q:"So close. How do you respond?",a:[["I'm proud of the effort.",{mor:2}],["Close isn't good enough here.",{mor:-1,own:1,pro:1}],["The officials didn't help.",{mor:1,own:-2,fan:2}]]}),l?s.push({q:`${l.n} had a rough day. Is his place in question?`,p:l.id,a:[["He has my full backing.",{p:7}],["Everyone competes for their job.",{p:-3,pro:1}],["He has to be better.",{p:-9,own:.5}]]}):c&&c.t===a&&s.push({q:`${c.n} was outstanding. How good can he be?`,p:c.id,a:[["Among the best in the league.",{p:7}],["He's doing his job.",{p:0}],["He can still improve a lot.",{p:-1,pro:1}]]}),o.streak<=-3&&s.push({q:"That's another loss. Do you feel your job is at risk?",a:[["I'm only thinking about next week.",{own:1}],["I believe in what we're building.",{mor:1.5}],["That's a question for the owner.",{own:-3}]]}),this.msg("Press conference","Reporters are waiting for you after the game.",{a:"press",qs:s,act:1})}mkStaff(t,e){let n=this.rng,s=Qd(),r=s[n.i(0,s.length-1)].split(" "),a=s[n.i(0,s.length-1)].split(" ");return{k:t,n:r[0]+" "+a.slice(1).join(" "),r:at(Math.round(e),1,20),ag:n.i(34,66)}}staffInit(){let t=this.rng;this.staff={};for(let e in js)this.staff[e]=this.mkStaff(e,t.i(8,13));this.staffPool()}staffPool(){let t=this.rng;this.pool=[];for(let e in js)for(let n=0;n<3;n++)this.pool.push(this.mkStaff(e,at(9+t.n()*4.2,3,19)));if(this.staff)for(let e in this.staff)++this.staff[e].ag>69&&(this.staff[e]=this.mkStaff(e,8))}wage(t){return .25*Math.pow(1.17,t.r)}budget(){let t=this.T[this.hum[0]];return 7+t.own*.045+t.fan*.03}payroll(){return Object.values(this.staff).reduce((t,e)=>t+this.wage(e),0)}hire(t){let e=this.pool[t],n=this.staff[e.k];return this.payroll()-this.wage(n)+this.wage(e)>this.budget()?0:(this.staff[e.k]=e,this.pool.splice(t,1),this.pool.push(n),1)}ranks(){let t={pts:n=>n[1]/n[0],yd:n=>n[3]/n[0],ypp:n=>n[3]/n[2],py:n=>n[4]/n[0],ry:n=>n[5]/n[0],td3:n=>n[9]/Math.max(1,n[10])*100,to:n=>n[7]/n[0],sk:n=>n[8]/n[0]},e=this.T.map(()=>[{},{}]);for(let n of[0,1])for(let s in t){let r=this.T.map((o,c)=>[c,o.ts?t[s](o.ts[n]):null]).filter(o=>o[1]!=null),a=(s==="to"||s==="sk")!=(n===1);r.sort((o,c)=>a?o[1]-c[1]:c[1]-o[1]).forEach(([o,c],l)=>e[o][n][s]=[c,l+1])}return e}report(t){let e=x=>{let _=tn(x);return(x.pos==="RB"||x.pos==="FB"?_[5]:_[4])??_[1]??0},n=this.T[t],s=n.pl.filter(x=>!x.inj),r=(x,_)=>s.filter(T=>T.pos===x).sort((T,A)=>A.o-T.o).slice(0,_),a=(x,_)=>this.T.map(T=>T.pl.filter(A=>A.pos===x&&!A.inj).sort((A,w)=>w.o-A.o).slice(0,_).reduce((A,w)=>A+w.o,0)/_),o=[["Quarterback","QB",1],["Backfield","RB",2],["Receivers","WR",3],["Tight end","TE",1],["Tackles","OT",2],["Guards","OG",2],["Pass rush","EDGE",2],["Interior line","DT",2],["Linebackers","LB",3],["Cornerbacks","CB",3],["Safeties","S",2]].map(([x,_,T])=>{let A=a(_,T);return[x,[...A].sort((w,y)=>y-w).indexOf(A[t])+1,_]}).sort((x,_)=>x[1]-_[1]),c=r("QB",1)[0],l=c&&tn(c),h=s.filter(x=>["WR","TE","RB"].includes(x.pos)).sort((x,_)=>e(_)-e(x))[0],d=r("RB",4).sort((x,_)=>(tn(_)[4]??tn(_)[0])-(tn(x)[4]??tn(x)[0]))[0],u=s.filter(x=>["EDGE","DT"].includes(x.pos)).sort((x,_)=>dn(_).psr-dn(x).psr)[0],f=[],m=n.tac;c&&l[0]>65&&f.push(["spy",`${c.n} takes off on ${Math.round(l[0]/10)}% of his dropbacks. A spy keeps him in the pocket.`]),h&&e(h)>=24&&f.push(["dbl",`${h.n} gets about ${Math.round(e(h))}% of the throws. Doubling him makes someone else beat you.`]),h&&h.pos==="WR"&&h.o>=88&&f.push(["shadow",`Put your best corner on ${h.n} wherever he lines up.`]),m.dp>62&&f.push(["","They throw deep more than most. Playing more zone keeps bodies over the top."]),m.ps<48?f.push(["","They run on most early downs. Expect heavy fronts and play action."]):m.ps>60&&f.push(["","They throw first. Your nickel and dime corners will be busy."]),m.bl>34&&f.push(["","They blitz a lot. Quick throws and screens punish it."]);let b=o[o.length-1],g=["EDGE","DT","LB","CB","S"],p=o.filter(x=>g.includes(x[2])).pop();return f.push(["",{CB:"Their corners are the soft spot. Take your shots outside.",S:"Their safeties are the soft spot. Attack the middle and the seams.",LB:"Their linebackers are the soft spot. Use your backs and tight ends.",DT:"Their interior line is the soft spot. Run inside.",EDGE:"Their edge is the soft spot. Your quarterback should have time."}[p[2]]]),{U:o,qb:c,rc:h,rb:d,rs:u,tip:f,w:b}}real(t){let e=me.s[this.y],n=e&&t.id<1e6?e.ix.get(t.id):null;return n==null?null:e.r[9][n]}realRec(t){let e=me.s[this.y],n=e?e.t.indexOf(this.T[t].ab):-1;return n<0?null:e.real[n]}async upgrade(){let t=await Ce(this.y)||await Ce(Math.max(...me.years));if(this.env=t.env,this.v>=3)return;if(this.v===2){for(let n of this.T)for(let s of n.pl){let r=s.id<1e6?t.ix.get(s.id):null;r!=null&&(s.tn=t.r[11][r])}this.initX?.(t),this.phase==="camp"&&(this.phase="cuts");return}for(let n of[...this.P.values(),...this.cls]){let s=n.id<1e6?t.ix.get(n.id):null;s!=null&&(n.sty=t.fx&&t.fx[n.id]?Ts(t.r[10][s],t.fx[n.id]):t.r[10][s],n.tn=t.r[11][s],n._a=null)}let e=await Ce(this.y+1);if(e)for(let n of this.cls){let s=e.ix.get(n.id);s!=null&&(n.sty=e.r[10][s],n.tn=e.r[11][s])}this.T.forEach((n,s)=>{let r=t.t.indexOf(n.ab);if(r>=0){let a=Hl(t,r,this.y);this.human(s)?(n.tac.gun=a.gun,n.tac.q=a.q):n.tac=a}}),this.staffInit(),this.initX?.(t),this.phase==="camp"&&(this.phase="cuts")}answer(t,e){let n=this.T[this.hum[0]];if(e.mor)for(let s of n.pl)s.mor=at(s.mor+e.mor,0,100);if(e.own&&(n.own=at(n.own+e.own,0,100)),e.fan&&(n.fan=at(n.fan+e.fan,0,100)),e.p!=null&&t.p){let s=this.P.get(t.p);s&&(s.mor=at(s.mor+e.p,0,100))}if(e.pro)for(let s of n.pl)xn(s).pro>13&&(s.mor=at(s.mor+1,0,100))}save(){let t=n=>{let s={};for(let r in n){let a=n[r];a==null||a===0||a===""||r==="e"&&a===100||Array.isArray(a)&&!a.length||r==="_a"||(s[r]=typeof a=="number"?Math.round(a*1e3)/1e3:a)}if(n.id<1e6)for(let r of["n","h","w","dy","rd","f40"])(r!=="dy"||n.dy===ss(n.id,"dy"))&&delete s[r];return n.c&&(s.c={y:n.c.y,s:+n.c.s.toFixed(3),b:+n.c.b.toFixed(3)}),s},e={...this};return delete e._r,delete e.env,e.rs=this.rng.s,delete e.P,e.T=this.T.map(n=>({...n,pl:n.pl.map(t)})),e.FA=this.FA.map(t),e.cls=this.cls.map(t),this.dl&&(e.dl=this.dl.map(n=>{let s=this.picks.indexOf(n);return s>=0?s:n})),JSON.stringify(e)}static load(t){let e=JSON.parse(t),n=new i,s=r=>({...r.id<1e6?n.mk0(r.id):{},mor:0,o:60,pt:60,e:100,inj:0,ar:0,no:0,pk:0,rd:0,f40:0,...r,ag:r.ag,t:r.t??0});Object.assign(n,e),n._r=new Xs(1),n._r.s=e.rs,n.T=e.T.map((r,a)=>({...r,pl:r.pl.map(o=>({...s(o),t:a}))})),n.FA=e.FA.map(r=>({...s(r),t:-1})),n.cls=e.cls.map(r=>({...s(r),t:-1}));for(let r of n.T)for(let a of r.pl)n.P.set(a.id,a);for(let r of n.FA)n.P.set(r.id,r);return e.dl&&(n.dl=e.dl.map(r=>typeof r=="number"?n.picks[r]:r).filter(Boolean)),n}mk0(t){let e=n=>ss(t,n);return{n:e("n"),h:e("h"),w:e("w"),dy:e("dy"),rd:e("rd"),pk:e("pk"),f40:e("f40"),by:e("by"),pos:_n[e("pos")]}}};var Id={};Tp(Id,{V:()=>Z,art:()=>ta,dbg:()=>F1,open:()=>Cl,party:()=>kd,say:()=>sa});var Iu=0,wh=1,Lu=2;var Wa=1,Du=2,Vr=3,Fs=0,Nn=1,Jn=2,sr=0,Wr=1,Sh=2,Th=3,Ah=4,Nu=5;var rr=100,Fu=101,Ou=102,Bu=103,Uu=104,zu=200,$u=201,Gu=202,Hu=203,Eh=204,Rh=205,Vu=206,Wu=207,qu=208,Xu=209,Yu=210,ju=211,Ku=212,Zu=213,Ju=214,Zo=0,Jo=1,Qo=2,Fr=3,tc=4,ec=5,nc=6,ic=7,qa=0,Qu=1,tf=2,qi=0,Ch=1,Ph=2,kh=3,Ih=4,Lh=5,Dh=6,Nh=7;var Fh=300,gs=301,Os=302,Xa=303,Ya=304,sc=1e3,Fi=1001,rc=1002,Ke=1003,Rc=1004;var Oh=1005;var Ln=1006,ef=1007;var ar=1008;var Gn=1009,Bh=1010,Uh=1011,qr=1012,Cc=1013,Ai=1014,Qn=1015,Ei=1016,Pc=1017,kc=1018,or=1020,zh=35902,$h=35899,Gh=1021,Hh=1022,Ri=1023,Bi=1026,Xi=1027,Ic=1028,Lc=1029,Bs=1030,Dc=1031;var Nc=1033,ja=33776,Ka=33777,Za=33778,Ja=33779,Fc=35840,Oc=35841,Bc=35842,Uc=35843,zc=36196,$c=37492,Gc=37496,Hc=37488,Vc=37489,Qa=37490,Wc=37491,qc=37808,Xc=37809,Yc=37810,jc=37811,Kc=37812,Zc=37813,Jc=37814,Qc=37815,tl=37816,el=37817,nl=37818,il=37819,sl=37820,rl=37821,al=36492,ol=36494,cl=36495,ll=36283,hl=36284,to=36285,dl=36286;var ba=2300,ac=2301,jo=2302,mh=2303,gh=2400,yh=2401,xh=2402;var nf=3200;var eo=0,sf=1,ys="",pn="srgb",Ma="srgb-linear",wa="linear",Re="srgb";var Ko=7680;var rf=519,af=512,of=513,cf=514,Vh=515,lf=516,hf=517,Wh=518,qh=519,df=35044,Xh=35048;var Yh="300 es",fi=2e3,Or=2001;function Op(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bp.Float16Array=Float16Array);function Up(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uf(){let i=Sa("canvas");return i.style.display="block",i}var nu={},Br=null;function jh(...i){let t="THREE."+i.shift();Br?Br("log",t,...i):console.log(t,...i)}function ff(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=ff(i);let t="THREE."+i.shift();if(Br)Br("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=ff(i);let t="THREE."+i.shift();if(Br)Br("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Oi(...i){let t=i.join(" ");t in nu||(nu[t]=!0,ne(...i))}function pf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mf={[Zo]:Zo,[Qo]:nc,[tc]:tc,[Fr]:ec,[Jo]:Jo,[nc]:Qo,[ic]:ic,[ec]:Fr},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wl=Math.PI/180,oc=180/Math.PI;function no(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function zp(i,t){return(i%t+t)%t}function ql(i,t,e){return(1-e)*i+e*t}function ul(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $p(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ed=class ed{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ed.prototype.isVector2=!0;var ue=ed,zi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],b=r[a+3];if(d!==b||c!==u||l!==f||h!==m){let g=c*u+l*f+h*m+d*b;g<0&&(u=-u,f=-f,m=-m,b=-b,g=-g);let p=1-o;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);p=Math.sin(p*x)/_,o=Math.sin(o*x)/_,c=c*p+u*o,l=l*p+f*o,h=h*p+m*o,d=d*p+b*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+m*o,d=d*p+b*o;let x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-o*f,t[e+2]=l*m+h*f+o*u-c*d,t[e+3]=h*m-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nd=class nd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nd.prototype.isVector3=!0;var nt=nd,Xl=new nt,iu=new zi,id=class id{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],b=s[0],g=s[3],p=s[6],x=s[1],_=s[4],T=s[7],A=s[2],w=s[5],y=s[8];return r[0]=a*b+o*x+c*A,r[3]=a*g+o*_+c*w,r[6]=a*p+o*T+c*y,r[1]=l*b+h*x+d*A,r[4]=l*g+h*_+d*w,r[7]=l*p+h*T+d*y,r[2]=u*b+f*x+m*A,r[5]=u*g+f*_+m*w,r[8]=u*p+f*T+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return t[0]=d*b,t[1]=(s*l-h*n)*b,t[2]=(o*n-s*a)*b,t[3]=u*b,t[4]=(h*e-s*c)*b,t[5]=(s*r-o*e)*b,t[6]=f*b,t[7]=(n*c-l*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yl.makeScale(t,e)),this}rotate(t){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yl.makeRotation(-t)),this}translate(t,e){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};id.prototype.isMatrix3=!0;var se=id,Yl=new se,su=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:t,whitePoint:n,transfer:wa,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var ye=Hp();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,cc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=Sa("canvas")),br.width=t.width,br.height=t.height;let s=br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vp=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=no(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jl(s[a].image)):r.push(jl(s[a]))}else r=jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Wp=0,Kl=new nt,Dn=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=Ln,a=ar,o=Ri,c=Gn,l=i.DEFAULT_ANISOTROPY,h=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=no(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sc:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sc:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Fh;Dn.DEFAULT_ANISOTROPY=1;var sd=class sd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,T=(f+1)/2,A=(p+1)/2,w=(h+u)/4,y=(d+b)/4,v=(m+g)/4;return _>T&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=y/n):T>A?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=w/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=y/r,s=v/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-b)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sd.prototype.isVector4=!0;var Oe=sd,lc=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends lc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ta=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ec=class Ec{constructor(t,e,n,s,r,a,o,c,l,h,d,u,f,m,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,f,m,b,g)}set(t,e,n,s,r,a,o,c,l,h,d,u,f,m,b,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ec().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),a=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,b=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-b*l,e[9]=-o*c,e[2]=b-u*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,m=l*h,b=l*d;e[0]=u+b*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=b+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,m=l*h,b=l*d;e[0]=u-b*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,b=o*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+b,e[1]=c*d,e[5]=b*l+u,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*l,m=o*c,b=o*l;e[0]=c*h,e[4]=b-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-b*d}else if(t.order==="XZY"){let u=a*c,f=a*l,m=o*c,b=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+b,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=b*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qp,t,Xp)}lookAt(t,e,n){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),As.crossVectors(n,Xn),As.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),As.crossVectors(n,Xn)),As.normalize(),bo.crossVectors(Xn,As),s[0]=As.x,s[4]=bo.x,s[8]=Xn.x,s[1]=As.y,s[5]=bo.y,s[9]=Xn.y,s[2]=As.z,s[6]=bo.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],b=n[6],g=n[10],p=n[14],x=n[3],_=n[7],T=n[11],A=n[15],w=s[0],y=s[4],v=s[8],I=s[12],S=s[1],P=s[5],O=s[9],N=s[13],D=s[2],X=s[6],$=s[10],K=s[14],H=s[3],B=s[7],tt=s[11],pt=s[15];return r[0]=a*w+o*S+c*D+l*H,r[4]=a*y+o*P+c*X+l*B,r[8]=a*v+o*O+c*$+l*tt,r[12]=a*I+o*N+c*K+l*pt,r[1]=h*w+d*S+u*D+f*H,r[5]=h*y+d*P+u*X+f*B,r[9]=h*v+d*O+u*$+f*tt,r[13]=h*I+d*N+u*K+f*pt,r[2]=m*w+b*S+g*D+p*H,r[6]=m*y+b*P+g*X+p*B,r[10]=m*v+b*O+g*$+p*tt,r[14]=m*I+b*N+g*K+p*pt,r[3]=x*w+_*S+T*D+A*H,r[7]=x*y+_*P+T*X+A*B,r[11]=x*v+_*O+T*$+A*tt,r[15]=x*I+_*N+T*K+A*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],b=t[7],g=t[11],p=t[15],x=c*f-l*u,_=o*f-l*d,T=o*u-c*d,A=a*f-l*h,w=a*u-c*h,y=a*d-o*h;return e*(b*x-g*_+p*T)-n*(m*x-g*A+p*w)+s*(m*_-b*A+p*y)-r*(m*T-b*w+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],b=t[13],g=t[14],p=t[15],x=e*o-n*a,_=e*c-s*a,T=e*l-r*a,A=n*c-s*o,w=n*l-r*o,y=s*l-r*c,v=h*b-d*m,I=h*g-u*m,S=h*p-f*m,P=d*g-u*b,O=d*p-f*b,N=u*p-f*g,D=x*N-_*O+T*P+A*S-w*I+y*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/D;return t[0]=(o*N-c*O+l*P)*X,t[1]=(s*O-n*N-r*P)*X,t[2]=(b*y-g*w+p*A)*X,t[3]=(u*w-d*y-f*A)*X,t[4]=(c*S-a*N-l*I)*X,t[5]=(e*N-s*S+r*I)*X,t[6]=(g*T-m*y-p*_)*X,t[7]=(h*y-u*T+f*_)*X,t[8]=(a*O-o*S+l*v)*X,t[9]=(n*S-e*O-r*v)*X,t[10]=(m*w-b*T+p*x)*X,t[11]=(d*T-h*w-f*x)*X,t[12]=(o*I-a*P-c*v)*X,t[13]=(e*P-n*I+s*v)*X,t[14]=(b*_-m*A-g*x)*X,t[15]=(h*A-d*_+u*x)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,m=r*d,b=a*h,g=a*d,p=o*d,x=c*l,_=c*h,T=c*d,A=n.x,w=n.y,y=n.z;return s[0]=(1-(b+p))*A,s[1]=(f+T)*A,s[2]=(m-_)*A,s[3]=0,s[4]=(f-T)*w,s[5]=(1-(u+p))*w,s[6]=(g+x)*w,s[7]=0,s[8]=(m+_)*y,s[9]=(g-x)*y,s[10]=(1-(u+b))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Mr.set(s[0],s[1],s[2]).length(),o=Mr.set(s[4],s[5],s[6]).length(),c=Mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let l=1/a,h=1/o,d=1/c;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,e.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=fi,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,b;if(c)m=r/(a-r),b=a*r/(a-r);else if(o===fi)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Or)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fi,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,b;if(c)m=1/(a-r),b=a/(a-r);else if(o===fi)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===Or)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ec.prototype.isMatrix4=!0;var we=Ec,Mr=new nt,bi=new we,qp=new nt(0,0,0),Xp=new nt(1,1,1),As=new nt,bo=new nt,Xn=new nt,au=new we,ou=new zi,$i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yp=0,cu=new nt,wr=new zi,rs=new we,Mo=new nt,ma=new nt,jp=new nt,Kp=new zi,lu=new nt(1,0,0),hu=new nt(0,1,0),du=new nt(0,0,1),uu={type:"added"},Zp={type:"removed"},Sr={type:"childadded",child:null},Zl={type:"childremoved",child:null},Jl=!0,Ql=!0,sn=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=no(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new $i,n=new zi,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new se}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Jl,this.matrixWorldAutoUpdate=Ql,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(ma,Mo,this.up):rs.lookAt(Mo,ma,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(rs),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zp),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql=t}};sn.DEFAULT_UP=new nt(0,1,0);var nr=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jp={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,n),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new nr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function th(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=zp(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=th(a,r,t+1/3),this.g=th(a,r,t),this.b=th(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return ye.workingToColorSpace(An.copy(this),t),Math.round(xe(An.r*255,0,255))*65536+Math.round(xe(An.g*255,0,255))*256+Math.round(xe(An.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=pn){ye.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(Zs),Mi.s===0&&(Mi.h=Zs.h),Zs.s===0&&(Zs.h=Mi.h);let n=ql(Mi.h,Zs.h,e),s=ql(Mi.s,Zs.s,e),r=ql(Mi.l,Zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new te;te.NAMES=gf;var Ea=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new te(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ra=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new nt,as=new nt,eh=new nt,os=new nt,Tr=new nt,Ar=new nt,fu=new nt,nh=new nt,ih=new nt,sh=new nt,rh=new Oe,ah=new Oe,oh=new Oe,Ca=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wi.subVectors(s,e),as.subVectors(n,e),eh.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(as),c=wi.dot(eh),l=as.dot(as),h=as.dot(eh),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,os.x),c.addScaledVector(a,os.y),c.addScaledVector(o,os.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return rh.setScalar(0),ah.setScalar(0),oh.setScalar(0),rh.fromBufferAttribute(t,e),ah.fromBufferAttribute(t,n),oh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(rh,r.x),a.addScaledVector(ah,r.y),a.addScaledVector(oh,r.z),a}static isFrontFacing(t,e,n,s){return wi.subVectors(n,e),as.subVectors(t,e),wi.cross(as).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),as.subVectors(this.a,this.b),wi.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Tr.subVectors(s,n),Ar.subVectors(r,n),nh.subVectors(t,n);let c=Tr.dot(nh),l=Ar.dot(nh);if(c<=0&&l<=0)return e.copy(n);ih.subVectors(t,s);let h=Tr.dot(ih),d=Ar.dot(ih);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Tr,a);sh.subVectors(t,r);let f=Tr.dot(sh),m=Ar.dot(sh);if(m>=0&&f<=m)return e.copy(r);let b=f*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Ar,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return fu.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(fu,o);let p=1/(g+b+u);return a=b*p,o=u*p,e.copy(n).addScaledVector(Tr,a).addScaledVector(Ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ga),So.subVectors(this.max,ga),Er.subVectors(t.a,ga),Rr.subVectors(t.b,ga),Cr.subVectors(t.c,ga),!ch(Qp,Er,Rr,Cr,So)))return!1;Es.subVectors(Rr,Er),Rs.subVectors(Cr,Rr),Js.subVectors(Er,Cr);let e=[0,-Es.z,Es.y,0,-Rs.z,Rs.y,0,-Js.z,Js.y,Es.z,0,-Es.x,Rs.z,0,-Rs.x,Js.z,0,-Js.x,-Es.y,Es.x,0,-Rs.y,Rs.x,0,-Js.y,Js.x,0];return ch(e,Er,Rr,Cr,So)?(To.crossVectors(Es,Rs),e=[To.x,To.y,To.z],ch(e,Er,Rr,Cr,So)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cs=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Si=new nt,wo=new Gi,Er=new nt,Rr=new nt,Cr=new nt,Es=new nt,Rs=new nt,Js=new nt,ga=new nt,So=new nt,To=new nt,Qs=new nt,Qp=[1,0,0,0,1,0,0,0,1];function ch(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qs.fromArray(i,r);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),c=t.dot(Qs),l=e.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var on=new nt,Ao=new ue,tm=0,In=class extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=df,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=t!==void 0?Kh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$p(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gp(t,this.array)}};var Pa=class extends In{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ka=class extends In{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends In{constructor(t,e,n){super(new Float32Array(t),e,n)}},em=new Gi,ya=new nt,lh=new nt,ds=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):em.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ya.subVectors(t,this.center);let e=ya.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ya,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ya.copy(t.center).add(lh)),this.expandByPoint(ya.copy(t.center).sub(lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nm=0,ui=new we,hh=new sn,Pr=new nt,Yn=new Gi,xa=new Gi,Di=new nt,Eo=new nt,Ro=new nt,bn=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=no(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Op(t)?ka:Pa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,n){return ui.makeTranslation(t,e,n),this.applyMatrix4(ui),this}scale(t,e,n){return ui.makeScale(t,e,n),this.applyMatrix4(ui),this}lookAt(t){return hh.lookAt(t),hh.updateMatrix(),this.applyMatrix4(hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Eo.addVectors(this.boundingBox.min,Yn.min),Ro.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Eo),this.boundingBox.expandByPoint(Ro)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(Eo.addVectors(Yn.min,xa.min),Ro.addVectors(Yn.max,xa.max),Yn.expandByPoint(Eo),Yn.expandByPoint(Ro)):(Yn.expandByPoint(xa.min),Yn.expandByPoint(xa.max))}Yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Di));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Di.fromBufferAttribute(o,l),c&&(Pr.fromBufferAttribute(t,l),Di.add(Pr)),s=Math.max(s,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new In(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new nt,c[I]=new nt;let h=new nt,d=new nt,u=new nt,f=new ue,m=new ue,b=new ue,g=new nt,p=new nt;function x(I,S,P){l[I]=l[S]=l[P]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,P),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,S),b.fromBufferAttribute(r,P),d.sub(h),u.sub(h),m.sub(f),b.sub(f);let O=1/(m.x*b.y-b.x*m.y);isFinite(O)&&(g.copy(d).multiplyScalar(b.y).addScaledVector(u,-m.y).multiplyScalar(O),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-b.x).multiplyScalar(O),o[I].add(g),o[S].add(g),o[P].add(g),c[I].add(p),c[S].add(p),c[P].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,S=_.length;I<S;++I){let P=_[I],O=P.start,N=P.count;for(let D=O,X=Math.min(t.count,O+N);D<X;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let T=new nt,A=new nt,w=new nt,y=new nt;function v(I){w.fromBufferAttribute(s,I),y.copy(w);let S=o[I];T.copy(S),T.sub(w.multiplyScalar(w.dot(S))).normalize(),T.lengthSq()===0&&(Math.abs(y.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(y,T).normalize()),A.crossVectors(y,S);let O=A.dot(c[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,O)}for(let I=0,S=n.count;I<S;++I)l[I]&&v(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new nt,r=new nt,a=new nt,o=new nt,c=new nt,l=new nt,h=new nt,d=new nt;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),b=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new In(u,h,d)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dh=new nt,im=new nt,sm=new se,Ti=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dh.subVectors(n,e).cross(im.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sm.getNormalMatrix(t),s=this.coplanarPoint(dh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rm=0,Hi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=no(),this.name="",this.type="Material",this.blending=Wr,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Rh,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ls=new nt,uh=new nt,Co=new nt,Po=new nt,Ia=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uh.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Po.copy(this.origin).sub(uh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Co),o=Po.dot(this.direction),c=-Po.dot(Co),l=Po.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*c-o,u=a*o-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let b=1/h;d*=b,u*=b,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(uh).addScaledVector(Co,u),f}intersectSphere(t,e){if(t.radius<0)return null;ls.subVectors(t.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,b=e.y-a.y,g=e.z-a.z,p=n.x-a.x,x=n.y-a.y,_=n.z-a.z,T=Math.abs(c),A=Math.abs(l),w=Math.abs(h),y,v,I,S,P,O,N,D,X,$,K,H;if(T>=A&&T>=w?(I=c,O=d,X=m,H=p,c>=0?(y=l,v=h,S=u,P=f,N=b,D=g,$=x,K=_):(y=h,v=l,S=f,P=u,N=g,D=b,$=_,K=x)):A>=w?(I=l,O=u,X=b,H=x,l>=0?(y=h,v=c,S=f,P=d,N=g,D=m,$=_,K=p):(y=c,v=h,S=d,P=f,N=m,D=g,$=p,K=_)):(I=h,O=f,X=g,H=_,h>=0?(y=c,v=l,S=d,P=u,N=m,D=b,$=p,K=x):(y=l,v=c,S=u,P=d,N=b,D=m,$=x,K=p)),I===0)return null;let B=y/I,tt=v/I,pt=1/I,wt=S-B*O,Ot=P-tt*O,V=N-B*X,ot=D-tt*X,xt=$-B*H,Tt=K-tt*H,bt=xt*ot-Tt*V,Vt=wt*Tt-Ot*xt,Xe=V*Ot-ot*wt;if(s){if(bt<0||Vt<0||Xe<0)return null}else if((bt<0||Vt<0||Xe<0)&&(bt>0||Vt>0||Xe>0))return null;let Xt=bt+Vt+Xe;if(Xt===0)return null;let ge=pt*(bt*O+Vt*X+Xe*H);return(Xt>0?ge<0:ge>0)?null:this.at(ge/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vi=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pu=new we,tr=new Ia,ko=new ds,mu=new nt,Io=new nt,Lo=new nt,Do=new nt,gu=new nt,yu=new nt,xu=new nt,No=new ue,Fo=new ue,Oo=new ue,fh=new Oe,Bo=new Oe,vu=new nt,Uo=new nt,Fe=class extends sn{constructor(t=new bn,e=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Bo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(fh.fromBufferAttribute(a[l],e),o?Bo.addScaledVector(fh,d):Bo.addScaledVector(fh.sub(n),d))}n.add(Bo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(ko.containsPoint(tr.origin)===!1&&(tr.intersectSphere(ko,mu)===null||tr.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),tr.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){let g=u[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let T=x,A=_;T<A;T+=3){let w=o.getX(T),y=o.getX(T+1),v=o.getX(T+2);s=zo(this,p,t,n,l,h,d,w,y,v),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let x=o.getX(g),_=o.getX(g+1),T=o.getX(g+2);s=zo(this,a,t,n,l,h,d,x,_,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){let g=u[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let T=x,A=_;T<A;T+=3){let w=T,y=T+1,v=T+2;s=zo(this,p,t,n,l,h,d,w,y,v),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let x=g,_=g+1,T=g+2;s=zo(this,a,t,n,l,h,d,x,_,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function am(i,t,e,n,s,r,a,o){let c;if(t.side===Nn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Fs,o),c===null)return null;Uo.copy(o),Uo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Uo);return l<e.near||l>e.far?null:{distance:l,point:Uo.clone(),object:i}}function zo(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Io),i.getVertexAttribute("position",c,Lo),i.getVertexAttribute("position",l,Do);let h=am(i,t,e,n,Io,Lo,Do,vu);if(h){let d=new nt;Ca.getBarycoord(vu,Io,Lo,Do,d),s&&(i.getVertexAttribute("uv",o,No),i.getVertexAttribute("uv",c,Fo),i.getVertexAttribute("uv",l,Oo),h.uv=new ue().addScaledVector(No,d.x).addScaledVector(Fo,d.y).addScaledVector(Oo,d.z)),r&&(i.getVertexAttribute("uv1",o,No),i.getVertexAttribute("uv1",c,Fo),i.getVertexAttribute("uv1",l,Oo),h.uv1=new ue().addScaledVector(No,d.x).addScaledVector(Fo,d.y).addScaledVector(Oo,d.z)),a&&(i.getVertexAttribute("normal",o,gu),i.getVertexAttribute("normal",c,yu),i.getVertexAttribute("normal",l,xu),h.normal=new nt().addScaledVector(gu,d.x).addScaledVector(yu,d.y).addScaledVector(xu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new nt,materialIndex:0};Ca.getNormal(Io,Lo,Do,u.normal),h.face=u,h.barycoord=d}return h}var La=class extends Dn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ke,h=Ke,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Da=class extends In{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new we,_u=new we,$o=[],bu=new Gi,om=new we,va=new Fe,_a=new ds,us=class extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Da(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,om)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),bu.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),_a.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(_a)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(n),t.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),_u.multiplyMatrices(n,kr),va.matrixWorld=_u,va.raycast(t,$o);for(let a=0,o=$o.length;a<o;a++){let c=$o[a];c.instanceId=r,c.object=this,e.push(c)}$o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new La(new Float32Array(s*this.count),s,this.count,Ic,Qn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},er=new ds,cm=new ue(.5,.5),Go=new nt,Ps=class{constructor(t=new Ti,e=new Ti,n=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],b=r[9],g=r[10],p=r[11],x=r[12],_=r[13],T=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,p-m,A-x).normalize(),s[1].setComponents(l+a,f+h,p+m,A+x).normalize(),s[2].setComponents(l+o,f+d,p+b,A+_).normalize(),s[3].setComponents(l-o,f-d,p-b,A-_).normalize(),n)s[4].setComponents(c,u,g,T).normalize(),s[5].setComponents(l-c,f-u,p-g,A-T).normalize();else if(s[4].setComponents(l-c,f-u,p-g,A-T).normalize(),e===fi)s[5].setComponents(l+c,f+u,p+g,A+T).normalize();else if(e===Or)s[5].setComponents(c,u,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){er.center.set(0,0,0);let e=cm.distanceTo(t.center);return er.radius=.7071067811865476+e,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mu=new we,dc=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ps),n[s].setFromProjectionMatrix(Mu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ir=class extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wu=new we,vh=new Ia,Ho=new ds,Vo=new nt,$r=class extends sn{constructor(t=new bn,e=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;wu.copy(s).invert(),vh.copy(t.ray).applyMatrix4(wu);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=u,b=f;m<b;m++){let g=l.getX(m);Vo.fromBufferAttribute(d,g),Su(Vo,g,c,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,b=f;m<b;m++)Vo.fromBufferAttribute(d,m),Su(Vo,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Su(i,t,e,n,s,r,a){let o=vh.distanceSqToPoint(i);if(o<e){let c=new nt;vh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Na=class extends Dn{constructor(t=[],e=gs,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ks=class extends Dn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fs=class extends Dn{constructor(t,e,n=Ai,s,r,a,o=Ke,c=Ke,l,h=Bi,d=1){if(h!==Bi&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fa=class extends fs{constructor(t,e=Ai,n=gs,s,r,a=Ke,o=Ke,c,l=Bi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oa=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ps=class i extends bn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2));function m(b,g,p,x,_,T,A,w,y,v,I){let S=T/y,P=A/v,O=T/2,N=A/2,D=w/2,X=y+1,$=v+1,K=0,H=0,B=new nt;for(let tt=0;tt<$;tt++){let pt=tt*P-N;for(let wt=0;wt<X;wt++){let Ot=wt*S-O;B[b]=Ot*x,B[g]=pt*_,B[p]=D,l.push(B.x,B.y,B.z),B[b]=0,B[g]=0,B[p]=w>0?1:-1,h.push(B.x,B.y,B.z),d.push(wt/y),d.push(1-tt/v),K+=1}}for(let tt=0;tt<v;tt++)for(let pt=0;pt<y;pt++){let wt=u+pt+X*tt,Ot=u+pt+X*(tt+1),V=u+(pt+1)+X*(tt+1),ot=u+(pt+1)+X*tt;c.push(wt,Ot,ot),c.push(Ot,V,ot),H+=6}o.addGroup(f,H,I),f+=H,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Gr=class i extends bn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,m=n*2+r,b=s+1,g=new nt,p=new nt;for(let x=0;x<=m;x++){let _=0,T=0,A=0,w=0;if(x<=n){let I=x/n,S=I*Math.PI/2;T=-h-t*Math.cos(S),A=t*Math.sin(S),w=-t*Math.cos(S),_=I*d}else if(x<=n+r){let I=(x-n)/r;T=-h+I*e,A=t,w=0,_=d+I*u}else{let I=(x-n-r)/n,S=I*Math.PI/2;T=h+t*Math.sin(S),A=t*Math.cos(S),w=t*Math.sin(S),_=d+u+I*d}let y=Math.max(0,Math.min(1,_/f)),v=0;x===0?v=-.5/s:x===m&&(v=.5/s);for(let I=0;I<=s;I++){let S=I/s,P=S*Math.PI*2,O=Math.sin(P),N=Math.cos(P);p.x=-A*N,p.y=T,p.z=A*O,o.push(p.x,p.y,p.z),g.set(-A*N,w,A*O),g.normalize(),c.push(g.x,g.y,g.z),l.push(S+v,y)}if(x>0){let I=(x-1)*b;for(let S=0;S<s;S++){let P=I+S,O=I+S+1,N=x*b+S,D=x*b+S+1;a.push(P,O,N),a.push(O,D,N)}}}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ba=class i extends bn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new nt,h=new ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$n=class i extends bn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,b=[],g=n/2,p=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(f,2));function x(){let T=new nt,A=new nt,w=0,y=(e-t)/n;for(let v=0;v<=r;v++){let I=[],S=v/r,P=S*(e-t)+t;for(let O=0;O<=s;O++){let N=O/s,D=N*c+o,X=Math.sin(D),$=Math.cos(D);A.x=P*X,A.y=-S*n+g,A.z=P*$,d.push(A.x,A.y,A.z),T.set(X,y,$).normalize(),u.push(T.x,T.y,T.z),f.push(N,1-S),I.push(m++)}b.push(I)}for(let v=0;v<s;v++)for(let I=0;I<r;I++){let S=b[I][v],P=b[I+1][v],O=b[I+1][v+1],N=b[I][v+1];(t>0||I!==0)&&(h.push(S,P,N),w+=3),(e>0||I!==r-1)&&(h.push(P,O,N),w+=3)}l.addGroup(p,w,0),p+=w}function _(T){let A=m,w=new ue,y=new nt,v=0,I=T===!0?t:e,S=T===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),m++;let P=m;for(let O=0;O<=s;O++){let D=O/s*c+o,X=Math.cos(D),$=Math.sin(D);y.x=I*$,y.y=g*S,y.z=I*X,d.push(y.x,y.y,y.z),u.push(0,S,0),w.x=X*.5+.5,w.y=$*.5*S+.5,f.push(w.x,w.y),m++}for(let O=0;O<s;O++){let N=A+O,D=P+O;T===!0?h.push(D,D+1,N):h.push(D+1,D,N),v+=3}l.addGroup(p,v,T===!0?1:2),p+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pi=class i extends bn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],m=[],b=[],g=[];for(let p=0;p<h;p++){let x=p*u-a;for(let _=0;_<l;_++){let T=_*d-r;m.push(T,-x,0),b.push(0,0,1),g.push(_/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let _=x+l*p,T=x+l*(p+1),A=x+1+l*(p+1),w=x+1+l*p;f.push(_,T,w),f.push(T,A,w)}this.setIndex(f),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(b,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var mi=class i extends bn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new nt,u=new nt,f=[],m=[],b=[],g=[];for(let p=0;p<=n;p++){let x=[],_=p/n,T=a+_*o,A=t*Math.cos(T),w=Math.sqrt(t*t-A*A),y=0;p===0&&a===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let v=0;v<=e;v++){let I=v/e,S=s+I*r;d.x=-w*Math.cos(S),d.y=A,d.z=w*Math.sin(S),m.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),g.push(I+y,1-_),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let _=h[p][x+1],T=h[p][x],A=h[p+1][x],w=h[p+1][x+1];(p!==0||a>0)&&f.push(_,T,w),(p!==n-1||c<Math.PI)&&f.push(T,A,w)}this.setIndex(f),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(b,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ms=class i extends bn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new nt,f=new nt,m=new nt;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let p=0;p<=s;p++){let x=p/s*r;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(p/s),d.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=s;g++){let p=(s+1)*b+g-1,x=(s+1)*(b-1)+g-1,_=(s+1)*(b-1)+g,T=(s+1)*b+g;c.push(p,x,T),c.push(x,_,T)}this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Tu(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function Tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var yf={clone:cr,merge:En},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wi=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uc=class extends Wi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Is=class extends Hi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new te(16777215),this.specular=new te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Kn=class extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fc=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pc=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ir(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:r=t,o=2*e-n;break;case xh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yh:a=t,c=2*n-e;break;case xh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),b=m*m,g=b*m,p=-u*g+2*u*b-u*m,x=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*m+1,_=(-1-f)*g+(1.5+f)*b+.5*m,T=f*g-f*b;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+x*a[l+A]+_*a[c+A]+T*a[d+A];return r}},gc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},yc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xc=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),b=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*b+a[c+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let b=a[l+m],g=a[c+m],p=f*u+m*2,x=d[p],_=d[p+1],T=t*u+m*2,A=h[T],w=h[T+1],y=fm(n,e,x,A,s);r[m]=xf(y,b,_,w,g)}return r}};function xf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function um(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function fm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=um(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ir(e,this.TimeBufferType),this.values=Ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ir(t.times,Array),values:Ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Wo(t.settings)&&(n.settings={inTangents:Ir(t.settings.inTangents,Array),outTangents:Ir(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ba:e=this.InterpolantFactoryMethodDiscrete;break;case ac:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break;case mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ba;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return jo;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Wo(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Wo(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Qt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Up(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let b=e[d+m];if(b!==e[u+m]||b!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Eu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=ac;var Ds=class extends Zn{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=ba;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};vc.prototype.ValueTypeName="color";var _c=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};_c.prototype.ValueTypeName="number";var bc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)zi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ua=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends Zn{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=ba;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Mc.prototype.ValueTypeName="vector";var wc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new wc,Sc=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var za=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$a=class extends za{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ph=new we,Ru=new nt,Cu=new nt,Tc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ph,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qo=new nt,Xo=new zi,Ni=new nt,Ga=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qo,Xo,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Xo,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(qo,Xo,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Xo,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Cs=new nt,Pu=new ue,ku=new ue,kn=class extends Ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oc*2*Math.atan(Math.tan(Wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,ku),e.subVectors(ku,Pu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ha=class extends Ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_h=class extends Tc{constructor(){super(new Ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new _h}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Lr=-90,Dr=1,Hr=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(Lr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new kn(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let a=new kn(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let o=new kn(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let c=new kn(Lr,Dr,t,e);c.layers=this.layers,this.add(c);let l=new kn(Lr,Dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ac=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jh="\\[\\]\\.:\\/",pm=new RegExp("["+Jh+"]","g"),Qh="[^"+Jh+"]",mm="[^"+Jh.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",Qh),ym=/(WCOD+)?/.source.replace("WCOD",mm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),_m=new RegExp("^"+gm+ym+xm+vm+"$"),bm=["material","materials","bones","map"],Yo=["__proto__","constructor","prototype"],bh=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(t){let e=_m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yo.includes(n)||Yo.includes(e.objectIndex)||Yo.includes(s)||Yo.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=bh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ov=new Float32Array(1);var rd=class rd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};rd.prototype.isMatrix2=!0;var Mh=rd;function td(i,t,e,n){let s=Mm(n);switch(e){case Gh:return i*t;case Ic:return i*t/s.components*s.byteLength;case Lc:return i*t/s.components*s.byteLength;case Bs:return i*t*2/s.components*s.byteLength;case Dc:return i*t*2/s.components*s.byteLength;case Hh:return i*t*3/s.components*s.byteLength;case Ri:return i*t*4/s.components*s.byteLength;case Nc:return i*t*4/s.components*s.byteLength;case ja:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:case Uc:return Math.max(i,16)*Math.max(t,8)/4;case Fc:case Bc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case $c:case Hc:case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gc:case Qa:case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case al:case ol:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ll:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case to:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(i){switch(i){case Gn:case Bh:return{byteLength:1,components:1};case qr:case Uh:case Ei:return{byteLength:2,components:1};case Pc:case kc:return{byteLength:2,components:4};case Ai:case Cc:case Qn:return{byteLength:4,components:1};case zh:case $h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $f(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sm(i){let t=new WeakMap;function e(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let b=u[f],g=u[m];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,b=u.length;m<b;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Um=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,g0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,M0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,w0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,D0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,lg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,kg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ig=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Lg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ug=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$g=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Wg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Qg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ty=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ey=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ny=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pe={alphahash_fragment:Tm,alphahash_pars_fragment:Am,alphamap_fragment:Em,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:km,aomap_pars_fragment:Im,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Nm,beginnormal_vertex:Fm,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:Um,clipping_planes_fragment:zm,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Hm,color_fragment:Vm,color_pars_fragment:Wm,color_pars_vertex:qm,color_vertex:Xm,common:Ym,defaultnormal_vertex:jm,displacementmap_pars_vertex:Km,displacementmap_vertex:Zm,emissivemap_fragment:Jm,emissivemap_pars_fragment:Qm,colorspace_fragment:t0,colorspace_pars_fragment:e0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:s0,envmap_pars_vertex:r0,envmap_physical_pars_fragment:g0,envmap_vertex:a0,fog_vertex:o0,fog_pars_vertex:c0,fog_fragment:l0,fog_pars_fragment:h0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:u0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:y0,lights_toon_pars_fragment:x0,lights_phong_fragment:v0,lights_phong_pars_fragment:_0,lights_physical_fragment:b0,lights_physical_pars_fragment:M0,lights_fragment_begin:w0,lights_fragment_maps:S0,lights_fragment_end:T0,lightprobes_pars_fragment:A0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:P0,map_fragment:k0,map_pars_fragment:I0,map_particle_fragment:L0,map_particle_pars_fragment:D0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:F0,morphinstance_vertex:O0,morphcolor_vertex:B0,morphnormal_vertex:U0,morphtarget_pars_vertex:z0,morphtarget_vertex:$0,normal_fragment_begin:G0,normal_fragment_maps:H0,normal_pars_fragment:V0,normal_pars_vertex:W0,normal_vertex:q0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:Z0,opaque_fragment:J0,packing:Q0,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:og,shadowmap_vertex:cg,shadowmask_pars_fragment:lg,skinbase_vertex:hg,skinning_pars_vertex:dg,skinning_vertex:ug,skinnormal_vertex:fg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:yg,transmission_fragment:xg,transmission_pars_fragment:vg,uv_pars_fragment:_g,uv_pars_vertex:bg,uv_vertex:Mg,worldpos_vertex:wg,background_vert:Sg,background_frag:Tg,backgroundCube_vert:Ag,backgroundCube_frag:Eg,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:kg,distance_vert:Ig,distance_frag:Lg,equirect_vert:Dg,equirect_frag:Ng,linedashed_vert:Fg,linedashed_frag:Og,meshbasic_vert:Bg,meshbasic_frag:Ug,meshlambert_vert:zg,meshlambert_frag:$g,meshmatcap_vert:Gg,meshmatcap_frag:Hg,meshnormal_vert:Vg,meshnormal_frag:Wg,meshphong_vert:qg,meshphong_frag:Xg,meshphysical_vert:Yg,meshphysical_frag:jg,meshtoon_vert:Kg,meshtoon_frag:Zg,points_vert:Jg,points_frag:Qg,shadow_vert:ty,shadow_frag:ey,sprite_vert:ny,sprite_frag:iy},ro=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ps(5,5,5),r=new Wi({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:sr});r.uniforms.tEquirect.value=e;let a=new Fe(s,r),o=e.minFilter;return e.minFilter===ar&&(e.minFilter=Ln),new Hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ml=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new Fe(new ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===gs||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gl(i,t,e){return new ro(i,{minFilter:ar,generateMipmaps:t,type:Ei,colorSpace:Ma,depthBuffer:e})}function Yr(i,t,e){return new Wi({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Nn,blending:sr,depthTest:!1,depthWrite:!1})}function _f(i){return Yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bf(i){return Yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sy=256,Mf=256,ry=512,cd=class{constructor(t){this._cubeMapGenerator=new ml(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ul(6/r),16),sy),o=Math.min(2*a,Mf),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gl(a,!1,!1),n.texture.minFilter=Ln);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ay());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===gs||t.mapping===Os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ul(s),Mf),ry);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ay(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Dt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ji={basic:{uniforms:En([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:En([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:En([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:En([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:En([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new te(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:En([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:En([Dt.points,Dt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:En([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:En([Dt.common,Dt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:En([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:En([Dt.sprite,Dt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:En([Dt.common,Dt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:En([Dt.lights,Dt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ji.physical={uniforms:En([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var fl={r:0,b:0,g:0},oy=new we,Gf=new se;Gf.set(-1,0,0,0,1,0,0,0,1);function cy(i,t,e,n,s,r){let a=new te(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,m=null;function b(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let y=w.mapping;(y===gs||y===Os||y===Xa||y===Ya)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(A):w=t.get(w)}return w}function g(A){let w=A.background,y=f.get(A);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(A,y));let v=A.backgroundBlurriness;if(y.texture!==w||y.version!==w.pmremVersion||y.blurriness!==v){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new cd(i)),y.renderTarget=m.fromTexture(w,v,y.renderTarget),y.texture!==w&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),w.addEventListener("dispose",y.onTextureDispose),y.texture=w),y.version=w.pmremVersion,y.blurriness=v}return y.renderTarget.texture}function p(A){let w=!1,y=b(A);y===null?_(a,o):y&&y.isColor&&(_(y,1),w=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,w){let y=b(w);y&&y.isCubeTexture?(l===void 0&&(l=new Fe(new ps(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:cr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,I,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(oy.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Gf),l.material.toneMapped=ye.getTransfer(y.colorSpace)!==Re,(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Fe(new pi(2,2),new Wi({name:"BackgroundMaterial",uniforms:cr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ye.getTransfer(y.colorSpace)!==Re,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function _(A,w){A.getRGB(fl,Zh(i)),e.buffers.color.setClear(fl.r,fl.g,fl.b,w,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,_(a,o)},render:p,addToRenderList:x,dispose:T}}function ly(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,O,N,D,X){let $=!1,K=d(P,D,N,O);r!==K&&(r=K,l(r.object)),$=f(P,D,N,X),$&&m(P,D,N,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,T(P,O,N,D),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,O,N,D){let X=D.wireframe===!0,$=n[O.id];$===void 0&&($={},n[O.id]=$);let K=P.isInstancedMesh===!0?P.id:0,H=$[K];H===void 0&&(H={},$[K]=H);let B=H[N.id];B===void 0&&(B={},H[N.id]=B);let tt=B[X];return tt===void 0&&(tt=u(c()),B[X]=tt),tt}function u(P){let O=[],N=[],D=[];for(let X=0;X<e;X++)O[X]=0,N[X]=0,D[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,O,N,D){let X=r.attributes,$=O.attributes,K=0,H=N.getAttributes();for(let B in H)if(H[B].location>=0){let pt=X[B],wt=$[B];if(wt===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(wt=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(wt=P.instanceColor)),pt===void 0||pt.attribute!==wt||wt&&pt.data!==wt.data)return!0;K++}return r.attributesNum!==K||r.index!==D}function m(P,O,N,D){let X={},$=O.attributes,K=0,H=N.getAttributes();for(let B in H)if(H[B].location>=0){let pt=$[B];pt===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(pt=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(pt=P.instanceColor));let wt={};wt.attribute=pt,pt&&pt.data&&(wt.data=pt.data),X[B]=wt,K++}r.attributes=X,r.attributesNum=K,r.index=D}function b(){let P=r.newAttributes;for(let O=0,N=P.length;O<N;O++)P[O]=0}function g(P){p(P,0)}function p(P,O){let N=r.newAttributes,D=r.enabledAttributes,X=r.attributeDivisors;N[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),X[P]!==O&&(i.vertexAttribDivisor(P,O),X[P]=O)}function x(){let P=r.newAttributes,O=r.enabledAttributes;for(let N=0,D=O.length;N<D;N++)O[N]!==P[N]&&(i.disableVertexAttribArray(N),O[N]=0)}function _(P,O,N,D,X,$,K){K===!0?i.vertexAttribIPointer(P,O,N,X,$):i.vertexAttribPointer(P,O,N,D,X,$)}function T(P,O,N,D){b();let X=D.attributes,$=N.getAttributes(),K=O.defaultAttributeValues;for(let H in $){let B=$[H];if(B.location>=0){let tt=X[H];if(tt===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),tt!==void 0){let pt=tt.normalized,wt=tt.itemSize,Ot=t.get(tt);if(Ot===void 0)continue;let V=Ot.buffer,ot=Ot.type,xt=Ot.bytesPerElement,Tt=ot===i.INT||ot===i.UNSIGNED_INT||tt.gpuType===Cc;if(tt.isInterleavedBufferAttribute){let bt=tt.data,Vt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Xe=tt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Xt=0;Xt<B.locationSize;Xt++)p(B.location+Xt,bt.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Xt=0;Xt<B.locationSize;Xt++)g(B.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Xt=0;Xt<B.locationSize;Xt++)_(B.location+Xt,wt/B.locationSize,ot,pt,Vt*xt,(Xe+wt/B.locationSize*Xt)*xt,Tt)}else{if(tt.isInstancedBufferAttribute){for(let bt=0;bt<B.locationSize;bt++)p(B.location+bt,tt.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let bt=0;bt<B.locationSize;bt++)g(B.location+bt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let bt=0;bt<B.locationSize;bt++)_(B.location+bt,wt/B.locationSize,ot,pt,wt*xt,wt/B.locationSize*bt*xt,Tt)}}else if(K!==void 0){let pt=K[H];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(B.location,pt);break;case 3:i.vertexAttrib3fv(B.location,pt);break;case 4:i.vertexAttrib4fv(B.location,pt);break;default:i.vertexAttrib1fv(B.location,pt)}}}}x()}function A(){I();for(let P in n){let O=n[P];for(let N in O){let D=O[N];for(let X in D){let $=D[X];for(let K in $)h($[K].object),delete $[K];delete D[X]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;let O=n[P.id];for(let N in O){let D=O[N];for(let X in D){let $=D[X];for(let K in $)h($[K].object),delete $[K];delete D[X]}}delete n[P.id]}function y(P){for(let O in n){let N=n[O];for(let D in N){let X=N[D];if(X[P.id]===void 0)continue;let $=X[P.id];for(let K in $)h($[K].object),delete $[K];delete X[P.id]}}}function v(P){for(let O in n){let N=n[O],D=P.isInstancedMesh===!0?P.id:0,X=N[D];if(X!==void 0){for(let $ in X){let K=X[$];for(let H in K)h(K[H].object),delete K[H];delete X[$]}delete N[D],Object.keys(N).length===0&&delete n[O]}}}function I(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:g,disableUnusedAttributes:x}}function hy(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Ri&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let v=y===Ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Gn&&y!==Qn&&!v&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ne("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:T,maxSamples:A,samples:w}}function uy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ti,o=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let x=r?0:n,_=x*4,T=p.clippingState||null;c.value=T,T=h(m,u,_,f);for(let A=0;A!==_;++A)T[A]=e[A];p.clippingState=T,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=c.value,m!==!0||g===null){let p=f+b*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,T=f;_!==b;++_,T+=4)a.copy(d[_]).applyMatrix4(x,o),a.normal.toArray(g,T),g[T+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}var wf=256,fy=3,py=20,Hf=256,Vf=16,my=3,gy=new nt,yy=new te,yl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ml(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=gy}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,b=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(t.background=c.getClearColor(yy));let g=new Hr(n,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wf,ul(t))}_fromTexture(t,e){t.mapping===gs||t.mapping===Os?this._setSize(t.image.length===0?wf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=gl(t,!1,!1),n=Math.log2(t)-fy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xy(),this._integrationMaterial=vy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-my)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Hf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_y());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function xy(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vy(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _y(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${py}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function by(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Xa||f===Ya)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let b=new ro(m.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",l),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Xa||f===Ya,b=f===gs||f===Os;if(m||b){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new yl(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return m&&x&&x.height>0||b&&x&&c(x)?(n===null&&(n=new yl(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Xa?u.mapping=gs:f===Ya&&(u.mapping=Os),u}function c(u){let f=0,m=6;for(let b=0;b<m;b++)u[b]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function My(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oi("WebGLRenderer: "+n+" extension not supported."),s}}}function wy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let b=r.get(m);b&&(t.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(m){let b=m.attributes;for(let g in b)t.update(b[g],i.ARRAY_BUFFER)}function d(m){let b=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let x=b!==null?b.count:g.count-1,_=g.count>=65535?ka:Pa,T=new _(Math.ceil(x/3)*6,1),A=T.array;if(b!==null){let y=b.array;p=b.version;for(let v=0,I=0;v<x;v+=3){let S=y[v+0],P=y[v+1],O=y[v+2];A[I++]=S,A[I++]=P,A[I++]=P,A[I++]=O,A[I++]=O,A[I++]=S}}else{p=g.version;for(let y=0,v=0;y<x;y+=3){let I=y+0,S=y+1,P=y+2;A[v++]=I,A[v++]=S,A[v++]=S,A[v++]=P,A[v++]=P,A[v++]=I}}T.version=p;let w=r.get(m);w&&t.remove(w),r.set(m,T)}function u(m){let b=r.get(m);if(b){let g=m.index;g!==null&&b.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let b=s[m].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Sy(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let b=0;for(let g=0;g<f;g++)b+=u[g];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Ty(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ay(i,t,e){let n=new WeakMap,s=new Oe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),b===!0&&(_=3);let T=o.attributes.position.count*_,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let w=new Float32Array(T*A*4*d),y=new Ta(w,T,A,d);y.type=Qn,y.needsUpdate=!0;let v=_*4;for(let S=0;S<d;S++){let P=g[S],O=p[S],N=x[S],D=T*A*4*S;for(let X=0;X<P.count;X++){let $=X*v;f===!0&&(s.fromBufferAttribute(P,X),w[D+$+0]=s.x,w[D+$+1]=s.y,w[D+$+2]=s.z,w[D+$+3]=0),m===!0&&(s.fromBufferAttribute(O,X),w[D+$+4]=s.x,w[D+$+5]=s.y,w[D+$+6]=s.z,w[D+$+7]=0),b===!0&&(s.fromBufferAttribute(N,X),w[D+$+8]=s.x,w[D+$+9]=s.y,w[D+$+10]=s.z,w[D+$+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new ue(T,A)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ey(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ry={[Ch]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[Ih]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Nh]:"NEUTRAL_TONE_MAPPING",[Lh]:"CUSTOM_TONE_MAPPING"};function Cy(i,t,e,n,s,r){let a=new jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new bn;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let d=new uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Fe(h,d),f=new Ha(-1,1,1,-1,0,1),m=null,b=null,g=!1,p,x=null,_=[],T=!1,A=performance.now();this.setSize=function(w,y){a.setSize(w,y),o!==null&&o.setSize(w,y),c!==null&&c.setSize(w,y);for(let v=0;v<_.length;v++){let I=_[v];I.setSize&&I.setSize(w,y)}},this.setEffects=function(w){_=w,T=_.length>0&&_[0].isRenderPass===!0;let y=a.width,v=a.height;_.length>0&&o===null&&(o=new jn(y,v,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),c=new jn(y,v,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&_.some(S=>S.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new fs(y,v),r===!0&&(l.format=Xi,l.type=or)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let S=0;S<_.length;S++){let P=_[S];P.setSize&&P.setSize(y,v),I&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(w,y){if(g||w.toneMapping===qi&&_.length===0)return!1;if(x=y,y!==null){let v=y.width,I=y.height;(a.width!==v||a.height!==I)&&this.setSize(v,I)}return T===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=qi,!0},this.hasRenderPass=function(){return T},this.end=function(w){w.toneMapping=p,g=!0;let y=performance.now(),v=(y-A)/1e3;A=y;let I=a,S=o;for(let P=0;P<_.length;P++){let O=_[P];O.enabled!==!1&&(O.render(w,S,I,v),O.needsSwap!==!1&&(I=S,S=S===o?c:o))}if(m!==w.outputColorSpace||b!==w.toneMapping){m=w.outputColorSpace,b=w.toneMapping,d.defines={},ye.getTransfer(m)===Re&&(d.defines.SRGB_TRANSFER="");let P=Ry[b];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(x),w.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Wf=new Dn,qf=new fs(1,1),Xf=new Fa(1),Yf=new Ta,jf=new hc,Kf=new Na,Sf=[],Tf=[],Af=new Float32Array(16),Ef=new Float32Array(9),Rf=new Float32Array(4);function jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vl(i,t){let e=Tf[t];e===void 0&&(e=new Int32Array(t),Tf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Py(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function Iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function Ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function Dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Rf.set(n),i.uniformMatrix2fv(this.addr,!1,Rf),gn(e,n)}}function Ny(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Ef.set(n),i.uniformMatrix3fv(this.addr,!1,Ef),gn(e,n)}}function Fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),gn(e,n)}}function Oy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function By(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function $y(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function Vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function _l(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function Wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_l(qf):r=Wf,e.setTexture2D(t||r,s)}function qy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jf,s)}function Xy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_l(Xf):r=Kf,e.setTextureCube(t||r,s)}function Yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yf,s)}function jy(i){switch(i){case 5126:return Py;case 35664:return ky;case 35665:return Iy;case 35666:return Ly;case 35674:return Dy;case 35675:return Ny;case 35676:return Fy;case 5124:case 35670:return Oy;case 35667:case 35671:return By;case 35668:case 35672:return Uy;case 35669:case 35673:return zy;case 5125:return $y;case 36294:return Gy;case 36295:return Hy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return Yy}}function Ky(i,t){i.uniform1fv(this.addr,t)}function Zy(i,t){let e=jr(t,this.size,2);i.uniform2fv(this.addr,e)}function Jy(i,t){let e=jr(t,this.size,3);i.uniform3fv(this.addr,e)}function Qy(i,t){let e=jr(t,this.size,4);i.uniform4fv(this.addr,e)}function tx(i,t){let e=jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ex(i,t){let e=jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function nx(i,t){let e=jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ix(i,t){i.uniform1iv(this.addr,t)}function sx(i,t){i.uniform2iv(this.addr,t)}function rx(i,t){i.uniform3iv(this.addr,t)}function ax(i,t){i.uniform4iv(this.addr,t)}function ox(i,t){i.uniform1uiv(this.addr,t)}function cx(i,t){i.uniform2uiv(this.addr,t)}function lx(i,t){i.uniform3uiv(this.addr,t)}function hx(i,t){i.uniform4uiv(this.addr,t)}function dx(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_l(qf):a=Wf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ux(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||jf,r[a])}function fx(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_l(Xf):a=Kf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function px(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yf,r[a])}function mx(i){switch(i){case 5126:return Ky;case 35664:return Zy;case 35665:return Jy;case 35666:return Qy;case 35674:return tx;case 35675:return ex;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ax;case 5125:return ox;case 36294:return cx;case 36295:return lx;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return px}}var ld=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jy(e.type)}},hd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mx(e.type)}},dd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ad=/(\w+)(\])?(\[|\.)?/g;function Cf(i,t){i.seq.push(t),i.map[t.id]=t}function gx(i,t,e){let n=i.name,s=n.length;for(ad.lastIndex=0;;){let r=ad.exec(n),a=ad.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Cf(e,l===void 0?new ld(o,i,t):new hd(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new dd(o),Cf(e,d)),e=d}}}var Xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);gx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yx=37297,xx=0;function vx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kf=new se;function _x(i){ye._getMatrix(kf,ye.workingColorSpace,i);let t=`mat3( ${kf.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case wa:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function If(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vx(i.getShaderSource(t),o)}else return r}function bx(i,t){let e=_x(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mx={[Ch]:"Linear",[Ph]:"Reinhard",[kh]:"Cineon",[Ih]:"ACESFilmic",[Dh]:"AgX",[Nh]:"Neutral",[Lh]:"Custom"};function wx(i,t){let e=Mx[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new nt;function Sx(){ye.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function Ax(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ex(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function so(i){return i!==""}function Lf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(i){return i.replace(Rx,Cx)}function Cx(i,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ud(e)}var Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(i){return i.replace(Px,kx)}function kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ff(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ix={[Wa]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function Lx(i){return Ix[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dx={[Os]:"ENVMAP_MODE_REFRACTION"};function Nx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fx={[qa]:"ENVMAP_BLENDING_MULTIPLY",[Qu]:"ENVMAP_BLENDING_MIX",[tf]:"ENVMAP_BLENDING_ADD"};function Ox(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fx[i.combine]||"ENVMAP_BLENDING_NONE"}function Bx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Lx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nx(e),d=Ox(e),u=Tx(e),f=Ax(r),m=s.createProgram(),b,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(so).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(so).join(`
`),g.length>0&&(g+=`
`)):(b=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),g=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?pe.tonemapping_pars_fragment:"",e.toneMapping!==qi?wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,bx("linearToOutputTexel",e.outputColorSpace),Sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(so).join(`
`)),a=ud(a),a=Lf(a,e),a=Df(a,e),o=ud(o),o=Lf(o,e),o=Df(o,e),a=Nf(a),o=Nf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+b+a,_=p+g+o,T=Pf(s,s.VERTEX_SHADER,x),A=Pf(s,s.FRAGMENT_SHADER,_);s.attachShader(m,T),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(S){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(A)||"",D=P.trim(),X=O.trim(),$=N.trim(),K=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,T,A);else{let B=If(s,T,"vertex"),tt=If(s,A,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+B+`
`+tt)}else D!==""?ne("WebGLProgram: Program Info Log:",D):(X===""||$==="")&&(H=!1);H&&(S.diagnostics={runnable:K,programLog:D,vertexShader:{log:X,prefix:b},fragmentShader:{log:$,prefix:g}})}s.deleteShader(T),s.deleteShader(A),y=new Xr(s,m),v=Ex(s,m)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,yx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=A,this}var Ux=0,fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pd(t),e.set(t,n)),n}},pd=class{constructor(t){this.id=Ux++,this.code=t,this.usedTimes=0}};function zx(i){return i===Bs||i===Qa||i===to}function $x(i,t,e,n,s,r){let a=new Aa,o=new fd,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,I,S,P,O){let N=S.fog,D=P.geometry,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?S.environment:null,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,K=t.get(y.envMap||X,$),H=u[y.type],B=n.precision;y.precision!==null&&(B=n.getMaxPrecision(y.precision),B!==y.precision&&ne("WebGLProgram.getParameters:",y.precision,"not supported, using",B,"instead."));let tt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,pt=tt!==void 0?tt.length:0,wt=0;D.morphAttributes.position!==void 0&&(wt=1),D.morphAttributes.normal!==void 0&&(wt=2),D.morphAttributes.color!==void 0&&(wt=3);let Ot,V,ot,xt;if(H){let It=ji[H];Ot=It.vertexShader,V=It.fragmentShader}else{Ot=y.vertexShader,V=y.fragmentShader;let It=o.getVertexShaderStage(y),he=o.getFragmentShaderStage(y);o.update(y,It,he),ot=It.id,xt=he.id}let Tt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Vt=P.isInstancedMesh===!0,Xe=P.isBatchedMesh===!0,Xt=!!y.map,ge=!!y.matcap,Le=!!K,fe=Le&&K.isPMREMTexture===!0,Je=!!y.aoMap,ke=!!y.lightMap,wn=!!y.bumpMap&&y.wireframe===!1,Se=!!y.normalMap,He=!!y.displacementMap,cn=!!y.emissiveMap,Sn=!!y.metalnessMap,Ye=!!y.roughnessMap,Bn=y.anisotropy>0,j=y.clearcoat>0,Rn=y.diffuseRoughness>0,ve=y.dispersion>0,De=y.retroreflectivity>0,Ct=y.iridescence>0,Ee=y.sheen>0,St=y.transmission>0,Nt=Bn&&!!y.anisotropyMap,L=j&&!!y.clearcoatMap,R=j&&!!y.clearcoatNormalMap,Y=j&&!!y.clearcoatRoughnessMap,Mt=Rn&&!!y.diffuseRoughnessMap,rt=Ct&&!!y.iridescenceMap,Rt=Ct&&!!y.iridescenceThicknessMap,Et=Ee&&!!y.sheenColorMap,ct=Ee&&!!y.sheenRoughnessMap,ht=!!y.specularMap,At=!!y.specularColorMap,yt=!!y.specularIntensityMap,U=St&&!!y.transmissionMap,st=St&&!!y.thicknessMap,dt=!!y.gradientMap,_t=!!y.alphaMap,Pt=y.alphaTest>0,kt=!!y.alphaHash,Yt=!!y.extensions,vt=qi;y.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(vt=i.toneMapping);let ae=fe?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,$t={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:Ot,fragmentShader:V,defines:y.defines,customVertexShaderID:ot,customFragmentShaderID:xt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:B,batching:Xe,batchingColor:Xe&&P._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&P.instanceColor!==null,instancingMorph:Vt&&P.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Xt,matcap:ge,envMap:Le,envMapMode:Le&&K.mapping,envMapPMREM:fe,envMapMaxLod:fe?ae.length-1:null,envMapSize:fe?ae[0].width:null,aoMap:Je,lightMap:ke,bumpMap:wn,normalMap:Se,displacementMap:He,emissiveMap:cn,normalMapObjectSpace:Se&&y.normalMapType===sf,normalMapTangentSpace:Se&&y.normalMapType===eo,packedNormalMap:Se&&y.normalMapType===eo&&zx(y.normalMap.format),metalnessMap:Sn,roughnessMap:Ye,anisotropy:Bn,anisotropyMap:Nt,clearcoat:j,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:Y,diffuseRoughness:Rn,diffuseRoughnessMap:Mt,dispersion:ve,retroreflection:De,iridescence:Ct,iridescenceMap:rt,iridescenceThicknessMap:Rt,sheen:Ee,sheenColorMap:Et,sheenRoughnessMap:ct,specularMap:ht,specularColorMap:At,specularIntensityMap:yt,transmission:St,transmissionMap:U,thicknessMap:st,gradientMap:dt,opaque:y.transparent===!1&&y.blending===Wr&&y.alphaToCoverage===!1,alphaMap:_t,alphaTest:Pt,alphaHash:kt,combine:y.combine,mapUv:Xt&&f(y.map.channel),aoMapUv:Je&&f(y.aoMap.channel),lightMapUv:ke&&f(y.lightMap.channel),bumpMapUv:wn&&f(y.bumpMap.channel),normalMapUv:Se&&f(y.normalMap.channel),displacementMapUv:He&&f(y.displacementMap.channel),emissiveMapUv:cn&&f(y.emissiveMap.channel),metalnessMapUv:Sn&&f(y.metalnessMap.channel),roughnessMapUv:Ye&&f(y.roughnessMap.channel),anisotropyMapUv:Nt&&f(y.anisotropyMap.channel),clearcoatMapUv:L&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:ct&&f(y.sheenRoughnessMap.channel),specularMapUv:ht&&f(y.specularMap.channel),specularColorMapUv:At&&f(y.specularColorMap.channel),specularIntensityMapUv:yt&&f(y.specularIntensityMap.channel),transmissionMapUv:U&&f(y.transmissionMap.channel),thicknessMapUv:st&&f(y.thicknessMap.channel),alphaMapUv:_t&&f(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Se||Bn),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Xt||_t),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&Se===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:wt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:Xt&&y.map.isVideoTexture===!0&&ye.getTransfer(y.map.colorSpace)===Re,decodeVideoTextureEmissive:cn&&y.emissiveMap.isVideoTexture===!0&&ye.getTransfer(y.emissiveMap.colorSpace)===Re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Jn,flipSided:y.side===Nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Yt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&y.extensions.multiDraw===!0||Xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function b(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)v.push(I),v.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(v,y),p(v,y)),v.push(y.customProgramCacheKey),v.join()}function g(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapPMREM),y.push(v.envMapMaxLod),y.push(v.envMapSize),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.diffuseRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbeGrids),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function p(y,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let v=u[y.type],I;if(v){let S=ji[v];I=yf.clone(S.uniforms)}else I=y.uniforms;return I}function _(y,v){let I=h.get(v);return I!==void 0?++I.usedTimes:(I=new Bx(i,v,y,s),l.push(I),h.set(v,I)),I}function T(y){if(--y.usedTimes===0){let v=l.indexOf(y);l[v]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function A(y){o.remove(y)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:x,acquireProgram:_,releaseProgram:T,releaseShaderCache:A,programs:l,dispose:w}}function Gx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,b,g,p){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:p},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=m,x.materialVariant=a(u),x.groupOrder=b,x.renderOrder=u.renderOrder,x.z=g,x.group=p),t++,x}function c(u,f,m,b,g,p,x){x.reversedDepth===!0&&(g=-g);let _=o(u,f,m,b,g,p);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):e.push(_)}function l(u,f,m,b,g,p){let x=o(u,f,m,b,g,p);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||Hx),n.length>1&&n.sort(f||Of),s.length>1&&s.sort(f||Of)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Vx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bf,i.set(n,[a])):s>=r.length?(a=new Bf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new te};break;case"SpotLight":e={position:new nt,direction:new nt,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xx=0;function Yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jx(i){let t=new Wx,e=qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new nt,r=new we,a=new we;function o(l){let h=0,d=0,u=0,f=0,m=0,b=0,g=0,p=0,x=0,_=0,T=0,A=0,w=0,y=0,v=0,I=0;l.sort(Yx);for(let P=0,O=l.length;P<O;P++){let N=l[P],D=N.color,X=N.intensity,$=N.distance,K=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Bs?K=N.shadow.map.texture:K=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=D.r*X,d+=D.g*X,u+=D.b*X;else if(N.isSunLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,tt=e.get(N);tt.shadowIntensity=B.intensity,tt.shadowBias=B.bias,tt.shadowNormalBias=B.normalBias,tt.shadowRadius=B.radius,tt.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[m]=tt,n.sunShadowMap[m]=K;let pt=B.getViewportCount();for(let wt=0;wt<pt;wt++)n.sunShadowMatrix[b+wt]=B.getMatrix(wt),n.sunShadowCascade[b+wt]=B._cascadeData[wt];b+=pt,m++}n.sun[f]=H,f++}else if(N.isDirectionalLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,tt=e.get(N);tt.shadowIntensity=B.intensity,tt.shadowBias=B.bias,tt.shadowNormalBias=B.normalBias,tt.shadowRadius=B.radius,tt.shadowMapSize=B.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=N.shadow.matrix,A++}n.directional[g]=H,g++}else if(N.isSpotLight){let H=t.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(D).multiplyScalar(X),H.distance=$,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,n.spot[x]=H;let B=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,B.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[x]=B.matrix,N.castShadow){let tt=e.get(N);tt.shadowIntensity=B.intensity,tt.shadowBias=B.bias,tt.shadowNormalBias=B.normalBias,tt.shadowRadius=B.radius,tt.shadowMapSize=B.mapSize,n.spotShadow[x]=tt,n.spotShadowMap[x]=K,y++}x++}else if(N.isRectAreaLight){let H=t.get(N);H.color.copy(D).multiplyScalar(X),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),n.rectArea[_]=H,_++}else if(N.isPointLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){let B=N.shadow,tt=e.get(N);tt.shadowIntensity=B.intensity,tt.shadowBias=B.bias,tt.shadowNormalBias=B.normalBias,tt.shadowRadius=B.radius,tt.shadowMapSize=B.mapSize,tt.shadowCameraNear=B.camera.near,tt.shadowCameraFar=B.camera.far,n.pointShadow[p]=tt,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=N.shadow.matrix,w++}n.point[p]=H,p++}else if(N.isHemisphereLight){let H=t.get(N);H.skyColor.copy(N.color).multiplyScalar(X),H.groundColor.copy(N.groundColor).multiplyScalar(X),n.hemi[T]=H,T++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let S=n.hash;(S.sunLength!==f||S.directionalLength!==g||S.pointLength!==p||S.spotLength!==x||S.rectAreaLength!==_||S.hemiLength!==T||S.numSunShadows!==m||S.numDirectionalShadows!==A||S.numPointShadows!==w||S.numSpotShadows!==y||S.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=_,n.point.length=p,n.hemi.length=T,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+v-I,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=I,S.sunLength=f,S.directionalLength=g,S.pointLength=p,S.spotLength=x,S.rectAreaLength=_,S.hemiLength=T,S.numSunShadows=m,S.numDirectionalShadows=A,S.numPointShadows=w,S.numSpotShadows=y,S.numSpotMaps=v,n.version=Xx++)}function c(l,h){let d=0,u=0,f=0,m=0,b=0,g=0,p=h.matrixWorldInverse;for(let x=0,_=l.length;x<_;x++){let T=l[x];if(T.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(p),d++}else if(T.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(T.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),m++}else if(T.isRectAreaLight){let A=n.rectArea[b];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(T.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),f++}else if(T.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function Uf(i){let t=new jx(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Kx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Uf(i),t.set(s,[o])):r>=a.length?(o=new Uf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qx=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],t1=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],zf=new we,io=new nt,od=new nt;function e1(i,t,e){let n=new Ps,s=new ue,r=new ue,a=new Oe,o=new fc,c=new pc,l={},h=e.maxTextureSize,d={[Fs]:Nn,[Nn]:Fs,[Jn]:Jn},u=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Zx,fragmentShader:Jx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new bn;m.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Fe(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let p=this.type;this.render=function(w,y,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Du&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wa);let I=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(sr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=p!==this.type;N&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(X=>X.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,X=w.length;D<X;D++){let $=w[D],K=$.shadow;if(K===void 0){ne("WebGLShadowMap:",$,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let H=K.getFrameExtents();s.multiply(H),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,K.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=B,K.map===null||N===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Vr){if($.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new jn(s.x,s.y,{format:Bs,type:Ei,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),K.map.texture.name=$.name+".shadowMap",K.map.depthTexture=new fs(s.x,s.y,Qn),K.map.depthTexture.name=$.name+".shadowMapDepth",K.map.depthTexture.format=Bi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ke,K.map.depthTexture.magFilter=Ke}else $.isPointLight?(K.map=new ro(s.x),K.map.depthTexture=new Fa(s.x,Ai)):(K.map=new jn(s.x,s.y),K.map.depthTexture=new fs(s.x,s.y,Ai)),K.map.depthTexture.name=$.name+".shadowMap",K.map.depthTexture.format=Bi,this.type===Wa?(K.map.depthTexture.compareFunction=B?Wh:Vh,K.map.depthTexture.minFilter=Ln,K.map.depthTexture.magFilter=Ln):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ke,K.map.depthTexture.magFilter=Ke);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let tt=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();$.isPointLight!==!0&&K.updateMatrices($,v);let pt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:v.layers;for(let wt=0;wt<tt;wt++){let Ot=K.getCamera(wt);if($.isPointLight){let V=K.camera,ot=K.matrix,xt=$.distance||V.far;xt!==V.far&&(V.far=xt,V.updateProjectionMatrix()),io.setFromMatrixPosition($.matrixWorld),V.position.copy(io),od.copy(V.position),od.add(Qx[wt]),V.up.copy(t1[wt]),V.lookAt(od),V.updateMatrixWorld(),ot.makeTranslation(-io.x,-io.y,-io.z),zf.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),K._frustum.setFromProjectionMatrix(zf,V.coordinateSystem,V.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(K.map),i.clear());let V=K.getViewport(wt);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),O.viewport(a)}n=K.getFrustum(wt),T(y,v,Ot,$,pt,this.type)}K.isPointLightShadow!==!0&&this.type===Vr&&x(K,v),K.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,S,P)};function x(w,y){let v=t.update(b);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new jn(s.x,s.y,{format:Bs,type:Ei}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(y,null,v,u,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(y,null,v,f,b,null)}function _(w,y,v,I){let S=null,P=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)S=P;else if(S=v.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=S.uuid,N=y.uuid,D=l[O];D===void 0&&(D={},l[O]=D);let X=D[N];X===void 0&&(X=S.clone(),D[N]=X,y.addEventListener("dispose",A)),S=X}if(S.visible=y.visible,S.wireframe=y.wireframe,I===Vr?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:d[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=i.properties.get(S);O.light=v}return S}function T(w,y,v,I,S,P){if(w.visible===!1)return;if(w.layers.test(S)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Vr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let D=t.update(w),X=w.material;if(Array.isArray(X)){let $=D.groups;for(let K=0,H=$.length;K<H;K++){let B=$[K],tt=X[B.materialIndex];if(tt&&tt.visible){let pt=_(w,tt,I,P);w.onBeforeShadow(i,w,y,v,D,pt,B),i.renderBufferDirect(v,null,D,pt,w,B),w.onAfterShadow(i,w,y,v,D,pt,B)}}}else if(X.visible){let $=_(w,X,I,P);w.onBeforeShadow(i,w,y,v,D,$,null),i.renderBufferDirect(v,null,D,$,w,null),w.onAfterShadow(i,w,y,v,D,$,null)}}let N=w.children;for(let D=0,X=N.length;D<X;D++)T(N[D],y,v,I,S,P)}function A(w){w.target.removeEventListener("dispose",A);for(let v in l){let I=l[v],S=w.target.uuid;S in I&&(I[S].dispose(),delete I[S])}}}function n1(i,t){function e(){let U=!1,st=new Oe,dt=null,_t=new Oe(0,0,0,0);return{setMask:function(Pt){dt!==Pt&&!U&&(i.colorMask(Pt,Pt,Pt,Pt),dt=Pt)},setLocked:function(Pt){U=Pt},setClear:function(Pt,kt,Yt,vt,ae){ae===!0&&(Pt*=vt,kt*=vt,Yt*=vt),st.set(Pt,kt,Yt,vt),_t.equals(st)===!1&&(i.clearColor(Pt,kt,Yt,vt),_t.copy(st))},reset:function(){U=!1,dt=null,_t.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,dt=null,_t=null,Pt=null;return{setReversed:function(kt){if(st!==kt){let Yt=t.get("EXT_clip_control");kt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),st=kt;let vt=Pt;Pt=null,this.setClear(vt)}},getReversed:function(){return st},setTest:function(kt){kt?bt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(kt){dt!==kt&&!U&&(i.depthMask(kt),dt=kt)},setFunc:function(kt){if(st&&(kt=mf[kt]),_t!==kt){switch(kt){case Zo:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case tc:i.depthFunc(i.EQUAL);break;case ec:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=kt}},setLocked:function(kt){U=kt},setClear:function(kt){Pt!==kt&&(Pt=kt,st&&(kt=1-kt),i.clearDepth(kt))},reset:function(){U=!1,dt=null,_t=null,Pt=null,st=!1}}}function s(){let U=!1,st=null,dt=null,_t=null,Pt=null,kt=null,Yt=null,vt=null,ae=null;return{setTest:function($t){U||($t?bt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function($t){st!==$t&&!U&&(i.stencilMask($t),st=$t)},setFunc:function($t,It,he){(dt!==$t||_t!==It||Pt!==he)&&(i.stencilFunc($t,It,he),dt=$t,_t=It,Pt=he)},setOp:function($t,It,he){(kt!==$t||Yt!==It||vt!==he)&&(i.stencilOp($t,It,he),kt=$t,Yt=It,vt=he)},setLocked:function($t){U=$t},setClear:function($t){ae!==$t&&(i.clearStencil($t),ae=$t)},reset:function(){U=!1,st=null,dt=null,_t=null,Pt=null,kt=null,Yt=null,vt=null,ae=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],b=null,g=!1,p=null,x=null,_=null,T=null,A=null,w=null,y=null,v=new te(0,0,0),I=0,S=!1,P=null,O=null,N=null,D=null,X=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,H=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),K=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),K=H>=2);let tt=null,pt={},wt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),V=new Oe().fromArray(wt),ot=new Oe().fromArray(Ot);function xt(U,st,dt,_t){let Pt=new Uint8Array(4),kt=i.createTexture();i.bindTexture(U,kt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<dt;Yt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(st+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return kt}let Tt={};Tt[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Fr),Se(!1),He(wh),bt(i.CULL_FACE),ke(sr);function bt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Vt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Xe(U,st){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===st&&u[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),u[i.DRAW_FRAMEBUFFER]=st,u[i.READ_FRAMEBUFFER]=st,!0):u[U]===st?!1:(i.bindFramebuffer(U,st),u[U]=st,!0)}function Xt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function ge(U,st){let dt=m,_t=!1;if(U){dt=f.get(st),dt===void 0&&(dt=[],f.set(st,dt));let Pt=U.textures;if(dt.length!==Pt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,Yt=Pt.length;kt<Yt;kt++)dt[kt]=i.COLOR_ATTACHMENT0+kt;dt.length=Pt.length,_t=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,_t=!0);_t&&i.drawBuffers(dt)}function Le(U){return b!==U?(i.useProgram(U),b=U,!0):!1}let fe={[rr]:i.FUNC_ADD,[Fu]:i.FUNC_SUBTRACT,[Ou]:i.FUNC_REVERSE_SUBTRACT};fe[Bu]=i.MIN,fe[Uu]=i.MAX;let Je={[zu]:i.ZERO,[$u]:i.ONE,[Gu]:i.SRC_COLOR,[Eh]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[qu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[Hu]:i.ONE_MINUS_SRC_COLOR,[Rh]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[Ku]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(U,st,dt,_t,Pt,kt,Yt,vt,ae,$t){if(U===sr){g===!0&&(Vt(i.BLEND),g=!1);return}if(g===!1&&(bt(i.BLEND),g=!0),U!==Nu){if(U!==p||$t!==S){if((x!==rr||A!==rr)&&(i.blendEquation(i.FUNC_ADD),x=rr,A=rr),$t)switch(U){case Wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",U);break}else switch(U){case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",U);break}_=null,T=null,w=null,y=null,v.set(0,0,0),I=0,p=U,S=$t}return}Pt=Pt||st,kt=kt||dt,Yt=Yt||_t,(st!==x||Pt!==A)&&(i.blendEquationSeparate(fe[st],fe[Pt]),x=st,A=Pt),(dt!==_||_t!==T||kt!==w||Yt!==y)&&(i.blendFuncSeparate(Je[dt],Je[_t],Je[kt],Je[Yt]),_=dt,T=_t,w=kt,y=Yt),(vt.equals(v)===!1||ae!==I)&&(i.blendColor(vt.r,vt.g,vt.b,ae),v.copy(vt),I=ae),p=U,S=!1}function wn(U,st){U.side===Jn?Vt(i.CULL_FACE):bt(i.CULL_FACE);let dt=U.side===Nn;st&&(dt=!dt),Se(dt),U.blending===Wr&&U.transparent===!1?ke(sr):ke(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let _t=U.stencilWrite;o.setTest(_t),_t&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Sn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(U){P!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),P=U)}function He(U){U!==Iu?(bt(i.CULL_FACE),U!==O&&(U===wh?i.cullFace(i.BACK):U===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),O=U}function cn(U){U!==N&&(K&&i.lineWidth(U),N=U)}function Sn(U,st,dt){U?(bt(i.POLYGON_OFFSET_FILL),(D!==st||X!==dt)&&(D=st,X=dt,a.getReversed()&&(st=-st,dt=-dt),i.polygonOffset(st,dt))):Vt(i.POLYGON_OFFSET_FILL)}function Ye(U){U?bt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function Bn(U){U===void 0&&(U=i.TEXTURE0+$-1),tt!==U&&(i.activeTexture(U),tt=U)}function j(U,st,dt){dt===void 0&&(tt===null?dt=i.TEXTURE0+$-1:dt=tt);let _t=pt[dt];_t===void 0&&(_t={type:void 0,texture:void 0},pt[dt]=_t),(_t.type!==U||_t.texture!==st)&&(tt!==dt&&(i.activeTexture(dt),tt=dt),i.bindTexture(U,st||Tt[U]),_t.type=U,_t.texture=st)}function Rn(){let U=pt[tt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function L(){try{i.texStorage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function R(){try{i.texStorage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Y(){try{i.texImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Mt(){try{i.texImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function rt(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function Rt(U,st){d[U]!==st&&(i.pixelStorei(U,st),d[U]=st)}function Et(U){V.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),V.copy(U))}function ct(U){ot.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ot.copy(U))}function ht(U,st){let dt=l.get(st);dt===void 0&&(dt=new WeakMap,l.set(st,dt));let _t=dt.get(U);_t===void 0&&(_t=i.getUniformBlockIndex(st,U.name),i.uniformBlockBinding(st,_t,_t),dt.set(U,_t))}function At(U,st,dt){let Pt=l.get(st).get(U);c[Pt]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,dt),c[Pt]=dt)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,pt={},u={},c={},f=new WeakMap,m=[],b=null,g=!1,p=null,x=null,_=null,T=null,A=null,w=null,y=null,v=new te(0,0,0),I=0,S=!1,P=null,O=null,N=null,D=null,X=null,V.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Vt,bindFramebuffer:Xe,getBoundFramebuffer:Xt,drawBuffers:ge,useProgram:Le,setBlending:ke,setMaterial:wn,setFlipSided:Se,setCullFace:He,setLineWidth:cn,setPolygonOffset:Sn,setScissorTest:Ye,activeTexture:Bn,bindTexture:j,unbindTexture:Rn,compressedTexImage2D:ve,compressedTexImage3D:De,texImage2D:Y,texImage3D:Mt,pixelStorei:Rt,getParameter:rt,updateUBOMapping:ht,uniformBlockBinding:At,texStorage2D:L,texStorage3D:R,texSubImage2D:Ct,texSubImage3D:Ee,compressedTexSubImage2D:St,compressedTexSubImage3D:Nt,scissor:Et,viewport:ct,reset:yt}}function i1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,b=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,R){return g?new OffscreenCanvas(L,R):Sa("canvas")}function x(L,R,Y){let Mt=1,rt=Nt(L);if((rt.width>Y||rt.height>Y)&&(Mt=Y/Math.max(rt.width,rt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Rt=Math.floor(Mt*rt.width),Et=Math.floor(Mt*rt.height);u===void 0&&(u=p(Rt,Et));let ct=R?p(Rt,Et):u;return ct.width=Rt,ct.height=Et,ct.getContext("2d").drawImage(L,0,0,Rt,Et),ne("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Rt+"x"+Et+")."),ct}else return"data"in L&&ne("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),L;return L}function _(L){return L.type===Qn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function T(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,R,Y,Mt,rt,Rt=!1){if(L!==null){if(i[L]!==void 0)return i[L];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Et;Mt&&(Et=t.get("EXT_texture_norm16"),Et||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=R;if(R===i.RED&&(Y===i.FLOAT&&(ct=i.R32F),Y===i.HALF_FLOAT&&(ct=i.R16F),Y===i.UNSIGNED_BYTE&&(ct=i.R8),Y===i.UNSIGNED_SHORT&&Et&&(ct=Et.R16_EXT),Y===i.SHORT&&Et&&(ct=Et.R16_SNORM_EXT)),R===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ct=i.R8UI),Y===i.UNSIGNED_SHORT&&(ct=i.R16UI),Y===i.UNSIGNED_INT&&(ct=i.R32UI),Y===i.BYTE&&(ct=i.R8I),Y===i.SHORT&&(ct=i.R16I),Y===i.INT&&(ct=i.R32I)),R===i.RG&&(Y===i.FLOAT&&(ct=i.RG32F),Y===i.HALF_FLOAT&&(ct=i.RG16F),Y===i.UNSIGNED_BYTE&&(ct=i.RG8),Y===i.UNSIGNED_SHORT&&Et&&(ct=Et.RG16_EXT),Y===i.SHORT&&Et&&(ct=Et.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ct=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ct=i.RG16UI),Y===i.UNSIGNED_INT&&(ct=i.RG32UI),Y===i.BYTE&&(ct=i.RG8I),Y===i.SHORT&&(ct=i.RG16I),Y===i.INT&&(ct=i.RG32I)),R===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),Y===i.UNSIGNED_INT&&(ct=i.RGB32UI),Y===i.BYTE&&(ct=i.RGB8I),Y===i.SHORT&&(ct=i.RGB16I),Y===i.INT&&(ct=i.RGB32I)),R===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ct=i.RGBA32UI),Y===i.BYTE&&(ct=i.RGBA8I),Y===i.SHORT&&(ct=i.RGBA16I),Y===i.INT&&(ct=i.RGBA32I)),R===i.RGB&&(Y===i.UNSIGNED_SHORT&&Et&&(ct=Et.RGB16_EXT),Y===i.SHORT&&Et&&(ct=Et.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),R===i.RGBA){let ht=Rt?wa:ye.getTransfer(rt);Y===i.FLOAT&&(ct=i.RGBA32F),Y===i.HALF_FLOAT&&(ct=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ct=ht===Re?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Et&&(ct=Et.RGBA16_EXT),Y===i.SHORT&&Et&&(ct=Et.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function y(L,R){let Y;return L?R===null||R===Ai||R===or?Y=i.DEPTH24_STENCIL8:R===Qn?Y=i.DEPTH32F_STENCIL8:R===qr&&(Y=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ai||R===or?Y=i.DEPTH_COMPONENT24:R===Qn?Y=i.DEPTH_COMPONENT32F:R===qr&&(Y=i.DEPTH_COMPONENT16),Y}function v(L,R){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ke&&L.minFilter!==Ln?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function I(L){let R=new WeakRef(L);n.get(L).__ref=R,m.add(R),b.register(L,R,R)}function S(L){let R=n.get(L).__ref;R!==void 0&&(m.delete(R),b.unregister(R))}function P(L){N(L.target)}function O(L){D(L.target)}function N(L){L.removeEventListener("dispose",P),S(L),$(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function D(L){L.removeEventListener("dispose",O),S(L),H(L)}function X(){for(let L of m){let R=L.deref();R!==void 0&&(R.isRenderTarget===!0?D(R):N(R))}m.clear(),d.clear()}function $(L){let R=n.get(L);if(R.__webglInit===void 0)return;let Y=L.source,Mt=f.get(Y);if(Mt){let rt=Mt[R.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&K(L),Object.keys(Mt).length===0&&f.delete(Y)}n.remove(L)}function K(L){let R=n.get(L);i.deleteTexture(R.__webglTexture);let Y=L.source,Mt=f.get(Y);delete Mt[R.__cacheKey],a.memory.textures--}function H(L){let R=n.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&N(Y),L.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(R.__webglFramebuffer[rt]))for(let Rt=0;Rt<R.__webglFramebuffer[rt].length;Rt++)i.deleteFramebuffer(R.__webglFramebuffer[rt][Rt]);else i.deleteFramebuffer(R.__webglFramebuffer[rt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[rt])}else{if(Array.isArray(R.__webglFramebuffer))for(let rt=0;rt<R.__webglFramebuffer.length;rt++)i.deleteFramebuffer(R.__webglFramebuffer[rt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let rt=0;rt<R.__webglColorRenderbuffer.length;rt++)R.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[rt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Mt=L.textures;for(let rt=0,Rt=Mt.length;rt<Rt;rt++){let Et=n.get(Mt[rt]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(Mt[rt])}n.remove(L)}let B=0;function tt(){B=0}function pt(){return B}function wt(L){B=L}function Ot(){let L=B;return L>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,L}function V(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function ot(L,R){let Y=n.get(L);if(L.isVideoTexture&&Ee(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let Mt=L.image;if(Mt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(Y,L,R);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+R)}function xt(L,R){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){ke(Y,L,R);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+R)}function Tt(L,R){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){ke(Y,L,R);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+R)}function bt(L,R){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){wn(Y,L,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+R)}let Vt={[sc]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[rc]:i.MIRRORED_REPEAT},Xe={[Ke]:i.NEAREST,[Rc]:i.NEAREST_MIPMAP_NEAREST,[Oh]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[ef]:i.LINEAR_MIPMAP_NEAREST,[ar]:i.LINEAR_MIPMAP_LINEAR},Xt={[af]:i.NEVER,[qh]:i.ALWAYS,[of]:i.LESS,[Vh]:i.LEQUAL,[cf]:i.EQUAL,[Wh]:i.GEQUAL,[lf]:i.GREATER,[hf]:i.NOTEQUAL};function ge(L,R){let Y=R.magFilter,Mt=R.minFilter;if(R.type===Qn&&R.format!==Bi&&R.format!==Xi&&t.has("OES_texture_float_linear")===!1&&((Y!==Ke||Mt!==Ke&&Mt!==Rc)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ke,Mt=Mt!==Ke&&Mt!==Ln&&R.mipmaps.length>0?Rc:Ke),i.texParameteri(L,i.TEXTURE_WRAP_S,Vt[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Vt[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Vt[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Xe[Y]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Xe[Mt]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Xt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ke||R.minFilter!==Oh&&R.minFilter!==ar||R.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Le(L,R){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",P),I(R));let Mt=R.source,rt=f.get(Mt);rt===void 0&&(rt={},f.set(Mt,rt));let Rt=V(R);if(Rt!==L.__cacheKey){rt[Rt]===void 0&&(rt[Rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),rt[Rt].usedTimes++;let Et=rt[L.__cacheKey];Et!==void 0&&(rt[L.__cacheKey].usedTimes--,Et.usedTimes===0&&K(R)),L.__cacheKey=Rt,L.__webglTexture=rt[Rt].texture}return Y}function fe(L,R,Y){return Math.floor(Math.floor(L/Y)/R)}function Je(L,R,Y,Mt){let Rt=L.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,Y,Mt,R.data);else{Rt.sort((yt,U)=>yt.start-U.start);let Et=0;for(let yt=1;yt<Rt.length;yt++){let U=Rt[Et],st=Rt[yt],dt=U.start+U.count,_t=fe(st.start,R.width,4),Pt=fe(U.start,R.width,4);st.start<=dt+1&&_t===Pt&&fe(st.start+st.count-1,R.width,4)===_t?U.count=Math.max(U.count,st.start+st.count-U.start):(++Et,Rt[Et]=st)}Rt.length=Et+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let yt=0,U=Rt.length;yt<U;yt++){let st=Rt[yt],dt=Math.floor(st.start/4),_t=Math.ceil(st.count/4),Pt=dt%R.width,kt=Math.floor(dt/R.width),Yt=_t,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,kt,Yt,vt,Y,Mt,R.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function ke(L,R,Y){let Mt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Mt=i.TEXTURE_3D);let rt=Le(L,R),Rt=R.source;e.bindTexture(Mt,L.__webglTexture,i.TEXTURE0+Y);let Et=n.get(Rt);if(Rt.version!==Et.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let vt=ye.getPrimaries(ye.workingColorSpace),ae=R.colorSpace===ys?null:ye.getPrimaries(R.colorSpace),$t=R.colorSpace===ys||vt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let ht=x(R.image,!1,s.maxTextureSize);ht=St(R,ht);let At=r.convert(R.format,R.colorSpace),yt=r.convert(R.type),U=w(R.internalFormat,At,yt,R.normalized,R.colorSpace,R.isVideoTexture);ge(Mt,R);let st,dt=R.mipmaps,_t=R.isVideoTexture!==!0,Pt=Et.__version===void 0||rt===!0,kt=Rt.dataReady,Yt=v(R,ht);if(R.isDepthTexture)U=y(R.format===Xi,R.type),Pt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,U,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,U,ht.width,ht.height,0,At,yt,null));else if(R.isDataTexture)if(dt.length>0){_t&&Pt&&e.texStorage2D(i.TEXTURE_2D,Yt,U,dt[0].width,dt[0].height);for(let vt=0,ae=dt.length;vt<ae;vt++)st=dt[vt],_t?kt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,st.width,st.height,At,yt,st.data):e.texImage2D(i.TEXTURE_2D,vt,U,st.width,st.height,0,At,yt,st.data);R.generateMipmaps=!1}else _t?(Pt&&e.texStorage2D(i.TEXTURE_2D,Yt,U,ht.width,ht.height),kt&&Je(R,ht,At,yt)):e.texImage2D(i.TEXTURE_2D,0,U,ht.width,ht.height,0,At,yt,ht.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){_t&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,U,dt[0].width,dt[0].height,ht.depth);for(let vt=0,ae=dt.length;vt<ae;vt++)if(st=dt[vt],R.format!==Ri)if(At!==null)if(_t){if(kt)if(R.layerUpdates.size>0){let $t=td(st.width,st.height,R.format,R.type);for(let It of R.layerUpdates){let he=st.data.subarray(It*$t/st.data.BYTES_PER_ELEMENT,(It+1)*$t/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,It,st.width,st.height,1,At,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,st.width,st.height,ht.depth,At,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,U,st.width,st.height,ht.depth,0,st.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,st.width,st.height,ht.depth,At,yt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,U,st.width,st.height,ht.depth,0,At,yt,st.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{_t&&Pt&&e.texStorage2D(i.TEXTURE_2D,Yt,U,dt[0].width,dt[0].height);for(let vt=0,ae=dt.length;vt<ae;vt++)st=dt[vt],R.format!==Ri?At!==null?_t?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,st.width,st.height,At,st.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,U,st.width,st.height,0,st.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?kt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,st.width,st.height,At,yt,st.data):e.texImage2D(i.TEXTURE_2D,vt,U,st.width,st.height,0,At,yt,st.data)}else if(R.isDataArrayTexture)if(_t){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,U,ht.width,ht.height,ht.depth),kt)if(R.layerUpdates.size>0){let vt=td(ht.width,ht.height,R.format,R.type);for(let ae of R.layerUpdates){let $t=ht.data.subarray(ae*vt/ht.data.BYTES_PER_ELEMENT,(ae+1)*vt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,ht.width,ht.height,1,At,yt,$t)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,At,yt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ht.width,ht.height,ht.depth,0,At,yt,ht.data);else if(R.isData3DTexture)_t?(Pt&&e.texStorage3D(i.TEXTURE_3D,Yt,U,ht.width,ht.height,ht.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,At,yt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,U,ht.width,ht.height,ht.depth,0,At,yt,ht.data);else if(R.isFramebufferTexture){if(Pt)if(_t)e.texStorage2D(i.TEXTURE_2D,Yt,U,ht.width,ht.height);else{let vt=ht.width,ae=ht.height;for(let $t=0;$t<Yt;$t++)e.texImage2D(i.TEXTURE_2D,$t,U,vt,ae,0,At,yt,null),vt>>=1,ae>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let vt=i.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==vt){vt.appendChild(ht),d.add(R),vt.onpaint=he=>{let Qe=he.changedElements;for(let si of d)Qe.includes(si.image)&&(si.needsUpdate=!0)},vt.requestPaint();return}let ae;try{ae=vt.getElementImageDefaultSize(ht)}catch(he){if(he.name!=="InvalidStateError")throw he;vt.requestPaint();return}let $t=Math.ceil(ae.width),It=Math.ceil(ae.height);if($t===0||It===0)return;(Pt||L.__width!==$t||L.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$t,It,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=$t,L.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ht,{width:$t,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(_t&&Pt){let vt=Nt(dt[0]);e.texStorage2D(i.TEXTURE_2D,Yt,U,vt.width,vt.height)}for(let vt=0,ae=dt.length;vt<ae;vt++)st=dt[vt],_t?kt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,At,yt,st):e.texImage2D(i.TEXTURE_2D,vt,U,At,yt,st);R.generateMipmaps=!1}else if(_t){if(Pt){let vt=Nt(ht);e.texStorage2D(i.TEXTURE_2D,Yt,U,vt.width,vt.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,yt,ht)}else e.texImage2D(i.TEXTURE_2D,0,U,At,yt,ht);_(R)&&R.mipmapsAutoUpdate===!0&&T(Mt),Et.__version=Rt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function wn(L,R,Y){if(R.image.length!==6)return;let Mt=Le(L,R),rt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Y);let Rt=n.get(rt);if(rt.version!==Rt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+Y);let Et=ye.getPrimaries(ye.workingColorSpace),ct=R.colorSpace===ys?null:ye.getPrimaries(R.colorSpace),ht=R.colorSpace===ys||Et===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let At=R.isCompressedTexture||R.image[0].isCompressedTexture,yt=R.image[0]&&R.image[0].isDataTexture,U=[];for(let It=0;It<6;It++)!At&&!yt?U[It]=x(R.image[It],!0,s.maxCubemapSize):U[It]=yt?R.image[It].image:R.image[It],U[It]=St(R,U[It]);let st=U[0],dt=r.convert(R.format,R.colorSpace),_t=r.convert(R.type),Pt=w(R.internalFormat,dt,_t,R.normalized,R.colorSpace),kt=R.isVideoTexture!==!0,Yt=Rt.__version===void 0||Mt===!0,vt=rt.dataReady,ae=v(R,st);ge(i.TEXTURE_CUBE_MAP,R);let $t;if(R.isDepthTexture){if(Pt=y(R.format===Xi,R.type),Yt)if(kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,st.width,st.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Pt,st.width,st.height,0,dt,_t,null)}else if(At){kt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Pt,st.width,st.height);for(let It=0;It<6;It++){$t=U[It].mipmaps;for(let he=0;he<$t.length;he++){let Qe=$t[he];R.format!==Ri?dt!==null?kt?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,he,0,0,Qe.width,Qe.height,dt,Qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,he,Pt,Qe.width,Qe.height,0,Qe.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,he,0,0,Qe.width,Qe.height,dt,_t,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,he,Pt,Qe.width,Qe.height,0,dt,_t,Qe.data)}}}else{if($t=R.mipmaps,kt&&Yt){$t.length>0&&ae++;let It=Nt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Pt,It.width,It.height)}for(let It=0;It<6;It++)if(yt){kt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,U[It].width,U[It].height,dt,_t,U[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Pt,U[It].width,U[It].height,0,dt,_t,U[It].data);for(let he=0;he<$t.length;he++){let si=$t[he].image[It].image;kt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,he+1,0,0,si.width,si.height,dt,_t,si.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,he+1,Pt,si.width,si.height,0,dt,_t,si.data)}}else{kt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,dt,_t,U[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Pt,dt,_t,U[It]);for(let he=0;he<$t.length;he++){let Qe=$t[he];kt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,he+1,0,0,dt,_t,Qe.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,he+1,Pt,dt,_t,Qe.image[It])}}}_(R)&&R.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),Rt.__version=rt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Se(L,R,Y,Mt,rt,Rt){let Et=r.convert(Y.format,Y.colorSpace),ct=r.convert(Y.type),ht=w(Y.internalFormat,Et,ct,Y.normalized,Y.colorSpace),At=n.get(R),yt=n.get(Y);if(yt.__renderTarget=R,!At.__hasExternalTextures){let U=Math.max(1,R.width>>Rt),st=Math.max(1,R.height>>Rt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Rt,ht,U,st,R.depth,0,Et,ct,null):e.texImage2D(rt,Rt,ht,U,st,0,Et,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Ct(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,rt,yt.__webglTexture,0,De(R)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,rt,yt.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(L,R,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){let Mt=R.depthTexture,rt=Mt&&Mt.isDepthTexture?Mt.type:null,Rt=y(R.stencilBuffer,rt),Et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(R),Rt,R.width,R.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(R),Rt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,L)}else{let Mt=R.textures;for(let rt=0;rt<Mt.length;rt++){let Rt=Mt[rt],Et=r.convert(Rt.format,Rt.colorSpace),ct=r.convert(Rt.type),ht=w(Rt.internalFormat,Et,ct,Rt.normalized,Rt.colorSpace);Ct(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(R),ht,R.width,R.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(R),ht,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ht,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function cn(L,R,Y){let Mt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(R.depthTexture);rt.__renderTarget=R;let Rt=Mt?R.depthTexture.image[0]:R.depthTexture.image;(!rt.__webglTexture||Rt.width!==R.width||Rt.height!==R.height)&&(Rt.width=R.width,Rt.height=R.height,R.depthTexture.needsUpdate=!0),Mt?bt(R.depthTexture,0):ot(R.depthTexture,0);let Et=rt.__webglTexture,ct=De(R),ht=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,At=R.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Bi)Ct(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ht,Et,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,At,ht,Et,0);else if(R.depthTexture.format===Xi)Ct(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ht,Et,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,At,ht,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(L){let R=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let Mt=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Mt){let rt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Mt.removeEventListener("dispose",rt)};Mt.addEventListener("dispose",rt),R.__depthDisposeCallback=rt}R.__boundDepthTexture=Mt}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(Y)for(let Mt=0;Mt<6;Mt++)cn(R.__webglFramebuffer[Mt],L,Mt);else L.texture.mipmaps.length>0?cn(R.__webglFramebuffer[0],L,0):cn(R.__webglFramebuffer,L,0);else if(Y){R.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Mt]),R.__webglDepthbuffer[Mt]===void 0)R.__webglDepthbuffer[Mt]=i.createRenderbuffer(),He(R.__webglDepthbuffer[Mt],L,!1);else{let rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=R.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Rt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),He(R.__webglDepthbuffer,L,!1);else{let rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(L,R,Y){let Mt=n.get(L);R!==void 0&&Se(Mt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Sn(L)}function Bn(L){let R=L.texture,Y=n.get(L),Mt=n.get(R);L.addEventListener("dispose",O),I(L);let rt=L.textures,Rt=L.isWebGLCubeRenderTarget===!0,Et=rt.length>1;if(Et||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=R.version,a.memory.textures++),Rt){Y.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(R.mipmaps.length>0){Y.__webglFramebuffer[ct]=[];for(let ht=0;ht<R.mipmaps.length;ht++)Y.__webglFramebuffer[ct][ht]=i.createFramebuffer()}else Y.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(R.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ct=0;ct<R.mipmaps.length;ct++)Y.__webglFramebuffer[ct]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ct=0,ht=rt.length;ct<ht;ct++){let At=n.get(rt[ct]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Ct(L)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ct=0;ct<rt.length;ct++){let ht=rt[ct];Y.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ct]);let At=r.convert(ht.format,ht.colorSpace),yt=r.convert(ht.type),U=w(ht.internalFormat,At,yt,ht.normalized,ht.colorSpace,L.isXRRenderTarget===!0),st=De(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,U,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),He(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),ge(i.TEXTURE_CUBE_MAP,R);for(let ct=0;ct<6;ct++)if(R.mipmaps.length>0)for(let ht=0;ht<R.mipmaps.length;ht++)Se(Y.__webglFramebuffer[ct][ht],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ht);else Se(Y.__webglFramebuffer[ct],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);_(R)?T(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let ct=0,ht=rt.length;ct<ht;ct++){let At=rt[ct],yt=n.get(At),U=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,yt.__webglTexture),ge(U,At),Se(Y.__webglFramebuffer,L,At,i.COLOR_ATTACHMENT0+ct,U,0),_(At)&&T(U)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ct=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,Mt.__webglTexture),ge(ct,R),R.mipmaps.length>0)for(let ht=0;ht<R.mipmaps.length;ht++)Se(Y.__webglFramebuffer[ht],L,R,i.COLOR_ATTACHMENT0,ct,ht);else Se(Y.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,ct,0);_(R)?T(ct):R.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Sn(L)}function j(L){let R=L.textures;for(let Y=0,Mt=R.length;Y<Mt;Y++){let rt=R[Y];if(_(rt)&&rt.mipmapsAutoUpdate===!0){let Rt=A(L),Et=n.get(rt).__webglTexture;e.bindTexture(Rt,Et),T(Rt),e.unbindTexture()}}}let Rn=[];function ve(L){if(L.samples>0){if(Ct(L)===!1){let R=L.textures,Y=L.width,Mt=L.height,rt=i.COLOR_BUFFER_BIT,Rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(L),ct=R.length>1;if(ct)for(let At=0;At<R.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let At=0;At<R.length;At++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[At]);let yt=n.get(R[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,Y,Mt,0,0,Y,Mt,rt,i.NEAREST),c===!0&&(Rn.length=0,Rn.push(i.COLOR_ATTACHMENT0+At),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Rn.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let At=0;At<R.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Et.__webglColorRenderbuffer[At]);let yt=n.get(R[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function De(L){return Math.min(s.maxSamples,L.samples)}function Ct(L){let R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ee(L){let R=a.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function St(L,R){let Y=L.colorSpace,Mt=L.format,rt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Ma&&Y!==ys&&(ye.getTransfer(Y)===Re?(Mt!==Ri||rt!==Gn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",Y)),R}function Nt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Ot,this.resetTextureUnits=tt,this.getTextureUnits=pt,this.setTextureUnits=wt,this.setTexture2D=ot,this.setTexture2DArray=xt,this.setTexture3D=Tt,this.setTextureCube=bt,this.rebindTextures=Ye,this.setupRenderTarget=Bn,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Ct,this.dispose=X}function s1(i,t){function e(n,s=ys){let r,a=ye.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Cc)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===Gh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===Ri)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===Bs)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===ja||n===Ka||n===Za||n===Ja)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Oc||n===Bc||n===Uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===$c||n===Gc||n===Hc||n===Vc||n===Qa||n===Wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===$c)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hc)return r.COMPRESSED_R11_EAC;if(n===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qa)return r.COMPRESSED_RG11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qc||n===Xc||n===Yc||n===jc||n===Kc||n===Zc||n===Jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ol||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===hl||n===to||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var r1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Wi({vertexShader:r1,fragmentShader:a1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gd=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null,b=typeof XRWebGLBinding<"u",g=new md,p={},x=e.getContextAttributes(),_=null,T=null,A=[],w=[],y=new ue,v=null,I=null,S=new kn;S.viewport=new Oe;let P=new kn;P.viewport=new Oe;let O=[S,P],N=new Ac,D=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ot=A[V];return ot===void 0&&(ot=new zr,A[V]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(V){let ot=A[V];return ot===void 0&&(ot=new zr,A[V]=ot),ot.getGripSpace()},this.getHand=function(V){let ot=A[V];return ot===void 0&&(ot=new zr,A[V]=ot),ot.getHandSpace()};function $(V){let ot=w.indexOf(V.inputSource);if(ot===-1)return;let xt=A[ot];xt!==void 0&&(xt.update(V.inputSource,V.frame,l||a),xt.dispatchEvent({type:V.type,data:V.inputSource}))}function K(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",H);for(let V=0;V<A.length;V++){let ot=w[V];ot!==null&&(w[V]=null,A[V].disconnect(ot))}D=null,X=null,g.reset();for(let V in p)delete p[V];if(t.setRenderTarget(_),f=null,u=null,d=null,s=null,T=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(y.width,y.height,!1),I!==null){let V=I.camera;V.fov=I.fov,V.zoom=I.zoom,V.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",K),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Tt=null,bt=null;x.depth&&(bt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=x.stencil?Xi:Bi,Tt=x.stencil?or:Ai);let Vt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new jn(u.textureWidth,u.textureHeight,{format:Ri,type:Gn,depthTexture:new fs(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new jn(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(V){for(let ot=0;ot<V.removed.length;ot++){let xt=V.removed[ot],Tt=w.indexOf(xt);Tt>=0&&(w[Tt]=null,A[Tt].disconnect(xt))}for(let ot=0;ot<V.added.length;ot++){let xt=V.added[ot],Tt=w.indexOf(xt);if(Tt===-1){for(let Vt=0;Vt<A.length;Vt++)if(Vt>=w.length){w.push(xt),Tt=Vt;break}else if(w[Vt]===null){w[Vt]=xt,Tt=Vt;break}if(Tt===-1)break}let bt=A[Tt];bt&&bt.connect(xt)}}function B(V,ot){ot===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ot.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ot=V.near,xt=V.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),N.near=P.near=S.near=ot,N.far=P.far=S.far=xt,(D!==N.near||X!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,X=N.far),N.layers.mask=V.layers.mask|6,S.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let Tt=V.parent,bt=N.cameras;B(N,Tt);for(let Vt=0;Vt<bt.length;Vt++)B(bt[Vt],Tt);N.projectionMatrix.copy(S.projectionMatrix),N.projectionMatrixInverse.copy(S.projectionMatrixInverse),I===null&&V.isPerspectiveCamera&&(I={camera:V,fov:V.fov,zoom:V.zoom}),tt(V,N,Tt)};function tt(V,ot,xt){xt===null?V.matrix.copy(ot.matrixWorld):(V.matrix.copy(xt.matrixWorld),V.matrix.invert(),V.matrix.multiply(ot.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ot.projectionMatrix),V.projectionMatrixInverse.copy(ot.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=oc*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(V){return p[V]};let pt=null;function wt(V,ot){if(h=ot.getViewerPose(l||a),m=ot,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let Tt=!1;xt.length!==N.cameras.length&&(N.cameras.length=0,Tt=!0);for(let Xt=0;Xt<xt.length;Xt++){let ge=xt[Xt],Le=null;if(f!==null)Le=f.getViewport(ge);else{let Je=d.getViewSubImage(u,ge);Le=Je.viewport,Xt===0&&(t.setRenderTargetTextures(T,Je.colorTexture,Je.depthStencilTexture),t.setRenderTarget(T))}let fe=O[Xt];fe===void 0&&(fe=new kn,fe.layers.enable(Xt),fe.viewport=new Oe,O[Xt]=fe),fe.matrix.fromArray(ge.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ge.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Le.x,Le.y,Le.width,Le.height),Xt===0&&(N.matrix.copy(fe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Tt===!0&&N.cameras.push(fe)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let Xt=d.getDepthInformation(xt[0]);Xt&&Xt.isValid&&Xt.texture&&g.init(Xt,s.renderState)}if(bt&&bt.includes("camera-access")&&b){t.state.unbindTexture(),d=n.getBinding();for(let Xt=0;Xt<xt.length;Xt++){let ge=xt[Xt].camera;if(ge){let Le=p[ge];Le||(Le=new Oa,p[ge]=Le);let fe=d.getCameraImage(ge);Le.sourceTexture=fe}}}}for(let xt=0;xt<A.length;xt++){let Tt=w[xt],bt=A[xt];Tt!==null&&bt!==void 0&&bt.update(Tt,ot,l||a)}pt&&pt(V,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}let Ot=new $f;Ot.setAnimationLoop(wt),this.setAnimationLoop=function(V){pt=V},this.dispose=function(){}}},o1=new we,Zf=new se;Zf.set(-1,0,0,0,1,0,0,0,1);function c1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,_,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,T)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=t.get(p),_=x.envMap,T=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(T)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Zf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l1(i,t,e,n){let s={},r={};function a(x,_){let T=_.program;n.uniformBlockBinding(x,T,s[x.id])}function o(x,_){let T=s[x.id];T===void 0&&(m(x),T=c(x),s[x.id]=T,x.addEventListener("dispose",g));let A=_.program;n.updateUBOMapping(x,A);let w=t.render.frame;r[x.id]!==w&&(l(x),r[x.id]=w)}function c(x){let _=i.createBuffer(),T=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(x){let _=s[x.id],T=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,y=T.length;w<y;w++){let v=T[w];if(Array.isArray(v))for(let I=0,S=v.length;I<S;I++)h(v[I],w,I,A);else h(v,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,_,T,A){if(u(x,_,T,A)===!0){let w=x.__offset,y=x.value;if(Array.isArray(y)){let v=0;for(let I=0;I<y.length;I++){let S=y[I],P=b(S,!0);d(S,x.__data,v),v+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function d(x,_,T){typeof x=="number"||typeof x=="boolean"?_[T]=x:x.isMatrix3?(_[T]=x.elements[0],_[T+1]=x.elements[1],_[T+2]=x.elements[2],_[T+3]=0,_[T+4]=x.elements[3],_[T+5]=x.elements[4],_[T+6]=x.elements[5],_[T+7]=0,_[T+8]=x.elements[6],_[T+9]=x.elements[7],_[T+10]=x.elements[8],_[T+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-T),T):x.toArray(_,T)}function u(x,_,T,A){let w=x.value,y=_+"_"+T;if(Array.isArray(w)){A[y]===void 0&&(A[y]=[]);let v=A[y],I=!1;for(let S=0;S<w.length;S++)f(w[S],v,S)===!0&&(I=!0);return I}return f(w,A,y)}function f(x,_,T){if(_[T]===void 0)return typeof x=="number"||typeof x=="boolean"?_[T]=x:ArrayBuffer.isView(x)?_[T]=x.slice():_[T]=x.clone(),!0;{let A=_[T];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return _[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function m(x){let _=x.uniforms,T=0,A=16;for(let y=0,v=_.length;y<v;y++){let I=Array.isArray(_[y])?_[y]:[_[y]];for(let S=0,P=I.length;S<P;S++){let O=I[S],N=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(_[y])||Array.isArray(O.value),X=T;for(let K=0,H=N.length;K<H;K++){let B=N[K],tt=b(B,D),pt=T%A,wt=pt%tt.boundary,Ot=pt+wt;T+=wt,Ot!==0&&A-Ot<tt.storage&&(T+=A-Ot),K===0&&(X=T),T+=tt.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((T-X)/Float32Array.BYTES_PER_ELEMENT),O.__offset=X}}let w=T%A;return w>0&&(T+=A-w),x.__size=T,x.__cache={},this}function b(x,_){let T={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(T.boundary=4,T.storage=4):x.isVector2?(T.boundary=8,T.storage=8):x.isVector3||x.isColor?(T.boundary=16,T.storage=12):x.isVector4?(T.boundary=16,T.storage=16):x.isMatrix3?(T.boundary=16,T.storage=48):x.isMatrix4?(T.boundary=16,T.storage=64):x.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(T.boundary=16,T.storage=x.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(x){let _=x.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var h1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function d1(){return Yi===null&&(Yi=new La(h1,16,16,Bs,Ei),Yi.name="DFG_LUT",Yi.minFilter=Ln,Yi.magFilter=Ln,Yi.wrapS=Fi,Yi.wrapT=Fi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var xl=class{constructor(t={}){let{canvas:e=uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Gn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let b=f,g=new Set([Nc,Dc,Lc]),p=new Set([Gn,Ai,qr,or,Pc,kc]),x=new Uint32Array(4),_=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,y=[],v=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,P=!1,O=null,N=null,D=null,X=null;this._outputColorSpace=pn;let $=0,K=0,H=null,B=-1,tt=null,pt=new Oe,wt=new Oe,Ot=null,V=new te(0),ot=0,xt=e.width,Tt=e.height,bt=1,Vt=null,Xe=null,Xt=new Oe(0,0,xt,Tt),ge=new Oe(0,0,xt,Tt),Le=!1,fe=new Ps,Je=new dc,ke=!1,wn=!1,Se=new we,He=new nt,cn=new Oe,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function Bn(){return H===null?bt:1}let j=n;function Rn(C,E){return e.getContext(C,E)}let ve,De,Ct,Ee,St,Nt,L,R,Y,Mt,rt,Rt,Et,ct,ht,At,yt,U,st,dt,_t,Pt,kt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",It,!1),j===null){let E="webgl2";if(j=Rn(E,C),j===null)throw Rn(E)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(C){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Qt("WebGLRenderer: "+C.message),C}function Yt(){ve=new My(j),ve.init(),_t=new s1(j,ve),De=new dy(j,ve,t,_t),Ct=new n1(j,ve),De.reversedDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),N=j.createFramebuffer(),D=j.createFramebuffer(),X=j.createFramebuffer(),Ee=new Ty(j),St=new Gx,Nt=new i1(j,ve,Ct,St,De,_t,Ee),L=new by(S),R=new Sm(j),Pt=new ly(j,R),Y=new wy(j,R,Ee,Pt),Mt=new Ey(j,Y,R,Pt,Ee),U=new Ay(j,De,Nt),ht=new uy(St),rt=new $x(S,L,ve,De,Pt,ht),Rt=new c1(S,St),Et=new Vx,ct=new Kx(ve),yt=new cy(S,L,Ct,Mt,m,c),At=new e1(S,Mt,De),kt=new l1(j,Ee,De,Ct),st=new hy(j,ve,Ee),dt=new Sy(j,ve,Ee),Ee.programs=rt.programs,S.capabilities=De,S.extensions=ve,S.properties=St,S.renderLists=Et,S.shadowMap=At,S.state=Ct,S.info=Ee}b!==Gn&&(I=new Cy(b,e.width,e.height,o,s,r));let vt=new gd(S,j);this.xr=vt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let C=ve.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ve.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(C){C===void 0||C===bt||(bt=C,this.setSize(xt,Tt,!1))},this.getSize=function(C){return C.set(xt,Tt)},this.setSize=function(C,E,F=!0){if(vt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=C,Tt=E,e.width=Math.floor(C*bt),e.height=Math.floor(E*bt),F===!0&&(e.style.width=C+"px",e.style.height=E+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,E)},this.getDrawingBufferSize=function(C){return C.set(xt*bt,Tt*bt).floor()},this.setDrawingBufferSize=function(C,E,F){xt=C,Tt=E,bt=F,e.width=Math.floor(C*F),e.height=Math.floor(E*F),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,E)},this.setEffects=function(C){if(b===Gn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let E=0;E<C.length;E++)if(C[E].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(pt)},this.getViewport=function(C){return C.copy(Xt)},this.setViewport=function(C,E,F,G){C.isVector4?Xt.set(C.x,C.y,C.z,C.w):Xt.set(C,E,F,G),Ct.viewport(pt.copy(Xt).multiplyScalar(Bn()).round())},this.getScissor=function(C){return C.copy(ge)},this.setScissor=function(C,E,F,G){C.isVector4?ge.set(C.x,C.y,C.z,C.w):ge.set(C,E,F,G),Ct.scissor(wt.copy(ge).multiplyScalar(Bn()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(C){Ct.setScissorTest(Le=C)},this.setOpaqueSort=function(C){Vt=C},this.setTransparentSort=function(C){Xe=C},this.getClearColor=function(C){return C.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(C=!0,E=!0,F=!0){let G=0;if(C){let M=!1;if(H!==null){let q=H.texture.format;M=g.has(q)}if(M){let q=H.texture.type,Q=p.has(q),W=yt.getClearColor(),et=yt.getClearAlpha(),it=W.r,ft=W.g,Ft=W.b;Q?(x[0]=it,x[1]=ft,x[2]=Ft,x[3]=et,j.clearBufferuiv(j.COLOR,0,x)):(_[0]=it,_[1]=ft,_[2]=Ft,_[3]=et,j.clearBufferiv(j.COLOR,0,_))}else G|=j.COLOR_BUFFER_BIT}E&&(G|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(G|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&j.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",It,!1),I!==null&&I.dispose(),yt.dispose(),Et.dispose(),ct.dispose(),Nt.dispose(),St.dispose(),L.dispose(),Mt.dispose(),Y.dispose(),Pt.dispose(),kt.dispose(),rt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Ms),vt.removeEventListener("sessionend",gr),Un.stop()};function ae(C){C.preventDefault(),jh("WebGLRenderer: Context Lost."),P=!0}function $t(){jh("WebGLRenderer: Context Restored."),P=!1;let C=Ee.autoReset,E=At.enabled,F=At.autoUpdate,G=At.needsUpdate,M=At.type;Yt(),Ee.autoReset=C,At.enabled=E,At.autoUpdate=F,At.needsUpdate=G,At.type=M}function It(C){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function he(C){let E=C.target;E.removeEventListener("dispose",he),Qe(E)}function Qe(C){si(C),St.remove(C)}function si(C){let E=St.get(C).programs;E!==void 0&&(E.forEach(function(F){rt.releaseProgram(F)}),(C.isShaderMaterial||C.isNodeMaterial)&&rt.releaseShaderCache(C))}this.renderBufferDirect=function(C,E,F,G,M,q){E===null&&(E=Sn);let Q=M.isMesh&&M.matrixWorld.determinantAffine()<0,W=ts(C,E,F,G,M);Ct.setMaterial(G,Q);let et=F.index,it=1;if(G.wireframe===!0){if(et=Y.getWireframeAttribute(F),et===void 0)return;it=2}let ft=F.drawRange,Ft=F.attributes.position,lt=ft.start*it,zt=(ft.start+ft.count)*it;q!==null&&(lt=Math.max(lt,q.start*it),zt=Math.min(zt,(q.start+q.count)*it)),et!==null?(lt=Math.max(lt,0),zt=Math.min(zt,et.count)):Ft!=null&&(lt=Math.max(lt,0),zt=Math.min(zt,Ft.count));let Ut=zt-lt;if(Ut<0||Ut===1/0)return;Pt.setup(M,G,W,F,et);let Gt,Kt=st;if(et!==null&&(Gt=R.get(et),Kt=dt,Kt.setIndex(Gt)),M.isMesh)G.wireframe===!0?(Ct.setLineWidth(G.wireframeLinewidth*Bn()),Kt.setMode(j.LINES)):Kt.setMode(j.TRIANGLES);else if(M.isLine){let Be=G.linewidth;Be===void 0&&(Be=1),Ct.setLineWidth(Be*Bn()),M.isLineSegments?Kt.setMode(j.LINES):M.isLineLoop?Kt.setMode(j.LINE_LOOP):Kt.setMode(j.LINE_STRIP)}else M.isPoints?Kt.setMode(j.POINTS):M.isSprite&&Kt.setMode(j.TRIANGLES);if(M.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Kt.renderMultiDraw(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount);else{let Be=M._multiDrawStarts,Lt=M._multiDrawCounts,_e=M._multiDrawCount,ce=et?R.get(et).bytesPerElement:1,ri=St.get(G).currentProgram.getUniforms();for(let je=0;je<_e;je++)ri.setValue(j,"_gl_DrawID",je),Kt.render(Be[je]/ce,Lt[je])}else if(M.isInstancedMesh)Kt.renderInstances(lt,Ut,M.count);else if(F.isInstancedBufferGeometry){let Be=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Lt=Math.min(F.instanceCount,Be);Kt.renderInstances(lt,Ut,Lt)}else Kt.render(lt,Ut)};function Vs(C,E,F,G){O!==null&&C.isNodeMaterial&&O.setObject(G,C),ke===!0&&ht.setState(C,F,!1),C.transparent===!0&&C.side===Jn&&C.forceSinglePass===!1?(C.side=Nn,C.needsUpdate=!0,qs(C,E,G),C.side=Fs,C.needsUpdate=!0,qs(C,E,G),C.side=Jn):qs(C,E,G)}this.compile=function(C,E,F=null){F===null&&(F=C),O!==null&&O.renderStart(C,E,F),w=ct.get(F),w.init(E),v.push(w),F.traverseVisible(function(M){M.isLight&&M.layers.test(E.layers)&&(w.pushLight(M),M.castShadow&&w.pushShadow(M))}),C!==F&&C.traverseVisible(function(M){M.isLight&&M.layers.test(E.layers)&&(w.pushLight(M),M.castShadow&&w.pushShadow(M))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),wn=this.localClippingEnabled,ke=ht.init(this.clippingPlanes,wn),ke===!0&&ht.setGlobalState(this.clippingPlanes,E),O!==null&&At.render(w.state.shadowsArray,F,E);let G=new Set;return C.traverse(function(M){if(!(M.isMesh||M.isPoints||M.isLine||M.isSprite))return;let q=M.material;if(q)if(Array.isArray(q))for(let Q=0;Q<q.length;Q++){let W=q[Q];Vs(W,F,E,M),G.add(W)}else Vs(q,F,E,M),G.add(q)}),w=v.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(C,E,F=null){let G=this.compile(C,E,F);return new Promise(M=>{function q(){if(G.forEach(function(Q){let et=St.get(Q).currentProgram;(et===void 0||et.isReady())&&G.delete(Q)}),G.size===0){M(C);return}setTimeout(q,10)}ve.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let mr=null;function ca(C){mr&&mr(C)}function Ms(){Un.stop()}function gr(){Un.start()}let Un=new $f;Un.setAnimationLoop(ca),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(C){mr=C,vt.setAnimationLoop(C),C===null?Un.stop():Un.start()},vt.addEventListener("sessionstart",Ms),vt.addEventListener("sessionend",gr),this.render=function(C,E){if(E!==void 0&&E.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(C,E);let F=vt.enabled===!0&&vt.isPresenting===!0,G=I!==null&&(H===null||F)&&I.begin(S,H);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),E.parent===null&&E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(E),E=vt.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,E,H),w=ct.get(C,v.length),w.init(E),w.state.textureUnits=Nt.getTextureUnits(),v.push(w),Se.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),E.isArrayCamera?Je.setFromArrayCamera(E):fe.setFromProjectionMatrix(Se,fi,E.reversedDepth),wn=this.localClippingEnabled,ke=ht.init(this.clippingPlanes,wn),A=Et.get(C,y.length),A.init(),y.push(A),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Q=S.xr.getDepthSensingMesh();Q!==null&&la(Q,E,-1/0,S.sortObjects)}la(C,E,0,S.sortObjects),A.finish(),O!==null&&O.updateLights(w.state.lightsArray),S.sortObjects===!0&&A.sort(Vt,Xe),Ye=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Ye&&yt.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),ke===!0&&ht.beginShadows();let M=w.state.shadowsArray;if(At.render(M,C,E),ke===!0&&ht.endShadows(),(G&&I.hasRenderPass())===!1){let Q=A.opaque,W=A.transmissive;if(w.setupLights(),E.isArrayCamera){let et=E.cameras;if(W.length>0)for(let it=0,ft=et.length;it<ft;it++){let Ft=et[it];Pi(Q,W,C,Ft)}Ye&&yt.render(C);for(let it=0,ft=et.length;it<ft;it++){let Ft=et[it];Ws(A,C,Ft,Ft.viewport)}}else W.length>0&&Pi(Q,W,C,E),Ye&&yt.render(C),Ws(A,C,E)}H!==null&&K===0&&(Nt.updateMultisampleRenderTarget(H),Nt.updateRenderTargetMipmap(H)),G&&I.end(S),C.isScene===!0&&C.onAfterRender(S,C,E),Pt.resetDefaultState(),B=-1,tt=null,v.pop(),v.length>0?(w=v[v.length-1],Nt.setTextureUnits(w.state.textureUnits),ke===!0&&ht.setGlobalState(S.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,O!==null&&O.renderEnd()};function la(C,E,F,G){if(C.visible===!1)return;if(C.layers.test(E.layers)){if(C.isGroup)F=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(E);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Q=E.isArrayCamera?Je:fe;if(!C.frustumCulled||C.intersectsFrustum(Q)){G&&cn.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Se);let W=Mt.update(C),et=C.material;et.visible&&A.push(C,W,et,F,cn.z,null,E)}}else if(C.isMesh||C.isLine||C.isPoints){let Q=E.isArrayCamera?Je:fe;if(!C.frustumCulled||C.intersectsFrustum(Q)){let W=Mt.update(C),et=C.material;if(G&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),cn.copy(C.boundingSphere.center)):(W.boundingSphere===null&&W.computeBoundingSphere(),cn.copy(W.boundingSphere.center)),cn.applyMatrix4(C.matrixWorld).applyMatrix4(Se)),Array.isArray(et)){let it=W.groups;for(let ft=0,Ft=it.length;ft<Ft;ft++){let lt=it[ft],zt=et[lt.materialIndex];zt&&zt.visible&&A.push(C,W,zt,F,cn.z,lt,E)}}else et.visible&&A.push(C,W,et,F,cn.z,null,E)}}}let q=C.children;for(let Q=0,W=q.length;Q<W;Q++)la(q[Q],E,F,G)}function Ws(C,E,F,G){let{opaque:M,transmissive:q,transparent:Q}=C;w.setupLightsView(F),ke===!0&&ht.setGlobalState(S.clippingPlanes,F),G&&Ct.viewport(pt.copy(G)),M.length>0&&Qi(M,E,F),q.length>0&&Qi(q,E,F),Q.length>0&&Qi(Q,E,F),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Pi(C,E,F,G){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let lt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new jn(1,1,{generateMipmaps:!0,type:lt?Ei:Gn,minFilter:ar,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let q=w.state.transmissionRenderTarget[G.id],Q=G.viewport||pt;q.setSize(Q.z*S.transmissionResolutionScale,Q.w*S.transmissionResolutionScale);let W=S.getRenderTarget(),et=S.getActiveCubeFace(),it=S.getActiveMipmapLevel();S.setRenderTarget(q),S.getClearColor(V),ot=S.getClearAlpha(),ot<1&&S.setClearColor(16777215,.5),S.clear(),Ye&&yt.render(F);let ft=S.toneMapping;S.toneMapping=qi;let Ft=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),ke===!0&&ht.setGlobalState(S.clippingPlanes,G),Qi(C,F,G),Nt.updateMultisampleRenderTarget(q),Nt.updateRenderTargetMipmap(q),ve.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let zt=0,Ut=E.length;zt<Ut;zt++){let Gt=E[zt],{object:Kt,geometry:Be,material:Lt,group:_e}=Gt;if(Lt.side===Jn&&Kt.layers.test(G.layers)){let ce=Lt.side;Lt.side=Nn,Lt.needsUpdate=!0,yr(Kt,F,G,Be,Lt,_e),Lt.side=ce,Lt.needsUpdate=!0,lt=!0}}lt===!0&&(Nt.updateMultisampleRenderTarget(q),Nt.updateRenderTargetMipmap(q))}S.setRenderTarget(W,et,it),S.setClearColor(V,ot),Ft!==void 0&&(G.viewport=Ft),S.toneMapping=ft}function Qi(C,E,F){let G=E.isScene===!0?E.overrideMaterial:null;for(let M=0,q=C.length;M<q;M++){let Q=C[M],{object:W,geometry:et,group:it}=Q,ft=Q.material;ft.allowOverride===!0&&G!==null&&(ft=G),W.layers.test(F.layers)&&yr(W,E,F,et,ft,it)}}function yr(C,E,F,G,M,q){O!==null&&M.isNodeMaterial&&O.setObject(C,M),C.onBeforeRender(S,E,F,G,M,q),C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),M.onBeforeRender(S,E,F,G,C,q),M.transparent===!0&&M.side===Jn&&M.forceSinglePass===!1?(M.side=Nn,M.needsUpdate=!0,S.renderBufferDirect(F,E,G,M,C,q),M.side=Fs,M.needsUpdate=!0,S.renderBufferDirect(F,E,G,M,C,q),M.side=Jn):S.renderBufferDirect(F,E,G,M,C,q),C.onAfterRender(S,E,F,G,M,q)}function go(C){let E=0;for(let F of C)F.texture!==null&&E++;return E}function qs(C,E,F){E.isScene!==!0&&(E=Sn);let G=St.get(C),M=w.state.lights,q=w.state.shadowsArray,Q=M.state.version,W=rt.getParameters(C,M.state,q,E,F,w.state.lightProbeGridArray),et=rt.getProgramCacheKey(W),it=G.programs;G.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?E.environment:null,G.fog=E.fog;let ft=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;G.envMap=L.get(C.envMap||G.environment,ft),G.envMapRotation=G.environment!==null&&C.envMap===null?E.environmentRotation:C.envMapRotation,it===void 0&&(C.addEventListener("dispose",he),it=new Map,G.programs=it,G.programVariants=new Map);let Ft=it.get(et);if(Ft!==void 0){if(G.currentProgram===Ft&&G.lightsStateVersion===Q)return xr(C,W),Ft}else W.uniforms=rt.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,F,W),C.onBeforeCompile(W,S),Ft=rt.acquireProgram(W,et),it.set(et,Ft),G.uniforms=W.uniforms;let lt=G.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(lt.clippingPlanes=ht.uniform),xr(C,W),G.needsLights=$l(C),G.lightsStateVersion=Q,G.needsLights&&(lt.ambientLightColor.value=M.state.ambient,lt.sunLights.value=M.state.sun,lt.sunLightShadows.value=M.state.sunShadow,lt.directionalLights.value=M.state.directional,lt.directionalLightShadows.value=M.state.directionalShadow,lt.spotLights.value=M.state.spot,lt.spotLightShadows.value=M.state.spotShadow,lt.rectAreaLights.value=M.state.rectArea,lt.ltc_1.value=M.state.rectAreaLTC1,lt.ltc_2.value=M.state.rectAreaLTC2,lt.pointLights.value=M.state.point,lt.pointLightShadows.value=M.state.pointShadow,lt.hemisphereLights.value=M.state.hemi,lt.sunShadowMatrix.value=M.state.sunShadowMatrix,lt.sunShadowCascade.value=M.state.sunShadowCascade,lt.directionalShadowMatrix.value=M.state.directionalShadowMatrix,lt.spotLightMatrix.value=M.state.spotLightMatrix,lt.spotLightMap.value=M.state.spotLightMap,lt.pointShadowMatrix.value=M.state.pointShadowMatrix),G.numLightProbeGrids=go(w.state.lightProbeGridArray),G.currentProgram=Ft,G.uniformsList=null,Ft}function Ul(C,E,F,G,M){let q=St.get(C),Q=q.currentProgram.id+","+G+","+M,W=q.programVariants.get(Q);return W===void 0?(W=qs(C,E,F),q.programVariants.set(Q,W)):(q.currentProgram=W,q.uniformsList=null,q.outputColorSpace=G,q.toneMapping=M),W}function yo(C){if(C.uniformsList===null){let E=C.currentProgram.getUniforms();C.uniformsList=Xr.seqWithValue(E.seq,C.uniforms)}return C.uniformsList}function xr(C,E){let F=St.get(C);F.outputColorSpace=E.outputColorSpace,F.batching=E.batching,F.batchingColor=E.batchingColor,F.instancing=E.instancing,F.instancingColor=E.instancingColor,F.instancingMorph=E.instancingMorph,F.skinning=E.skinning,F.morphTargets=E.morphTargets,F.morphNormals=E.morphNormals,F.morphColors=E.morphColors,F.morphTargetsCount=E.morphTargetsCount,F.numClippingPlanes=E.numClippingPlanes,F.numIntersection=E.numClipIntersection,F.vertexAlphas=E.vertexAlphas,F.vertexTangents=E.vertexTangents,F.toneMapping=E.toneMapping}function ts(C,E,F,G,M){E.isScene!==!0&&(E=Sn),Nt.resetTextureUnits();let q=E.fog,Q=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?E.environment:null,W=H===null?S.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ye.workingColorSpace,et=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,it=L.get(G.envMap||Q,et),ft=G.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ft=!!F.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),lt=!!F.morphAttributes.position,zt=!!F.morphAttributes.normal,Ut=!!F.morphAttributes.color,Gt=qi;G.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Gt=S.toneMapping);let Kt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Be=Kt!==void 0?Kt.length:0,Lt=St.get(G),_e=w.state.lights;if(ke===!0&&(wn===!0||C!==tt)){let Ue=C===tt&&G.id===B;ht.setState(G,C,Ue)}let ce=!1,ri=!1;G.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==_e.state.version||M.isBatchedMesh&&Lt.batching===!1||!M.isBatchedMesh&&Lt.batching===!0||M.isBatchedMesh&&Lt.batchingColor===!0&&M._colorsTexture===null||M.isBatchedMesh&&Lt.batchingColor===!1&&M._colorsTexture!==null||M.isInstancedMesh&&Lt.instancing===!1||!M.isInstancedMesh&&Lt.instancing===!0||M.isSkinnedMesh&&Lt.skinning===!1||!M.isSkinnedMesh&&Lt.skinning===!0||M.isInstancedMesh&&Lt.instancingColor===!0&&M.instanceColor===null||M.isInstancedMesh&&Lt.instancingColor===!1&&M.instanceColor!==null||M.isInstancedMesh&&Lt.instancingMorph===!0&&M.morphTexture===null||M.isInstancedMesh&&Lt.instancingMorph===!1&&M.morphTexture!==null||Lt.envMap!==it||G.fog===!0&&Lt.fog!==q||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ht.numPlanes||Lt.numIntersection!==ht.numIntersection)||Lt.vertexAlphas!==ft||Lt.vertexTangents!==Ft||Lt.morphTargets!==lt||Lt.morphNormals!==zt||Lt.morphColors!==Ut||Lt.morphTargetsCount!==Be||Lt.numLightProbeGrids!==go(w.state.lightProbeGridArray)?ce=!0:(Lt.outputColorSpace!==W||Lt.toneMapping!==Gt)&&(ri=!0):(ce=!0,Lt.__version=G.version);let je=Lt.currentProgram;(ce===!0||ri===!0)&&(je=ri===!0?Ul(G,E,M,W,Gt):qs(G,E,M),O&&G.isNodeMaterial&&O.onUpdateProgram(G,je,Lt));let es=!1,ai=!1,ki=!1,be=je.getUniforms(),yn=Lt.uniforms;if(Ct.useProgram(je.program)&&(es=!0,ai=!0,ki=!0),G.id!==B&&(B=G.id,ai=!0),es||tt!==C){Ct.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),be.setValue(j,"projectionMatrix",C.projectionMatrix),be.setValue(j,"viewMatrix",C.matrixWorldInverse);let ln=be.map.cameraPosition;ln!==void 0&&ln.setValue(j,He.setFromMatrixPosition(C.matrixWorld)),De.logarithmicDepthBuffer&&be.setValue(j,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&be.setValue(j,"isOrthographic",C.isOrthographicCamera===!0),tt!==C&&(tt=C,ai=!0,ki=!0)}if(Lt.needsLights&&(_e.state.sunShadowMap.length>0&&be.setValue(j,"sunShadowMap",_e.state.sunShadowMap,Nt),_e.state.directionalShadowMap.length>0&&be.setValue(j,"directionalShadowMap",_e.state.directionalShadowMap,Nt),_e.state.spotShadowMap.length>0&&be.setValue(j,"spotShadowMap",_e.state.spotShadowMap,Nt),_e.state.pointShadowMap.length>0&&be.setValue(j,"pointShadowMap",_e.state.pointShadowMap,Nt)),M.isSkinnedMesh){be.setOptional(j,M,"bindMatrix"),be.setOptional(j,M,"bindMatrixInverse");let Ue=M.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),be.setValue(j,"boneTexture",Ue.boneTexture,Nt))}M.isBatchedMesh&&(be.setOptional(j,M,"batchingTexture"),be.setValue(j,"batchingTexture",M._matricesTexture,Nt),be.setOptional(j,M,"batchingIdTexture"),be.setValue(j,"batchingIdTexture",M._indirectTexture,Nt),be.setOptional(j,M,"batchingColorTexture"),M._colorsTexture!==null&&be.setValue(j,"batchingColorTexture",M._colorsTexture,Nt));let xi=F.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&U.update(M,F,je),(ai||Lt.receiveShadow!==M.receiveShadow)&&(Lt.receiveShadow=M.receiveShadow,be.setValue(j,"receiveShadow",M.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&E.environment!==null&&(yn.envMapIntensity.value=E.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=d1()),ai){if(be.setValue(j,"toneMappingExposure",S.toneMappingExposure),Lt.needsLights&&zl(yn,ki),q&&G.fog===!0&&Rt.refreshFogUniforms(yn,q),Rt.refreshMaterialUniforms(yn,G,bt,Tt,w.state.transmissionRenderTarget[C.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ue=T,ln=0;for(let Ii of w.state.lightProbeGridArray)Ii.texture!==null&&(Ue.textures[ln]=Ii.texture,Ue.min[ln]=Ii.boundingBox.min,Ue.max[ln]=Ii.boundingBox.max,Ue.resolution[ln]=Ii.resolution,Ue.intensity[ln]=Ii.intensity,ln++);for(let Ii in Ue)Ue[Ii].length=ln;yn.probesSH.value=Ue.textures,yn.probesMin.value=Ue.min,yn.probesMax.value=Ue.max,yn.probesResolution.value=Ue.resolution,yn.probesIntensity.value=Ue.intensity}Xr.upload(j,yo(Lt),yn,Nt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Xr.upload(j,yo(Lt),yn,Nt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&be.setValue(j,"center",M.center),be.setValue(j,"modelViewMatrix",M.modelViewMatrix),be.setValue(j,"normalMatrix",M.normalMatrix),be.setValue(j,"modelMatrix",M.matrixWorld),G.uniformsGroups!==void 0){let Ue=G.uniformsGroups;for(let ln=0,Ii=Ue.length;ln<Ii;ln++){let Wd=Ue[ln];kt.update(Wd,je),kt.bind(Wd,je)}}return je}function zl(C,E){C.ambientLightColor.needsUpdate=E,C.sunLights.needsUpdate=E,C.sunLightShadows.needsUpdate=E,C.directionalLights.needsUpdate=E,C.directionalLightShadows.needsUpdate=E,C.pointLights.needsUpdate=E,C.pointLightShadows.needsUpdate=E,C.spotLights.needsUpdate=E,C.spotLightShadows.needsUpdate=E,C.rectAreaLights.needsUpdate=E,C.hemisphereLights.needsUpdate=E}function $l(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(C,E,F){let G=St.get(C);G.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),St.get(C.texture).__webglTexture=E,St.get(C.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:F,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,E){let F=St.get(C);F.__webglFramebuffer=E,F.__useDefaultFramebuffer=E===void 0},this.setRenderTarget=function(C,E=0,F=0){H=C,$=E,K=F;let G=null,M=!1,q=!1;if(C){let W=St.get(C);if(W.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(j.FRAMEBUFFER,W.__webglFramebuffer),pt.copy(C.viewport),wt.copy(C.scissor),Ot=C.scissorTest,Ct.viewport(pt),Ct.scissor(wt),Ct.setScissorTest(Ot),B=-1;return}else if(W.__webglFramebuffer===void 0)Nt.setupRenderTarget(C);else if(W.__hasExternalTextures)Nt.rebindTextures(C,St.get(C.texture).__webglTexture,St.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ft=C.depthTexture;if(W.__boundDepthTexture!==ft){if(ft!==null&&St.has(ft)&&(C.width!==ft.image.width||C.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(C)}}let et=C.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(q=!0);let it=St.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(it[E])?G=it[E][F]:G=it[E],M=!0):C.samples>0&&Nt.useMultisampledRTT(C)===!1?G=St.get(C).__webglMultisampledFramebuffer:Array.isArray(it)?G=it[F]:G=it,pt.copy(C.viewport),wt.copy(C.scissor),Ot=C.scissorTest}else pt.copy(Xt).multiplyScalar(bt).round(),wt.copy(ge).multiplyScalar(bt).round(),Ot=Le;if(F!==0&&(G=N),Ct.bindFramebuffer(j.FRAMEBUFFER,G)&&Ct.drawBuffers(C,G),Ct.viewport(pt),Ct.scissor(wt),Ct.setScissorTest(Ot),M){let W=St.get(C.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+E,W.__webglTexture,F)}else if(q){let W=E;for(let et=0;et<C.textures.length;et++){let it=St.get(C.textures[et]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+et,it.__webglTexture,F,W)}}else if(C!==null&&F!==0){let W=St.get(C.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,W.__webglTexture,F)}B=-1};function oe(C){let E=St.get(C);return(E.__readFormat!==C.format||E.__readType!==C.type)&&(E.__readFormat=C.format,E.__readType=C.type,E.__formatReadable=De.textureFormatReadable(C.format),E.__typeReadable=De.textureTypeReadable(C.type)),E}this.readRenderTargetPixels=function(C,E,F,G,M,q,Q,W=0){if(!(C&&C.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=St.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Q!==void 0&&(et=et[Q]),Array.isArray(et)&&(et=et[0]),et){let it=Ct.getBoundFramebuffer(j.READ_FRAMEBUFFER);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,et);try{let ft=C.textures[W],Ft=ft.format,lt=ft.type;C.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+W);let zt=oe(ft);if(zt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}E>=0&&E<=C.width-G&&F>=0&&F<=C.height-M&&j.readPixels(E,F,G,M,_t.convert(Ft),_t.convert(lt),q)}finally{Ct.bindFramebuffer(j.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(C,E,F,G,M,q,Q,W=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=St.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Q!==void 0&&(et=et[Q]),Array.isArray(et)&&(et=et[0]),et)if(E>=0&&E<=C.width-G&&F>=0&&F<=C.height-M){let it=Ct.getBoundFramebuffer(j.READ_FRAMEBUFFER);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,et);let ft=C.textures[W],Ft=ft.format,lt=ft.type;C.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+W);let zt=oe(ft);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Ut),j.bufferData(j.PIXEL_PACK_BUFFER,q.byteLength,j.STREAM_READ),j.readPixels(E,F,G,M,_t.convert(Ft),_t.convert(lt),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(j.READ_FRAMEBUFFER,it);let Gt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await pf(j,Gt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Ut),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,q),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Ut),j.deleteSync(Gt),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,E=null,F=0){let G=Math.pow(2,-F),M=Math.floor(C.image.width*G),q=Math.floor(C.image.height*G),Q=E!==null?E.x:0,W=E!==null?E.y:0;Nt.setTexture2D(C,0),Ct.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,F,0,0,Q,W,M,q),Ct.unbindTexture()},this.copyTextureToTexture=function(C,E,F=null,G=null,M=0,q=0){let Q,W,et,it,ft,Ft,lt,zt,Ut,Gt=C.isCompressedTexture?C.mipmaps[q]:C.image;if(F!==null)Q=F.max.x-F.min.x,W=F.max.y-F.min.y,et=F.isBox3?F.max.z-F.min.z:1,it=F.min.x,ft=F.min.y,Ft=F.isBox3?F.min.z:0;else{let be=Math.pow(2,-M);Q=Math.floor(C.width*be),W=Math.floor(C.height*be),C.isDataArrayTexture?et=Gt.depth:C.isData3DTexture?et=Math.floor(Gt.depth*be):et=1,it=0,ft=0,Ft=0}G!==null?(lt=G.x,zt=G.y,Ut=G.z):(lt=0,zt=0,Ut=0);let Kt=_t.convert(E.format),Be=_t.convert(E.type),Lt;E.isData3DTexture?(Nt.setTexture3D(E,0),Lt=j.TEXTURE_3D):E.isDataArrayTexture||E.isCompressedArrayTexture?(Nt.setTexture2DArray(E,0),Lt=j.TEXTURE_2D_ARRAY):(Nt.setTexture2D(E,0),Lt=j.TEXTURE_2D),Ct.activeTexture(j.TEXTURE0),Ct.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,E.flipY),Ct.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),Ct.pixelStorei(j.UNPACK_ALIGNMENT,E.unpackAlignment);let _e=Ct.getParameter(j.UNPACK_ROW_LENGTH),ce=Ct.getParameter(j.UNPACK_IMAGE_HEIGHT),ri=Ct.getParameter(j.UNPACK_SKIP_PIXELS),je=Ct.getParameter(j.UNPACK_SKIP_ROWS),es=Ct.getParameter(j.UNPACK_SKIP_IMAGES);Ct.pixelStorei(j.UNPACK_ROW_LENGTH,Gt.width),Ct.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Gt.height),Ct.pixelStorei(j.UNPACK_SKIP_PIXELS,it),Ct.pixelStorei(j.UNPACK_SKIP_ROWS,ft),Ct.pixelStorei(j.UNPACK_SKIP_IMAGES,Ft);let ai=C.isDataArrayTexture||C.isData3DTexture,ki=E.isDataArrayTexture||E.isData3DTexture;if(C.isDepthTexture){let be=St.get(C),yn=St.get(E),xi=St.get(be.__renderTarget),Ue=St.get(yn.__renderTarget);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,xi.__webglFramebuffer),Ct.bindFramebuffer(j.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let ln=0;ln<et;ln++)ai&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,St.get(C).__webglTexture,M,Ft+ln),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,St.get(E).__webglTexture,q,Ut+ln)),j.blitFramebuffer(it,ft,it+Q,ft+W,lt,zt,lt+Q,zt+W,j.DEPTH_BUFFER_BIT,j.NEAREST);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(M!==0||C.isRenderTargetTexture||St.has(C)){let be=St.get(C),yn=St.get(E);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,D),Ct.bindFramebuffer(j.DRAW_FRAMEBUFFER,X);for(let xi=0;xi<et;xi++)ai?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,be.__webglTexture,M,Ft+xi):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,be.__webglTexture,M),ki?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,yn.__webglTexture,q,Ut+xi):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,yn.__webglTexture,q),M!==0?j.blitFramebuffer(it,ft,it+Q,ft+W,lt,zt,lt+Q,zt+W,j.COLOR_BUFFER_BIT,j.NEAREST):ki?j.copyTexSubImage3D(Lt,q,lt,zt,Ut+xi,it,ft,Q,W):j.copyTexSubImage2D(Lt,q,lt,zt,it,ft,Q,W);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else ki?C.isDataTexture||C.isData3DTexture?j.texSubImage3D(Lt,q,lt,zt,Ut,Q,W,et,Kt,Be,Gt.data):E.isCompressedArrayTexture?j.compressedTexSubImage3D(Lt,q,lt,zt,Ut,Gt.width,Gt.height,et,Kt,Gt.data):j.texSubImage3D(Lt,q,lt,zt,Ut,Q,W,et,Kt,Be,Gt):C.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,q,lt,zt,Q,W,Kt,Be,Gt.data):C.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,q,lt,zt,Gt.width,Gt.height,Kt,Gt.data):j.texSubImage2D(j.TEXTURE_2D,q,lt,zt,Q,W,Kt,Be,Gt);Ct.pixelStorei(j.UNPACK_ROW_LENGTH,_e),Ct.pixelStorei(j.UNPACK_IMAGE_HEIGHT,ce),Ct.pixelStorei(j.UNPACK_SKIP_PIXELS,ri),Ct.pixelStorei(j.UNPACK_SKIP_ROWS,je),Ct.pixelStorei(j.UNPACK_SKIP_IMAGES,es),q===0&&E.generateMipmaps===!0&&E.mipmapsAutoUpdate===!0&&j.generateMipmap(Lt),Ct.unbindTexture()},this.initRenderTarget=function(C){St.get(C).__webglFramebuffer===void 0&&Nt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Nt.setTextureCube(C,0):C.isData3DTexture?Nt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Nt.setTexture2DArray(C,0):Nt.setTexture2D(C,0),Ct.unbindTexture()},this.resetState=function(){$=0,K=0,H=null,Ct.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var mt="#f4f5f6",xs="#aeb4ba",le="#17181b",Hn="#ffb612",u1={ARI:i=>({h:mt,s:"#97233f",m:xs,j:"#97233f",n:mt,p:mt,ac:"#97233f",ap:(i>=2005&&i<2023,mt),t:i>=2005?le:mt}),ATL:i=>i<2003||i>=2020?{h:le,s:"#a71930",m:le,j:le,n:mt,p:i<2003?xs:le,ac:le,ap:mt,t:"#a71930"}:{h:le,s:"#a71930",m:le,j:"#a71930",n:mt,p:mt,ac:"#a71930",ap:mt,t:le},BAL:()=>({h:le,s:"#3b2a86",m:le,j:"#3b2a86",n:mt,p:mt,ac:"#3b2a86",ap:le,t:le}),BUF:i=>i<2002?{h:"#c60c30",s:"#1b4db3",m:mt,j:"#1b4db3",n:mt,p:mt,ac:"#1b4db3",ap:mt,t:"#c60c30"}:i<2011?{h:"#c60c30",s:"#0c2340",m:xs,j:"#0c2340",n:mt,p:"#0c2340",ac:"#0c2340",ap:mt,t:"#c60c30"}:{h:mt,s:"#c60c30",m:mt,j:"#0a3fa0",n:mt,p:mt,ac:"#0a3fa0",ap:"#0a3fa0",t:"#c60c30"},CAR:()=>({h:"#b4bac0",s:le,m:le,j:le,n:mt,p:"#b4bac0",ac:"#0085ca",ap:mt,t:"#0085ca"}),CHI:()=>({h:"#14213d",s:"#14213d",m:"#14213d",j:"#14213d",n:mt,p:mt,ac:"#14213d",ap:"#14213d",t:"#d5561f"}),CIN:i=>({h:"#f0531c",s:le,m:le,j:le,n:(i<2004,mt),p:mt,ac:le,ap:i<2004?mt:le,t:"#f0531c"}),CLE:()=>({h:"#ff5a1f",s:mt,m:"#4a2410",j:"#4a2410",n:mt,p:mt,ac:"#4a2410",ap:"#4a2410",t:"#ff5a1f"}),DAL:()=>({h:"#a9b6c4",s:"#14396d",m:xs,j:"#14396d",n:mt,p:"#b9c6cf",ac:"#1d4a94",ap:"#b9c6cf",t:"#1d4a94",w:1}),DEN:i=>i<2012?{h:"#0c2a50",s:"#f0531c",m:"#0c2a50",j:"#0c2a50",n:mt,p:mt,ac:"#0c2a50",ap:mt,t:"#f0531c"}:{h:"#0c2a50",s:"#f0531c",m:"#0c2a50",j:"#f0531c",n:mt,p:mt,ac:"#0c2a50",ap:"#0c2a50",t:"#0c2a50"},DET:()=>({h:"#b1b7bc",s:"#0077b6",m:"#0077b6",j:"#0077b6",n:mt,p:"#b7bdc2",ac:"#0077b6",ap:"#0077b6",t:"#b7bdc2"}),GB:()=>({h:Hn,s:"#1f4a38",m:"#1f4a38",j:"#1f4a38",n:mt,p:Hn,ac:"#1f4a38",ap:Hn,t:Hn}),HOU:()=>({h:"#0b2140",s:"#b3182d",m:"#b3182d",j:"#0b2140",n:mt,p:mt,ac:"#0b2140",ap:"#0b2140",t:"#b3182d"}),IND:()=>({h:mt,s:"#0f3f8c",m:xs,j:"#0f3f8c",n:mt,p:mt,ac:"#0f3f8c",ap:mt,t:mt}),JAX:i=>({h:le,s:i<2013?"#006d7c":"#c9a13b",m:le,j:"#006d7c",n:mt,p:mt,ac:"#006d7c",ap:i<2013?mt:"#006d7c",t:le}),KC:()=>({h:"#c8102e",s:"#c8102e",m:mt,j:"#c8102e",n:mt,p:mt,ac:"#c8102e",ap:"#c8102e",t:Hn}),LV:()=>({h:"#b3b9be",s:le,m:xs,j:le,n:"#c8cdd1",p:"#b3b9be",ac:le,ap:"#b3b9be",t:"#b3b9be"}),LAC:i=>i<2007?{h:"#0c1f3f",s:mt,m:mt,j:"#0c1f3f",n:mt,p:mt,ac:"#0c1f3f",ap:"#0c1f3f",t:"#ffc20e"}:i<2020?{h:mt,s:"#ffc20e",m:"#0c1f3f",j:"#0c1f3f",n:mt,p:mt,ac:"#0c1f3f",ap:"#0c1f3f",t:"#3a9bdc"}:{h:mt,s:"#ffc20e",m:"#ffc20e",j:"#0a80c4",n:mt,p:"#ffc20e",ac:"#0a80c4",ap:"#ffc20e",t:"#ffc20e"},LA:i=>i<2e3?{h:"#1b45a8",s:"#ffc91f",m:mt,j:"#1b45a8",n:"#ffc91f",p:"#ffc91f",ac:"#1b45a8",ap:"#ffc91f",t:"#ffc91f"}:i<2017?{h:"#0d2247",s:"#a98d5a",m:"#0d2247",j:"#0d2247",n:mt,p:i<2005?"#a98d5a":mt,ac:"#0d2247",ap:"#0d2247",t:"#a98d5a"}:i<2020?{h:"#0d2247",s:mt,m:mt,j:"#0d2247",n:mt,p:mt,ac:"#0d2247",ap:mt,t:mt}:{h:"#12399a",s:"#ffd100",m:"#12399a",j:"#12399a",n:"#ffd100",p:"#ffd100",ac:"#12399a",ap:"#12399a",t:"#ffd100"},MIA:()=>({h:mt,s:"#008e97",m:mt,j:"#008e97",n:mt,p:mt,ac:"#008e97",ap:mt,t:"#fb6a1c"}),MIN:i=>({h:"#4a2a86",s:"#4a2a86",m:i<2013?"#4a2a86":le,j:"#4a2a86",n:mt,p:mt,ac:"#4a2a86",ap:i<2013?mt:"#4a2a86",t:"#ffc62f"}),NE:i=>({h:"#b3b9be",s:"#c8203a",m:"#c8203a",j:"#12284b",n:mt,p:i<2020?"#b3b9be":"#12284b",ac:"#12284b",ap:"#12284b",t:"#c8203a"}),NO:i=>({h:"#c9b17c",s:le,m:le,j:le,n:i<2e3?"#c9b17c":mt,p:i<2009?le:"#c9b17c",ac:le,ap:i<2009?"#c9b17c":le,t:"#c9b17c"}),NYG:i=>({h:"#14327c",s:i<2e3?mt:"#c02032",m:i<2e3?mt:xs,j:"#14327c",n:mt,p:i<2021?"#d9dde1":mt,ac:"#c02032",ap:"#d9dde1",t:mt}),NYJ:i=>i<2019||i>=2024?{h:mt,s:"#17603f",m:"#17603f",j:"#17603f",n:mt,p:mt,ac:"#17603f",ap:"#17603f",t:mt}:{h:"#17603f",s:le,m:le,j:"#17603f",n:mt,p:mt,ac:"#17603f",ap:"#17603f",t:le},PHI:()=>({h:"#06454c",s:"#aab4b8",m:le,j:"#06454c",n:mt,p:mt,ac:"#06454c",ap:"#06454c",t:le}),PIT:()=>({h:le,s:Hn,m:le,j:le,n:mt,p:Hn,ac:le,ap:Hn,t:Hn}),SF:()=>({h:"#b99a5b",s:"#aa0000",m:xs,j:"#aa0000",n:mt,p:"#b99a5b",ac:"#aa0000",ap:"#b99a5b",t:mt}),SEA:i=>i<2002?{h:"#aeb4ba",s:"#1e4fa3",m:"#1e4fa3",j:"#1e4fa3",n:mt,p:"#aeb4ba",ac:"#1e4fa3",ap:"#aeb4ba",t:"#2e8b57"}:i<2012?{h:"#41658a",s:"#0c2340",m:"#0c2340",j:"#41658a",n:mt,p:"#41658a",ac:"#41658a",ap:mt,t:"#0c2340"}:{h:"#0e2340",s:"#69be28",m:"#0e2340",j:"#0e2340",n:mt,p:"#0e2340",ac:"#0e2340",ap:"#0e2340",t:"#69be28"},TB:i=>({h:i<2014?"#5a534b":"#7b746b",s:"#c81324",m:le,j:"#c81324",n:mt,p:i<2014||i>=2020?"#6a635a":mt,ac:"#c81324",ap:"#6a635a",t:"#3c3630"}),TEN:i=>i<2018?{h:mt,s:"#0c2340",m:"#0c2340",j:"#0c2340",n:mt,p:"#4b92db",ac:"#0c2340",ap:mt,t:"#4b92db"}:{h:"#0c2340",s:"#c8102e",m:"#0c2340",j:"#0c2340",n:mt,p:"#4b92db",ac:"#0c2340",ap:"#0c2340",t:"#4b92db"},WAS:i=>({h:"#5f1a22",s:Hn,m:Hn,j:"#5f1a22",n:i<2022?mt:Hn,p:i<2010?mt:Hn,ac:"#5f1a22",ap:"#5f1a22",t:Hn})},bl=(i,t,e)=>{let n=u1[i]?.(t)||{h:"#333",s:mt,m:xs,j:"#333",n:mt,p:mt,ac:"#333",ap:mt,t:mt};return e?{h:n.h,s:n.s,m:n.m,j:n.j,n:n.n,p:n.p,t:n.t,k:n.j}:{h:n.h,s:n.s,m:n.m,j:mt,n:n.ac,p:n.w?n.p:n.ap,t:n.ac===n.t?n.s:n.ac,k:n.ac}},yd=i=>i==="DAL";var rn=53.33,vs=22,_s=26,Us=Math.PI*2,ti=(i,t,e)=>i+(t-i)*e,Jf=i=>{let t=new te(i);return t.r*.3+t.g*.59+t.b*.11},Ml=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},lr=class{constructor(t){this.el=t;let e=this.r=new xl({canvas:t,antialias:!0,powerPreference:"high-performance"});e.outputColorSpace=pn,e.setPixelRatio(Math.min(2,devicePixelRatio||1)),this.s=new Ra,this.cam=new kn(32,1.6,.5,400),this.mode="TV",this.cp=new nt(0,20,48),this.cl=new nt,this.numT={},this.o=new sn}resize(){let t=this.el.clientWidth,e=this.el.clientHeight;!t||!e||this._w===t&&this._h===e||(this._w=t,this._h=e,this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix())}setup(t){this.info=t;let e=this.s;e.clear(),this.numT={};let n=t.night||t.dome,s=t.dome?"#1b1e24":t.night?"#0a1020":t.wx==="Clear"?"#7fb4e0":"#a9b4bd";e.background=new te(s),e.fog=new Ea(s,130,300),e.add(new $a(n?"#c6d6ff":"#ffffff","#39502f",n?1.5:1.7));let r=new Va(n?"#eef3ff":"#fff2d8",n?1.7:2.1);r.position.set(-40,70,50),e.add(r),e.add(this.field(t)),this.stands(t),this.posts(),this.lines(),this.players(),this.bench(t),(t.wx==="Rain"||t.wx==="Snow")&&this.weather(t.wx)}field(t){let e=Ml(2048,1024),n=e.getContext("2d"),s=h=>(h+70)/140*2048,r=h=>(h+35)/70*1024,a=t.wx==="Snow";n.fillStyle=a?"#b9c7bb":"#2f6b34",n.fillRect(0,0,2048,1024);for(let h=-10;h<110;h+=10)n.fillStyle=a?h/10%2?"#c4d0c7":"#b7c6ba":h/10%2?"#357a3b":"#2e6d34",n.fillRect(s(h-50),r(-26.67),s(h-40)-s(h-50),r(26.67)-r(-26.67));for(let h=0;h<9e3;h++)n.fillStyle=`rgba(${a?"255,255,255":"10,40,10"},${Math.random()*.1})`,n.fillRect(Math.random()*2048,Math.random()*1024,2,2);let o=(h,d)=>{n.fillStyle=d.c1,n.fillRect(s(h),r(-26.67),s(h+10)-s(h),r(26.67)-r(-26.67)),n.save(),n.translate(s(h+5),512),n.rotate(h<0?-Math.PI/2:Math.PI/2),n.fillStyle=Math.abs(Jf(d.c2)-Jf(d.c1))>.2?d.c2:"#fff",n.textAlign="center",n.textBaseline="middle";let u=104;for(n.font=`900 ${u}px Impact,"Arial Narrow",sans-serif`;n.measureText(d.n.toUpperCase()).width>600&&u>40;)u-=4,n.font=`900 ${u}px Impact,"Arial Narrow",sans-serif`;n.fillText(d.n.toUpperCase(),0,4),n.restore()};o(-60,t.home),o(50,t.away),n.fillStyle=n.strokeStyle="#f4f7f2",n.lineWidth=16,n.strokeRect(s(-60.6),r(-27.2),s(60.6)-s(-60.6),r(27.2)-r(-27.2));for(let h=-50;h<=50;h+=5)n.fillRect(s(h)-1.6,r(-26.67),Math.abs(h)===50?7:3.2,r(26.67)-r(-26.67));for(let h=-49;h<50;h++)if(h%5)for(let d of[-26,-3.08,3.08,25.3])n.fillRect(s(h)-1,r(d),2.2,10);n.font='900 62px Impact,"Arial Narrow",sans-serif',n.textAlign="center",n.textBaseline="middle";for(let h=-40;h<=40;h+=10){let d=50-Math.abs(h);for(let u of[-1,1]){n.save(),n.translate(s(h),r(u*16.5)),u<0&&n.rotate(Math.PI);let f=String(d);n.fillText(f[0],-22,0),n.fillText(f[1],22,0),n.restore()}}let c=new ks(e);c.colorSpace=pn,c.anisotropy=8;let l=new Fe(new pi(140,70),new Kn({map:c}));return l.rotation.x=-Math.PI/2,l}stands(t){let e=Ml(512,128),n=e.getContext("2d");n.fillStyle="#23262d",n.fillRect(0,0,512,128);let s=[t.home.c1,t.home.c2,t.home.c1,"#d9d9d9","#4a4f58","#8b6f5a",t.away.c1];for(let c=0;c<128;c+=5)for(let l=0;l<512;l+=4)Math.random()<.1||(n.fillStyle=s[Math.random()*s.length|0],n.globalAlpha=.55+Math.random()*.45,n.fillRect(l,c+1,3,3.4));n.globalAlpha=1;let r=c=>{let l=new ks(e);return l.colorSpace=pn,l.wrapS=l.wrapT=1e3,l.repeat.set(c/26,1.6),new Vi({map:l,side:Jn,color:t.night?"#8b93a8":"#cdd0d4"})},a=(c,l,h,d,u,f,m)=>{let b=new Fe(new pi(c,m),r(c)),g=new sn;g.position.set(l,f,h),g.rotation.y=d,b.rotation.x=-Math.PI/2+.52,b.position.set(0,0,-m/2),g.add(b),this.s.add(g);let p=new Fe(new pi(c,2.4),new Kn({color:t.home.c1}));p.position.set(0,-m*0+-.2,.05),g.add(p)};for(let[c,l,h]of[[1.2,0,26],[15.5,21,28]])a(150+l*1.4,0,-36-l,0,0,c,h),a(74+l*1.6,-74-l,0,Math.PI/2,0,c,h),a(74+l*1.6,74+l,0,-Math.PI/2,0,c,h);a(150,0,36,Math.PI,0,1.2,12);let o=new Fe(new pi(400,300),new Kn({color:"#3a3f45"}));if(o.rotation.x=-Math.PI/2,o.position.y=-.08,this.s.add(o),!t.dome)for(let c of[-66,66])for(let l of[-78]){let h=new Fe(new $n(.5,.7,52),new Kn({color:"#6c737c"}));h.position.set(c,26,l);let d=new Fe(new ps(13,6,.6),new Vi({color:t.night?"#ffffff":"#cfd4d8"}));d.position.set(c,54,l),this.s.add(h,d)}}posts(){let t=new Is({color:"#ffd21f",shininess:60});for(let e of[-1,1]){let n=new sn,s=(a,o,c,l,h,d)=>{let u=new Fe(new $n(a,a,o,8),t);u.position.set(c,l,h),d&&(u.rotation.x=Math.PI/2),n.add(u)};s(.16,3.3,e*62,1.65,0),s(.12,6.17,e*60.6,3.33,0,1),s(.1,10,e*60.6,8.3,-3.08),s(.1,10,e*60.6,8.3,3.08);let r=new Fe(new $n(.13,.13,1.5,8),t);r.rotation.z=Math.PI/2,r.position.set(e*61.3,3.3,0),n.add(r),this.s.add(n)}}lines(){let t=e=>{let n=new Fe(new pi(.32,rn),new Vi({color:e,transparent:!0,opacity:.85}));return n.rotation.x=-Math.PI/2,n.position.y=.03,n.visible=!1,this.s.add(n),n};this.los=t("#2c6bff"),this.fdl=t("#ffe100")}weather(t){let e=t==="Snow"?1500:1100,n=new Float32Array(e*3);for(let r=0;r<e;r++)n[r*3]=(Math.random()-.5)*110,n[r*3+1]=Math.random()*34,n[r*3+2]=(Math.random()-.5)*90;let s=new bn;s.setAttribute("position",new In(n,3)),this.pt=new $r(s,new ir({color:t==="Snow"?"#ffffff":"#b9cbe0",size:t==="Snow"?.22:.12,transparent:!0,opacity:.75})),this.ps=t==="Snow"?4:26,this.s.add(this.pt)}players(){let t=(b,g)=>{let p=new us(b,g?new Is({shininess:90,specular:"#777777"}):new Kn,_s);p.instanceMatrix.setUsage(Xh),p.frustumCulled=!1;for(let x=0;x<_s;x++)p.setColorAt(x,new te("#fff"));return this.s.add(p),p},e=(b,g)=>{let p=new Gr(b,g,3,8);return p.translate(0,-g/2,0),p},n=new $n(.27,.2,.62,10);n.scale(1,1,.68),n.translate(0,.31,0);let s=new mi(.3,12,8);s.scale(1.22,.52,.8);let r=new mi(.175,14,12);r.scale(1,1.06,1.16);let a=new mi(.2,10,8);a.scale(1.1,.8,.85);let o=new ms(.125,.018,5,12,Math.PI*1.1);o.rotateX(Math.PI/2),o.rotateY(Math.PI*-.05);let c=new mi(.14,8,8),l=new ps(.13,.1,.3);l.translate(0,-.02,.07);let h=new ms(.182,.022,5,18);h.rotateY(Math.PI/2),h.scale(1,1.07,1.16);let d=new ms(.118,.015,5,12,Math.PI*1.1);d.rotateX(Math.PI/2),d.rotateY(Math.PI*-.05),d.translate(0,-.055,.008);let u=(b,g,p,x)=>{let _=new $n(b,g,p,9,1,!0);return _.translate(0,x,0),_},f=new $n(.212,.216,.055,12,1,!0);f.scale(1.02,1,.8),f.translate(0,.06,0),this.pa={tor:t(n),pad:t(s),hel:t(r,1),stripe:t(h),face:t(c),mask:t(o),mask2:t(d),belt:t(f),slL:t(u(.094,.092,.07,-.2)),slR:t(u(.094,.092,.07,-.2)),skL:t(u(.09,.087,.17,-.13)),skR:t(u(.09,.087,.17,-.13)),hip:t(a),uaL:t(e(.085,.22)),uaR:t(e(.085,.22)),faL:t(e(.066,.22)),faR:t(e(.066,.22)),haL:t(new mi(.075,6,6)),haR:t(new mi(.075,6,6)),thL:t(e(.125,.34)),thR:t(e(.125,.34)),shL:t(e(.085,.36)),shR:t(e(.085,.36)),ftL:t(l),ftR:t(l)},this.sh=new us(new Ba(.62,14),new Vi({color:"#000",transparent:!0,opacity:.3,depthWrite:!1}),_s+1),this.sh.frustumCulled=!1,this.s.add(this.sh),this.zero=new we().makeScale(0,0,0);{let b=Ml(64,32),g=b.getContext("2d");for(let T=0;T<8;T++)g.fillStyle=T%2?"#111":"#f6f6f6",g.fillRect(T*8,0,8,32);let p=new ks(b);p.colorSpace=pn,p.wrapS=1e3,p.repeat.set(2,1);let x=new Kn({map:p}),_=T=>{let A=new us(T,x,_s-vs);return A.frustumCulled=!1,this.s.add(A),A};this.of={tor:_(n),pad:_(s)}}this.rig=[];for(let b=0;b<_s;b++){let g=()=>new sn,p={root:g(),hip:g(),tor:g(),pad:g(),neck:g()};p.root.add(p.hip),p.hip.add(p.tor),p.tor.add(p.pad),p.tor.add(p.neck),p.pad.position.y=.52,p.neck.position.y=.8;for(let[_,T]of[["L",1],["R",-1]]){let A=p["ua"+_]=g(),w=p["fa"+_]=g(),y=p["ha"+_]=g(),v=p["th"+_]=g(),I=p["sh"+_]=g(),S=p["ft"+_]=g();A.position.set(T*.32,.52,0),w.position.y=-.29,y.position.y=-.3,p.tor.add(A),A.add(w),w.add(y),v.position.set(T*.12,-.03,0),I.position.y=-.43,S.position.y=-.45,p.hip.add(v),v.add(I),I.add(S)}let x=()=>{let _=new Fe(new pi(.44,.44),new Vi({transparent:!0,depthWrite:!1}));return p.tor.add(_),_};p.n1=x(),p.n1.position.set(0,.36,.21),p.n1.rotation.x=.12,p.n2=x(),p.n2.position.set(0,.37,-.225),p.n2.rotation.set(-.12,Math.PI,0,"YXZ"),p.hd=0,p.ph=Math.random()*6,this.s.add(p.root),this.rig.push(p)}let m=new mi(.17,12,10);m.scale(.66,.66,1.15),this.ball=new Fe(m,new Is({color:"#7a3f1d",shininess:30})),this.s.add(this.ball)}num(t,e,n=""){let s=t+e+n;if(this.numT[s])return this.numT[s];let r=Ml(128,128),a=r.getContext("2d");if(a.fillStyle=e,a.font=`900 ${n?78:88}px Impact,"Arial Narrow",sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillText(t,64,n?80:68),n){let c=27;for(a.font=`800 ${c}px "Arial Narrow",Arial,sans-serif`;a.measureText(n).width>124&&c>12;)c--,a.font=`800 ${c}px "Arial Narrow",Arial,sans-serif`;a.fillText(n,64,24)}let o=new ks(r);return o.colorSpace=pn,this.numT[s]=o}load(t,e){this.t=t,this.o2=e;let n=this.info.home,s=this.info.away;this.td=null;let r=yd(n.k),a=h=>bl(h?n.k:s.k,this.info.y||2026,h!==r),o=e.all?[a(e.offHome),a(e.offHome)]:[a(e.offHome),a(!e.offHome)],c=new te;for(let h=0;h<22;h++){let d=o[h<11?0:1],u=t.players[h],f=this.rig[h],m=(p,x)=>this.pa[p].setColorAt(h,c.set(x));for(let p of["tor","pad","uaL","uaR"])m(p,d.j);for(let p of["hip","thL","thR"])m(p,d.p);m("hel",d.h),m("stripe",d.s),m("mask",d.m),m("mask2",d.m),m("belt",d.s===d.p?"#222":d.s);for(let p of["slL","slR"])m(p,d.t);for(let p of["skL","skR"])m(p,d.k);m("face","#15171b");for(let p of["faL","faR"])m(p,(u?.id||h)*7%10<5?"#8a5a3c":(u?.id||h)*7%10<8?"#5d3b27":"#d9a688");for(let p of["haL","haR"])m(p,"#f2f2f2");for(let p of["shL","shR"])m(p,"#f2f2f2");for(let p of["ftL","ftR"])m(p,"#1a1a1a");f.n1.material.map=this.num(u?.no||0,d.n),f.n2.material.map=this.num(u?.no||0,d.n,u?u.n.split(" ").slice(1).join(" ").toUpperCase():"");let b=(u?.w||220)/220,g=(u?.h||74)/74;f.root.scale.set(.86+.24*b-.02,g*1.06,.86+.24*b),f.hd=(h<11?1:-1)*e.dir*Math.PI/2,f.lx=null}for(let h=vs;h<_s;h++){let d=this.rig[h];for(let u in this.pa)this.pa[u].setColorAt(h,c.set({hel:h===vs?"#f4f4f4":"#16171a",faL:"#b98263",faR:"#b98263",haL:"#b98263",haR:"#b98263",face:"#b98263"}[u]||(["uaL","uaR"].includes(u)?"#e9e9e9":"#131417")));d.n1.visible=d.n2.visible=!1,d.root.scale.set(.9,1,.9),d.hd=e.dir*(h===vs?1:-1)*Math.PI/2,d.of=null}for(let h in this.pa)this.pa[h].instanceColor.needsUpdate=!0;let l=h=>e.dir*(h-50);this.los.visible=e.los!=null,e.los!=null&&(this.los.position.x=l(e.los)),this.fdl.visible=e.fd!=null&&e.fd<100,e.fd!=null&&(this.fdl.position.x=l(e.fd)),this.fx=l(t.B[0][0]),this.fz=0,this.cut=1,this.tt=0}get len(){return this.t?(this.t.T.length-1)/10:0}frame(t,e){let n=this.t;if(!n)return;let s=Math.min(n.T.length-1.001,t*10),r=Math.max(0,Math.floor(s)),a=s-r,o=n.T[r],c=n.T[r+1]||o,l=this.o2.dir,h=Math.min(1,e*9);this.wall=(this.wall||0)+e;let d=t>=(n.T.length-1)/10-.12,u=S=>S.td==null||!d?0:this.gt=Math.min(1,(this.gt||0)+e*.06);d||(this.gt=0);let f=u(this.o2),m=this.o2.td,b=o[0][(m??0)*2]/100,g=o[0][(m??0)*2+1]/100,p=0;for(let S=0;S<22;S++){let P=this.rig[S],O=ti(o[0][S*2],c[0][S*2],a)/100,N=ti(o[0][S*2+1],c[0][S*2+1],a)/100,D=(c[0][S*2]-o[0][S*2])/10,X=(c[0][S*2+1]-o[0][S*2+1])/10,$=Math.hypot(D,X),K=o[1][S],H=l*(O-50),B=l*(N-rn/2);if(f&&S<11==m<11){let ot=Math.hypot(O-b,N-g);if(S===m||ot<26){let xt=p++*1.05+.4,Tt=S===m?0:1.35+p%2*.55,bt=l*(b-50)+Math.cos(xt)*Tt,Vt=l*(g-rn/2)+Math.sin(xt)*Tt,Xe=Math.min(1,f*2.6);P.g=P.g||[H,B];let Xt=Math.hypot(bt-P.g[0],Vt-P.g[1]),ge=Math.min(Xt,e*7.5);Xt>.05&&(P.g=[P.g[0]+(bt-P.g[0])/Xt*ge,P.g[1]+(Vt-P.g[1])/Xt*ge]),H=P.g[0],B=P.g[1],P.gv=ge/Math.max(.001,e),Xt>.05?P.gh=Math.atan2(bt-H,Vt-B):P.gh=Math.atan2(l*(b-50)-H,l*(g-rn/2)-B)}else P.gv=0}else P.g=null,P.gv=0;P.root.position.set(H,0,B);let tt=P.hd,pt=(S<11?1:-1)*l*Math.PI/2,Ot=(((P.g&&S!==m?P.gh:K===qt.block||K===qt.drop||K===qt.stance||K===qt.throw?pt:$>1.4?Math.atan2(l*D,l*X):tt)-tt+Math.PI)%Us+Us)%Us-Math.PI;P.hd=tt+Ot*h,P.root.rotation.y=P.hd;let V=P.g?P.gv:$;P.ph+=V*e*2.05,this.pose(P,P.g?P.gv>1?qt.run:qt.cele:f&&S<11==m<11?qt.cele:K,V,S,P.g||f||this.mode==="Party"?this.wall:t,h,n.players[S]?.pos)}this.refs(n,r,l,e,h);let x=n.B[r],_=n.B[r+1]||x,T=ti(x[0],_[0],a),A=ti(x[1],_[1],a),w=ti(x[2],_[2],a);this.ball.position.set(l*(T-50),Math.max(.12,w),l*(A-rn/2));let y=x[3];if(y>=0&&y<22){let S=this.rig[y].haR;this.rig[y].root.updateMatrixWorld(!0),S.getWorldPosition(this.ball.position)}else{let S=l*(_[0]-x[0]),P=l*(_[1]-x[1]);(S||P)&&this.ball.rotation.set(-(_[2]-x[2])*.8,Math.atan2(S,P),t*22,"YXZ")}let v=new we,I=this.pa;for(let S=0;S<_s;S++){let P=this.rig[S],O=S>=vs;P.root.updateMatrixWorld(!0),O&&(this.of.tor.setMatrixAt(S-vs,P.tor.matrixWorld),this.of.pad.setMatrixAt(S-vs,P.pad.matrixWorld));let N=(X,$)=>I[X].setMatrixAt(S,$.matrixWorld);if(N("tor",P.tor),N("pad",P.pad),N("hel",P.neck),N("stripe",P.neck),v.copy(P.neck.matrixWorld).multiply(this.fm||(this.fm=new we().makeTranslation(0,-.05,.075))),I.face.setMatrixAt(S,v),v.copy(P.neck.matrixWorld).multiply(this.mm||(this.mm=new we().makeTranslation(0,-.07,.1))),I.mask.setMatrixAt(S,v),N("hip",P.hip),N("belt",P.hip),v.copy(P.neck.matrixWorld).multiply(this.mm),I.mask2.setMatrixAt(S,v),N("slL",P.uaL),N("slR",P.uaR),N("skL",P.shL),N("skR",P.shR),O)for(let X of["tor","pad","stripe","mask","mask2","slL","slR"])I[X].setMatrixAt(S,this.zero);for(let X of["L","R"])for(let $ of["ua","fa","ha","th","sh","ft"])N($+X,P[$+X]);this.o.position.set(P.root.position.x+.15,.02,P.root.position.z-.1),this.o.rotation.set(-Math.PI/2,0,0);let D=P.hip.position.y<.5?1.5:1;this.o.scale.set(D,D,1),this.o.updateMatrix(),this.sh.setMatrixAt(S,this.o.matrix)}this.o.position.set(this.ball.position.x,.021,this.ball.position.z),this.o.scale.set(.35,.35,1),this.o.updateMatrix(),this.sh.setMatrixAt(_s,this.o.matrix),this.sh.instanceMatrix.needsUpdate=!0;for(let S in I)I[S].instanceMatrix.needsUpdate=!0;if(this.of.tor.instanceMatrix.needsUpdate=this.of.pad.instanceMatrix.needsUpdate=!0,this.near)for(let S of this.near)S.visible=this.mode!=="Sideline";if(this.cf){let S=this.cf.geometry.attributes.position;for(let P=0;P<S.count;P++){let O=S.getY(P)-e*(1.6+P%7*.28);O<.05&&(O=24),S.setY(P,O),S.setX(P,S.getX(P)+Math.sin(this.wall*2+P)*e*.7)}S.needsUpdate=!0}if(this.pt){let S=this.pt.geometry.attributes.position;for(let P=0;P<S.count;P++){let O=S.getY(P)-this.ps*e;O<0&&(O+=34),S.setY(P,O)}S.needsUpdate=!0,this.pt.position.x=this.fx}this.camera(e,l),this.resize(),this.r.render(this.s,this.cam)}refs(t,e,n,s,r){let a=t.B[0],o=t.B[e],c=a[0],l=o[0],h=this.o2.i0??0,d=[[c-13+Math.max(0,l-c)*.75,rn/2+4],[Math.max(c,c+(l-c)*.92),1.2],[Math.max(c,c+(l-c)*.92),rn-1.2],[Math.max(c+20,l+7),rn/2-3]];for(let u=vs;u<_s;u++){let f=this.rig[u],[m,b]=d[u-vs],g=n*(Math.min(108,m)-50),p=n*(b-rn/2)*1;(!f.of||this.cut)&&(f.of=[g,p]);let x=g-f.of[0],_=p-f.of[1],T=Math.hypot(x,_),A=Math.min(7.5,T*2.2);T>.02&&(f.of[0]+=x/T*Math.min(T,A*s),f.of[1]+=_/T*Math.min(T,A*s));let w=n*(l-50)-f.of[0],y=n*(o[1]-rn/2)-f.of[1],I=((Math.atan2(w,y)-f.hd+Math.PI)%Us+Us)%Us-Math.PI;f.hd+=I*Math.min(1,s*5),f.root.position.set(f.of[0],this.mode==="Sideline"&&f.of[1]>20||this.mode==="Party"?-9:0,f.of[1]),f.root.rotation.y=f.hd,f.ph+=A*s*2.05,this.pose(f,qt.run,A,u,0,r,"")}}bench(t){this.near=[];for(let e of[0,1]){let s=new Gr(.3,.95,3,7),r=new mi(.17,8,7),a=new us(s,new Kn,37),o=new us(r,new Kn,37),c=new te,l=this.o,h=yd(t.home.k),d=[bl(t.home.k,t.y||2026,!h),bl(t.away.k,t.y||2026,h)];for(let u=0;u<37;u++){let f=e,m=-22+u/36*44+(Math.random()-.5)*.9,b=(f?-1:1)*(29.6+Math.random()*1.9),g=d[f],p=u%9===4;l.position.set(m,.86,b),l.rotation.set(0,0,0),l.scale.set(1,1+Math.random()*.1,.8),l.updateMatrix(),a.setMatrixAt(u,l.matrix),l.position.y=1.74,l.scale.set(1,1,1),l.updateMatrix(),o.setMatrixAt(u,l.matrix),a.setColorAt(u,c.set(p?"#22262b":g.j)),o.setColorAt(u,c.set(p?"#c08a6a":g.h))}this.s.add(a,o),e||this.near.push(a,o),l.rotation.set(0,0,0),l.scale.set(1,1,1)}}party(t){this.mode="Party";let e=900,n=new Float32Array(e*3),s=new Float32Array(e*3),r=new te,a=[t.home.c1,t.home.c2,"#ffffff","#f2c94c"];for(let u=0;u<e;u++)n[u*3]=(Math.random()-.5)*44,n[u*3+1]=Math.random()*24,n[u*3+2]=(Math.random()-.5)*34,r.set(a[u%4]),s[u*3]=r.r,s[u*3+1]=r.g,s[u*3+2]=r.b;let o=new bn;o.setAttribute("position",new In(n,3)),o.setAttribute("color",new In(s,3)),this.cf=new $r(o,new ir({size:.26,vertexColors:!0})),this.s.add(this.cf);let c=new sn,l=new Is({color:"#e8c65a",shininess:120,specular:"#fff6d0"}),h=(u,f,m)=>{let b=new Fe(u,l);b.position.y=f,m&&(b.rotation.z=m),c.add(b)};h(new $n(.5,.62,.3,20),.15),h(new $n(.1,.2,.6,12),.6),h(new $n(.5,.16,.75,20,1,!0),1.2),h(new ms(.5,.04,6,24).rotateX(Math.PI/2),1.58);for(let u of[-1,1]){let f=new ms(.24,.045,6,14),m=new Fe(f,l);m.position.set(u*.58,1.24,0),c.add(m)}l.side=Jn,c.position.set(0,1,0);let d=new Fe(new $n(1.1,1.3,1,20),new Kn({color:t.home.c1}));d.position.y=.5,this.s.add(d,c),this.ball.visible=!1,this.los.visible=this.fdl.visible=!1}pose(t,e,n,s,r,a,o){let c={hy:.93,lean:0,roll:0,aL:.25,aR:.25,oL:.14,oR:.14,eL:-.5,eR:-.5,tL:0,tR:0,kL:.1,kR:.1,hx:0,nk:0},l=Math.sin(t.ph),h=["OT","OG","C","DT","EDGE"].includes(o);if(e===qt.stance)h?(c.hy=.66,c.lean=.95,c.tL=-1.15,c.tR=-.75,c.kL=1.35,c.kR=1.45,c.aR=-.25,c.aL=-.9,c.eR=0,c.eL=-1.1,c.nk=-.75):(c.lean=.42,c.tL=-.45,c.tR=-.1,c.kL=.6,c.kR=.5,c.hy=.86,c.aL=c.aR=-.15,c.nk=-.3);else if(e===qt.block){let f=Math.sin(r*9+s)*.12;c.hy=.8,c.lean=.38,c.tL=-.62+f*2,c.tR=-.35-f*2,c.kL=.85,c.kR=.8,c.aL=-1.4+f,c.aR=-1.4-f,c.eL=c.eR=-.55,c.nk=-.25}else if(e===qt.throw)c.lean=.18,c.aR=-2.7,c.eR=-.25,c.aL=-.5,c.tL=-.5,c.tR=.35,c.kL=.3;else if(e===qt.catch)c.aL=c.aR=-2.1,c.eL=c.eR=-.5,c.lean=-.05,c.tL=-.3*l,c.tR=.3*l;else if(e===qt.tackle)c.hy=.5,c.lean=1.15,c.tL=.35,c.tR=.1,c.kL=.5,c.kR=.7,c.aL=c.aR=-1.75,c.eL=c.eR=-.3,c.nk=-.7;else if(e===qt.down)c.hy=.2,c.lean=1.5,c.tL=.15,c.tR=-.2,c.kL=.25,c.kR=.6,c.aL=-2.4,c.aR=-.7,c.nk=-.3;else if(e===qt.cele)c.hy=.93+Math.abs(Math.sin(r*6+s))*.22,c.aL=c.aR=-2.9,c.oL=c.oR=.35,c.eL=c.eR=-.15;else if(e===qt.kick)c.tR=-1.35,c.kR=.1,c.tL=.15,c.lean=-.2,c.aL=-.7,c.aR=.6;else if(e===qt.drop){let f=Math.min(1,n/4);c.hy=.9,c.lean=.05,c.tL=-.25+l*.45*f,c.tR=-.1-l*.45*f,c.kL=.35,c.kR=.35,c.aL=c.aR=-.95,c.eL=c.eR=-1.75}else{let f=Math.min(1,n/8),m=Math.min(1,n/1.2);c.hy=.93-.07*f+Math.abs(Math.cos(t.ph))*.05*f,c.lean=.08+.27*f,c.tL=-l*1*f-.12*m,c.tR=l*1*f-.12*m,c.kL=.2+Math.max(0,Math.cos(t.ph))*1.45*f,c.kR=.2+Math.max(0,-Math.cos(t.ph))*1.45*f,c.aL=l*1.05*f,c.aR=-l*1.05*f,c.eL=c.eR=-.35-1.05*f,c.nk=-.15*f}let d=t.c||(t.c={...c}),u=Math.min(1,a*1.7);for(let f in c){let m=(f[0]==="t"||f[0]==="k"||f==="aL"||f==="aR")&&e===qt.run;d[f]+=(c[f]-d[f])*(m?Math.min(1,u*2.2):u)}t.hip.position.y=d.hy,t.tor.rotation.x=d.lean,t.neck.rotation.x=d.nk;for(let[f,m]of[["L",1],["R",-1]])t["ua"+f].rotation.set(d["a"+f]-d.lean*.4,0,m*d["o"+f]),t["fa"+f].rotation.x=d["e"+f],t["th"+f].rotation.x=d["t"+f],t["sh"+f].rotation.x=d["k"+f],t["ft"+f].rotation.x=-d["t"+f]*.35-d["k"+f]*.35}camera(t,e){let n=this.ball.position,s=this.cut?1:Math.min(1,t*2.6);this.fx=ti(this.fx,n.x+e*2.5,this.cut?1:Math.min(1,t*2.4)),this.fz=ti(this.fz,n.z*.55,s);let r=this.fx,a=this.fz,o=new nt,c=new nt,l=this.cam.aspect<1.2,h=30;if(this.mode==="Party"){let d=(this.wall||0)*.16;this.cam.position.set(Math.sin(d)*13,4.2+Math.sin(d*1.7),Math.cos(d)*13),this.cam.lookAt(0,1.9,0);let u=l?56:40;this.cam.fov!==u&&(this.cam.fov=u,this.cam.updateProjectionMatrix()),this.cut=0;return}this.mode==="TV"?(o.set(r*.94,16.5,44),c.set(r,0,a*.8-1),h=l?40:21):this.mode==="Skycam"?(o.set(r-e*17,8.2,a),c.set(r+e*9,0,a),h=l?58:44):this.mode==="All-22"?(o.set(r-e*30,24,0),c.set(r+e*7,0,0),h=l?62:44):this.mode==="Sideline"?(o.set(r-e*3,2.1,31),c.set(r+e*1.5,1.2,a),h=l?46:32):(o.set(r+e*22,3,a+7),c.set(r,1,a),h=l?46:34),this.cp.lerp(o,s),this.cl.lerp(c,s),this.cut=0,this.cam.position.copy(this.cp),this.cam.lookAt(this.cl),Math.abs(this.cam.fov-h)>.01&&(this.cam.fov=h,this.cam.updateProjectionMatrix())}dispose(){for(let t in this.numT)this.numT[t].dispose();this.numT={},this.s.traverse(t=>{t.geometry?.dispose?.();let e=t.material;e&&(e.map?.dispose?.(),e.dispose?.())}),this.r.dispose()}};function Qf(i,t,e,n){let s=i.getContext("2d"),r=Math.min(2,devicePixelRatio||1),a=i.clientWidth,o=i.clientHeight;if(!a||!o)return;(i.width!==Math.round(a*r)||i.height!==Math.round(o*r))&&(i.width=a*r,i.height=o*r),s.setTransform(r,0,0,r,0,0);let c=n.dir,l=Math.min(t.T.length-1.001,e*10),h=Math.max(0,Math.floor(l)),d=l-h,u=t.T[h],f=t.T[h+1]||u,m=t.B[h],b=t.B[h+1]||m,g=Math.max(o/(rn+3),a/44),p=ti(m[1],b[1],d);n.cy=n.cy==null?p:n.cy+(p-n.cy)*.1;let x=o/g,_=x>=rn+3?rn/2:Math.max(x/2-1.5,Math.min(rn+1.5-x/2,n.cy)),T=ti(m[0],b[0],d),A=a/g,w=n.cx=n.cx==null?T:n.cx+(T-n.cx)*.12,y=Math.max(-12+A/2,Math.min(112-A/2,w)),v=D=>a/2+c*(D-y)*g,I=D=>o/2+c*(D-_)*g;s.fillStyle="#24582b",s.fillRect(0,0,a,o);for(let D=-10;D<110;D+=10){s.fillStyle=D<0||D>=100?D<0===n.offHome?n.home.c1:n.away.c1:D/10%2?"#2b6733":"#2f6f38";let X=v(D),$=v(D+10);s.fillRect(Math.min(X,$),I(c>0?0:rn),Math.abs($-X)+.6,rn*g)}s.fillStyle="rgba(255,255,255,.55)";for(let D=0;D<=100;D+=5)s.fillRect(v(D)-.6,I(c>0?0:rn),D%10?1:1.6,rn*g);s.font=`700 ${Math.round(g*2.6)}px system-ui`,s.textAlign="center",s.textBaseline="middle";for(let D=10;D<100;D+=10)for(let X of[7,rn-7])s.fillText(50-Math.abs(D-50),v(D),I(X));let S=(D,X)=>{s.fillStyle=X,s.fillRect(v(D)-1.3,I(c>0?0:rn),2.6,rn*g)};n.los!=null&&S(n.los,"#5b8dff"),n.fd!=null&&n.fd<100&&S(n.fd,"#ffe100");let P=Math.max(7,g*.95);s.font=`700 ${Math.round(P*1.05)}px system-ui`;for(let D=0;D<22;D++){let X=v(ti(u[0][D*2],f[0][D*2],d)/100),$=I(ti(u[0][D*2+1],f[0][D*2+1],d)/100),K=D<11===n.offHome;s.beginPath(),s.arc(X,$,P,0,Us),s.fillStyle=K?n.home.c1:"#f2f3f5",s.fill(),s.lineWidth=1.6,s.strokeStyle=K?"#fff":n.away.c1,s.stroke(),s.fillStyle=K?"#fff":"#16181d",s.fillText(t.players[D]?.no||"",X,$+.5)}let O=ti(m[1],b[1],d),N=ti(m[2],b[2],d);s.beginPath(),s.ellipse(v(T),I(O)-N*g*.35,P*.62,P*.42,.4,0,Us),s.fillStyle="#a3541f",s.fill(),s.strokeStyle="#fff",s.lineWidth=1,s.stroke()}var f1=(i,t)=>{let e=i.sampleRate,n=(p,x)=>{let _=i.createBuffer(1,Math.floor(p*e),e),T=_.getChannelData(0);return x(T),_},s=n(5,p=>{let x=0,_=0,T=0;for(let A=0;A<p.length;A++){let w=Math.random()*2-1;x=.997*x+.03*w,_=.96*_+.09*w,T=.6*T+.25*w,p[A]=(x+_+T)*.55}for(let A=0;A<4e3;A++){let w=A/4e3;p[A]=p[A]*w+p[p.length-4e3+A]*(1-w)}}),r=i.createGain(),a=i.createDynamicsCompressor();a.threshold.value=-12,a.ratio.value=8,a.attack.value=.004,r.gain.value=1,r.connect(a),a.connect(i.destination);let o=n(t?1.9:1.1,p=>{for(let x=0;x<p.length;x++)p[x]=(Math.random()*2-1)*Math.pow(1-x/p.length,3)}),c=i.createConvolver(),l=i.createGain();c.buffer=o,l.gain.value=t?.34:.2,c.connect(l),l.connect(r);let h=(p,x,_=.7)=>{let T=i.createBiquadFilter();return T.type=p,T.frequency.value=x,T.Q.value=_,T},d=p=>{let x=i.createGain();return x.gain.value=p,x},u=d(0);u.connect(r),u.connect(c);for(let[p,x,_,T]of[[420,.6,.9,1],[950,.8,.55,.83],[2100,.9,.14,1.13]]){let A=i.createBufferSource();A.buffer=s,A.loop=!0,A.playbackRate.value=T;let w=d(_),y=h("bandpass",p,x),v=i.createOscillator(),I=d(_*.22);v.frequency.value=.07+.09*T*Math.random(),v.connect(I),I.connect(w.gain),A.connect(y),y.connect(w),w.connect(u),A.start(0,Math.random()*4),v.start()}let f=(p,x,_,T,A,w)=>{p.setValueAtTime(1e-4,x),p.exponentialRampToValueAtTime(T,x+_),p.setValueAtTime(T,x+_+A),p.exponentialRampToValueAtTime(1e-4,x+_+A+w)},m=(p,x,_,T,A,w,y,v="bandpass",I)=>{let S=i.createBufferSource();S.buffer=s,S.loop=!0;let P=h(v,_,T),O=d(0);I&&(P.frequency.setValueAtTime(_,p),P.frequency.exponentialRampToValueAtTime(I,p+x)),f(O.gain,p,w,A,Math.max(.01,x-w-y),y),S.connect(P),P.connect(O),O.connect(r),O.connect(c),S.start(p,Math.random()*4),S.stop(p+x+.1)},b=(p,x,_,T,A,w,y)=>{let v=d(0);f(v.gain,p,.28,y,Math.max(.05,x-1),.7);let I=h("bandpass",w[0],3),S=h("bandpass",w[1],4),P=d(1);I.connect(v),S.connect(P),P.gain.value=.6,P.connect(v),v.connect(r),v.connect(c);for(let O=0;O<_;O++){let N=i.createOscillator(),D=p+Math.random()*.22,X=T*(.7+Math.random()*.9);N.type="sawtooth",N.frequency.setValueAtTime(X*.9,D),N.frequency.linearRampToValueAtTime(X*1.08,D+.3),N.frequency.linearRampToValueAtTime(X*A,D+x);let $=d(1/_);N.connect($),$.connect(I),$.connect(S),N.start(D),N.stop(p+x+.2)}};return{bed(p,x=.8){u.gain.setTargetAtTime(p,i.currentTime,x)},cheer(p=1,x=i.currentTime){let _=1.6+p*3;if(m(x,_,900,.5,.55*p,.25,_*.6,"bandpass",1250),m(x,_,2300,.8,.16*p,.35,_*.55),b(x,_,16,230,1.02,[760,1250],1.5*p),p>.7)for(let T=0;T<4;T++){let A=i.createOscillator(),w=d(0),y=x+.4+Math.random()*_*.6;A.frequency.setValueAtTime(1900+Math.random()*700,y),A.frequency.linearRampToValueAtTime(2700+Math.random()*500,y+.16),A.frequency.linearRampToValueAtTime(2e3,y+.38),f(w.gain,y,.04,.018,.2,.12),A.connect(w),w.connect(c),A.start(y),A.stop(y+.5)}},groan(p=1,x=i.currentTime){let _=1.3+p;m(x,_,520,.6,.3*p,.2,_*.6,"bandpass",300),b(x,_,14,190,.72,[420,800],1.5*p)},boo(p=1,x=i.currentTime){b(x,2.4,16,150,.96,[330,640],1.7*p),m(x,2.2,380,.7,.2*p,.3,1.2)},hit(p=1,x=i.currentTime){m(x,.13,1500,.6,.75*p,.004,.11,"lowpass",240),m(x+.012,.07,3200,.9,.22*p,.003,.05);let _=i.createOscillator(),T=d(0);_.frequency.setValueAtTime(125,x),_.frequency.exponentialRampToValueAtTime(48,x+.14),f(T.gain,x,.004,.6*p,.01,.15),_.connect(T),T.connect(r),_.start(x),_.stop(x+.25)},kick(p=i.currentTime){let x=i.createOscillator(),_=d(0);x.frequency.setValueAtTime(210,p),x.frequency.exponentialRampToValueAtTime(62,p+.09),f(_.gain,p,.003,.9,.01,.13),x.connect(_),_.connect(r),_.connect(c),x.start(p),x.stop(p+.3),m(p,.05,2600,.7,.3,.002,.04)},whistle(p,x=i.currentTime){let _=p?.75:.3,T=d(0),A=i.createOscillator(),w=d(.5);A.type="square",A.frequency.value=p?31:36,A.connect(w);let y=d(.5);w.connect(y.gain),f(T.gain,x,.012,.085,_-.06,.05);for(let v of[2780,2960]){let I=i.createOscillator();I.frequency.value=v,I.connect(y),I.start(x),I.stop(x+_+.1)}m(x,_,3e3,3,.05,.01,.05),y.connect(T),T.connect(r),T.connect(c),A.start(x),A.stop(x+_+.1)},drum(p=i.currentTime){for(let x of[0,.3,.6]){let _=i.createOscillator(),T=d(0),A=p+x;_.frequency.setValueAtTime(95,A),_.frequency.exponentialRampToValueAtTime(52,A+.12),f(T.gain,A,.004,.35,.02,.2),_.connect(T),T.connect(c),T.connect(r),_.start(A),_.stop(A+.3)}},vol(p){r.gain.setTargetAtTime(p,i.currentTime,.05)}}},Mn=null,Fn=null,xd=null,Kr=1,zs=i=>{if(Fn&&Kr&&Mn.state==="running")try{i(Fn)}catch(t){console.warn(t)}},ee={get state(){return Mn?Mn.state:"not started"},wake(){try{if(!Mn)return;Mn.state!=="running"&&Kr&&Mn.resume()}catch{}},open(i,t){Kr=t;try{if(!Mn){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;if(navigator.audioSession)try{navigator.audioSession.type="ambient"}catch{}Mn=new e}Fn&&xd!==!!i&&(Fn.vol(0),Fn.bed(0)),(!Fn||xd!==!!i)&&(Fn=f1(Mn,i),xd=!!i),t&&Mn.resume(),Fn.vol(t),Fn.bed(.16)}catch(e){console.warn(e),Fn=null}},set(i){Kr=i,!(!Mn||!Fn)&&(i&&Mn.resume(),Fn.vol(i),i||setTimeout(()=>{Kr||Mn.suspend()},200))},close(){Fn&&(Fn.bed(0,.3),setTimeout(()=>{try{document.querySelector("#m.on")||Mn.suspend()}catch{}},1400))},pause(i){if(Mn&&Fn)try{i?Mn.suspend():Kr&&Mn.resume()}catch{}},bed(i,t){zs(e=>e.bed(i,t))},cheer(i){zs(t=>t.cheer(i))},groan(i){zs(t=>t.groan(i))},boo(i){zs(t=>t.boo(i))},hit(i){zs(t=>t.hit(i))},kick(){zs(i=>i.kick())},whistle(i){zs(t=>t.whistle(i))},drum(){zs(i=>i.drum())}};var Zt=i=>document.querySelector(i),ut=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),tp,Wt=i=>{let t=Zt("#toast");t.textContent=i,t.style.display="block",clearTimeout(tp),tp=setTimeout(()=>t.style.display="none",3200)},Zr=i=>{let t=parseInt(i.slice(1),16);return(t>>16)*.299+(t>>8&255)*.587+(t&255)*.114>165?"#141414":"#fff"},p1=()=>new Promise((i,t)=>{let e=indexedDB.open("sunday-manager",1);e.onupgradeneeded=()=>e.result.createObjectStore("s"),e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)}),ao=async(i,t)=>{let e=await p1();return new Promise((n,s)=>{let r=e.transaction("s",i),a=t(r.objectStore("s"));r.oncomplete=()=>n(a.result),r.onerror=()=>s(r.error),r.onabort=()=>s(r.error)})},vd=async i=>typeof CompressionStream>"u"?new Blob([i]):new Response(new Blob([i]).stream().pipeThrough(new CompressionStream("gzip"))).blob(),_d=async i=>{let t=new Uint8Array(await i.slice(0,2).arrayBuffer());return t[0]===31&&t[1]===139?new Response(i.stream().pipeThrough(new DecompressionStream("gzip"))).text():i.text()},bd=async(i,t,e)=>{let n=await(await vd(e)).arrayBuffer();return await ao("readwrite",s=>s.put({meta:t,b:n},i)),n.byteLength},wl=async i=>{let t=await ao("readonly",e=>e.get(i));return t&&_d(new Blob([t.b]))},Md=i=>ao("readwrite",t=>t.delete(i)),ep=async()=>{let i=await ao("readonly",e=>e.getAllKeys()),t=await ao("readonly",e=>e.getAll());return i.map((e,n)=>({k:e,...t[n].meta,z:t[n].b.byteLength})).sort((e,n)=>n.at-e.at)};var Sl=["py","ptd","ry","rtd","rc","rey","retd","sck","int"],ei={py:"Passing yards",ptd:"Passing touchdowns",ry:"Rushing yards",rtd:"Rushing touchdowns",rc:"Receptions",rey:"Receiving yards",retd:"Receiving touchdowns",sck:"Sacks",int:"Interceptions"},np={py:[[554,"Norm Van Brocklin",1951]],ptd:[[7,"Sid Luckman",1943]],ry:[[275,"Walter Payton",1977],[278,"Corey Dillon",2e3],[295,"Jamal Lewis",2003],[296,"Adrian Peterson",2007]],rtd:[[6,"Ernie Nevers",1929]],rc:[[18,"Tom Fears",1950],[20,"Terrell Owens",2e3],[21,"Brandon Marshall",2009]],rey:[[336,"Flipper Anderson",1989]],retd:[[5,"Jerry Rice",1990]],sck:[[7,"Derrick Thomas",1990]],int:[[4,"Deron Cherry",1985]]},Tl={run:["Run game","Better run blocking and running"],pass:["Passing game","Sharper passing offense"],srun:["Stop the run","Tougher against the run"],spass:["Stop the pass","Tighter coverage and rush"],red:["Red zone","Better inside the 20"],third:["Third downs","Better on third down"],film:["Opponent film","A small lift on every play"],rest:["Rest","Fresher legs and fewer injuries"]},m1={hm(){return this.hist==="real"&&!!me.h[this.y]},hn(){return this.hist==="real"&&!!me.h[this.y+1]},ti(i,t){return t<0?-1:this.T.findIndex(e=>e.ab===i.t[t])},fromRow(i,t){let e=t.ix.get(i);if(e==null)return null;let n=t.r,s=this.mk(i,this.y);return s.pos=_n[n[2][e]],s.no=n[3][e],s.o=n[4][e],s.pt=Math.max(s.o,n[5][e]),s.sty=t.fx&&t.fx[i]?Ts(n[10][e],t.fx[i]):n[10][e],s.tn=n[11][e],s.car=n[13][e].length?n[13][e]:null,this.arch(s),this.rowC(s,t),s},rowC(i,t){let e=t.ix.get(i.id),n=t.r[6][e],s=t.r[7][e],r=this.y-i.dy,a=n/1e3*this.cap;n||(a=r<4&&i.pk?pa(i.pk,this):r<4?Pn(this):li(i,this)*.62),i.c={y:at(s||(r<4?4-r:1+Math.floor(hn(i.id,this.y)*3)),1,6),s:a*.72,b:a*.28}},initX(i){let t=this.T;this.v=3,this.y0=this.y,this.rx={s:JSON.parse(JSON.stringify(i.rec.s)),c:JSON.parse(JSON.stringify(i.rec.c)),g:{}};for(let n in np)this.rx.g[n]=np[n].filter(s=>s[2]<this.y).slice(-1);this.wv=[],this.clm=[],this.reps=this.reps||[],this.block=[],this.hq=this.hq||[],this.tl=this.tl||[];let e=i.r;for(let n of t)for(let s of n.pl){let r=s.id<1e6?i.ix.get(s.id):null;r!=null&&(e[12][r]&&(s.ps=1),!s.car&&e[13][r].length&&(s.car=e[13][r]))}t.forEach((n,s)=>this.squad(s)),this.hum.forEach(n=>this.initTeam(n))},initTeam(i){let t=this.T[i];t.fam={o:{[t.tac.os]:90},d:{[t.tac.ds]:90}},t.plan=["run","pass","srun","spass","film"],t.tac.book=t.tac.book||[]},act(i){return this.T[i].pl.filter(t=>!t.ps&&!t.ir)},psq(i){return this.T[i].pl.filter(t=>t.ps)},squad(i){let t=[],e=this.T[i],n={QB:2,RB:3,WR:5,TE:3,OT:3,OG:3,C:2,EDGE:4,DT:4,LB:5,CB:5,S:4,K:1,P:1};for(let o in n){let c=e.pl.filter(h=>h.pos===o&&!h.ps&&!h.ir),l=n[o]-c.length;l>0&&e.pl.filter(h=>h.pos===o&&h.ps).sort((h,d)=>d.o-h.o).slice(0,l).forEach(h=>h.ps=0)}let s=()=>e.pl.filter(o=>!o.ps&&!o.ir).sort((o,c)=>o.o-c.o),r=s(),a=0;for(;r.length>53&&a++<60;){let o=r.find(c=>r.filter(l=>l.pos===c.pos).length>(n[c.pos]||0)&&(this.y-c.dy<5||c.o<66))||r.find(c=>r.filter(l=>l.pos===c.pos).length>(n[c.pos]||0));if(!o)break;this.psq(i).length<16?o.ps=1:(t.push(o.n),this.cut(o,1)),r=s()}for(;this.psq(i).length>16;){let o=this.psq(i).sort((c,l)=>c.o-l.o)[0];t.push(o.n),this.cut(o,1)}return t},rosterOK(){let i=this.hum[0],t=this.act(i).length,e=this.psq(i).length;return t>53?`You have ${t} active players. The limit is 53, so move or release ${t-53}.`:e>16?`Your practice squad has ${e} players. The limit is 16.`:""},nws(i,t){this.news.unshift([this.y,this.wk,i,this.phase]),this.news.length>160&&(this.news.length=160),t&&this.tl.push([this.y,i])},mvTo(i,t,e){if(i.t>=0)this.T[i.t].pl=this.T[i.t].pl.filter(n=>n!==i);else{let n=this.FA.indexOf(i);n>=0&&this.FA.splice(n,1)}if(i.wv=0,i.ps=0,i.dst=null,t<0){i.t=-1,i.c=null,this.FA.includes(i)||this.FA.push(i);return}i.t=t,i.c||(e&&e.ix.has(i.id)?this.rowC(i,e):i.c={y:1,s:Math.max(Pn(this),li(i,this)*.6),b:0}),this.T[t].pl.push(i),this.P.set(i.id,i)},async histWeek(){if(!this.hm())return;let i=await Ce(this.y);this.histTr(i,this.wk);let t=this.hum[0],e=[];for(let[n,s,r,a]of i.ev){if(n!==this.wk)continue;let o=this.P.get(s),c=this.ti(i,a);if(!o){if(c<0||(o=this.fromRow(s,i),!o))continue;o.t=-1,this.P.set(s,o)}if(o.t===c||o.t>=0&&this.human(o.t))continue;if(c>=0&&this.human(c)){o.o>=60&&o.t<0?(this.FA.includes(o)||this.FA.push(o),e.push(o)):o.t<0&&!this.FA.includes(o)&&this.FA.push(o);continue}let l=o.t;this.mvTo(o,c,i),o.o>=70&&this.nws(c>=0?`${this.ab(c)} sign ${o.pos} ${o.n}`:`${this.ab(l)} release ${o.pos} ${o.n}`)}e.length&&this.msg("Signings your team really made",`This week in ${this.y} your front office signed ${e.map(n=>n.n).join(", ")}. They're free agents if you want them.`,{p:e[0].id});for(let[n,s,r]of i.cc)if(n===this.wk){let a=this.ti(i,s);a>=0&&!this.human(a)&&(this.nws(`${this.name(a,1)} fire ${this.T[a].coach}. ${r} takes over`,1),this.msg("Coach fired",`The ${this.name(a,1)} have fired ${this.T[a].coach}. ${r} takes over.`),this.T[a].coach=r)}for(let n of this.T)n.pl.length<56&&!this.human(this.T.indexOf(n))&&this.fill(n)},pickOf(i,t,e){let n=this.picks.filter(s=>s.y===t&&s.r===e&&s.h===i);return n.find(s=>s.o===i)||n[0]},histTr(i,t){for(let[e,n,s,r,a,o,c,l]of i.tr){if(e!==t)continue;let h=this.ti(i,s),d=this.ti(i,r);if(h<0||d<0)continue;let u=(S,P)=>S.map(O=>this.P.get(O)).filter(O=>O&&O.t===P),f=(S,P,O=0,N=0)=>{let D=[],X=N>=88?2:N>=81?3:N>=74?5:6;for(let[$,K]of S){let H=$<=this.y&&!this.picks.some(tt=>tt.y===$)?this.y+1:$,B=this.picks.filter(tt=>tt.y===H&&(K?tt.r===K:tt.r>=X)&&tt.h===P&&!D.includes(tt)).sort((tt,pt)=>K?(pt.o===P)-(tt.o===P):Math.abs(this.kval(tt)-O)-Math.abs(this.kval(pt)-O))[0];B&&D.push(B)}return D},m=S=>S.reduce((P,O)=>P+this.pval(O),0)*.75,b=u(a,h),g=u(o,d),p=[...c,...l].some(S=>!S[1]),x={p:b,k:f(c,h,m(g)/Math.max(1,c.length),Math.max(0,...g.map(S=>S.o)))},_={p:g,k:f(l,d,m(b)/Math.max(1,l.length),Math.max(0,...b.map(S=>S.o)))},T=this.human(h)?h:this.human(d)?d:-1;if(T<0){if(!a.length&&!o.length&&t!==-2&&!x.k.length&&!_.k.length)continue;let S=(N,D,X)=>{for(let $ of N.p)$.dst=null,this.mvTo($,X,i),$.c||this.rowC($,i);for(let $ of N.k)$.h=X},P=[...x.p,..._.p].some(N=>N.o>=86),O=`${this.ab(h)} send ${this.desc(x)} to ${this.ab(d)} for ${this.desc(_)}`.replace(/\bnothing\b/,"an undisclosed pick");S(x,h,d),S(_,d,h),x.p.length+_.p.length&&this.nws(O,P);continue}let A=T===h?x:_,w=T===h?_:x,y=T===h?d:h,v=(T===h?a:o).length,I=(T===h?o:a).length;v&&!A.p.length||I&&!w.p.length&&!w.k.length||!A.p.length&&!A.k.length||!w.p.length&&!w.k.length||this.msg(A.p.length?`${this.name(y)} want ${A.p[0].n}`:w.p.length?`${this.name(y)} offer ${w.p[0].n}`:`${this.name(y)} want to swap picks`,`They'd send ${this.desc(w)} for ${this.desc(A)}. This is the deal your front office really made on ${n.replace("-","/")}/${this.y}.${p?" The exact round isn't on record, so it's an estimate.":""}`,{a:"hoff",act:1,from:y,ga:[A.p.map(S=>S.id),A.k.map(S=>[S.y,S.r,S.o])],gb:[w.p.map(S=>S.id),w.k.map(S=>[S.y,S.r,S.o])]})}},takeDeal(i){let t=this.hum[0],e=(a,o)=>({p:a[0].map(c=>this.P.get(c)).filter(c=>c&&c.t===o),k:a[1].map(([c,l,h])=>this.picks.find(d=>d.y===c&&d.r===l&&d.o===h&&d.h===o)).filter(Boolean)}),n=e(i.ga,t),s=e(i.gb,i.from);if(n.p.length+n.k.length<i.ga[0].length+i.ga[1].length||s.p.length+s.k.length<i.gb[0].length+i.gb[1].length)return"One side no longer has everything in this deal.";let r=this.trade(t,i.from,n,s,0,1);return r.ok?"":r.why},async histRoll(i){let t=new Set(i.tr.filter(c=>c[0]<0).flatMap(c=>[...c[4],...c[5]])),e=this.hum[0],n=c=>c.id<1e6?i.ix.get(c.id):null,s=c=>{let l=n(c);return l==null?-2:this.ti(i,i.r[1][l])},r=new Map;for(let[c,l,h,d]of i.ev)r.has(l)||r.set(l,d);this.T.forEach((c,l)=>{if(this.human(l))return;let h=[];for(let d of c.pl){let u=s(d);u===l?(this.rowC(d,i),d.ps=0,h.push(d)):t.has(d.id)&&u!==-2?(this.rowC(d,i),h.push(d)):u===-2&&!(d.id>=1e6&&d.o>70)?(d.t=-1,d.ag>=30||d.o<62?this.retire(d):(d.c=null,d.dst=-1,this.FA.push(d))):d.id>=1e6?h.push(d):(d.c=null,d.t=-1,d.dst=u,this.FA.push(d))}c.pl=h});for(let c of this.FA)if(c.dst==null){let l=s(c);c.dst=l===-2?-1:l}for(let[c,l]of i.ix){let h=this.ti(i,i.r[1][l]);if(h<0||this.P.has(c)||this.cls.some(u=>u.id===c)||i.y-me.people.c[5][c]<1)continue;let d=this.fromRow(c,i);d.t=-1,d.c=null,d.dst=h,this.P.set(c,d),this.FA.push(d)}let a=this.FA.filter(c=>c.dst===e&&c.o>=64).sort((c,l)=>l.o-c.o);a.length&&this.msg("Signings your team really made",`In ${this.y} your front office signed ${a.slice(0,8).map(c=>`${c.n} (${c.pos})`).join(", ")}${a.length>8?` and ${a.length-8} more`:""}. They'll listen to you first.`,{p:a[0].id});let o=[];i.coach.forEach((c,l)=>{let h=this.ti(i,l);h>=0&&!this.human(h)&&this.T[h].coach!==c&&(o.push(`${this.name(h)}: ${c} replaces ${this.T[h].coach}`),this.nws(`${this.name(h,1)} hire ${c} to replace ${this.T[h].coach}`,1),this.T[h].coach=c)}),o.length&&this.msg("Coaching changes",o.join(". ")+".")},histFA(i){let t=this.faR,e=this.hum[0];for(let n of[...this.FA]){if(n.dst==null||n.dst<0||this.human(n.dst)){if(n.bids){let o=this.demand(n,e).apy*(n.dst===e?.9:1);if(n.bids.apy*(1+(n.bids.gt-40)*.002)>=o*.99&&n.bids.apy<=this.room(e)+.01){let l=n.bids;n.bids=null,n.dst=null,this.sign(n,e,l),this.msg(`${n.n} signs`,`${l.yr} years at $${l.apy.toFixed(1)}M a year.`,{p:n.id})}else n.bids=null,this.msg(`${n.n} turns you down`,"He wants a better offer.",{p:n.id})}continue}if((n.o>=78||hn(n.id,this.y)<.4?1:hn(n.id,this.y)<.7?2:hn(n.id,this.y)<.9?3:4)>t&&!n.bids)continue;let r=li(n,this);if(n.bids){if(n.bids.apy*(1+(n.bids.gt-40)*.002)>=Math.max(r*1.12,this.demand(n,e).apy*1.05)&&n.bids.apy<=this.room(e)+.01){let c=n.bids,l=n.dst;n.bids=null,n.dst=null,this.sign(n,e,c),this.msg(`${n.n} picks you`,`He was headed to the ${this.name(l)}, but your offer changed his mind.`,{p:n.id}),this.nws(`${this.ab(e)} sign ${n.pos} ${n.n}`,n.o>=88);continue}this.msg(`${n.n} signs elsewhere`,`He chose the ${this.name(n.dst)}, as he really did. It takes a clearly better offer to change that.`),n.bids=null}let a=n.dst;this.mvTo(n,a,i),n.o>=74&&this.nws(`${this.ab(a)} sign ${n.pos} ${n.n}`,n.o>=90)}},histDraft(i){let t=this.hum[0],e=this.T.length;this.dl=[],this.dq={};let n=new Set,s=(a,o)=>{let c=this.picks.find(l=>l.y===this.y&&l.r===a&&l.h===o&&!n.has(l));return c?(n.add(c),c):{y:this.y,r:a,o,h:o}},r=this.dorder.indexOf(t);for(let a=1;a<=7;a++){let o=i.dr.filter(m=>m[0]===a).map(m=>[this.ti(i,m[1]),m[2]]).filter(m=>m[0]>=0),c=this.picks.filter(m=>m.y===this.y&&m.r===a&&m.h===t),l=[],h=o.filter(m=>m[0]===t),d=c.filter(m=>m.o!==t),u=c.filter(m=>m.o===t),f=new Set(o.map(m=>m[0]));for(let[m]of o)if(m===t){let b=[...this.T.keys()].filter(p=>p!==t&&!f.has(p)),g=this.picks.find(p=>p.y===this.y&&p.r===a&&p.o===t&&p.h!==t&&!p.u);if(u.length||d.length){let p=u.shift()||d.shift();l.push(p)}else{let p=g?g.h:b.length?b.shift():this.rng.i(0,e-1);f.add(p),g&&(g.u=1),l.push({y:this.y,r:a,o:t,h:p===t?(t+1)%e:p})}}else{let b=d.findIndex(g=>g.o===m);b>=0?l.push(d.splice(b,1)[0]):l.push(s(a,m))}for(let m of u)l.splice(at(r,0,l.length),0,m);for(let m of d)l.push(m);this.dl.push(...l),h.length}for(let[a,o,c]of i.dr){let l=this.ti(i,o);(this.dq[l]??=[]).push(c)}this.dp=0,this.dn=[]},histPick(){let i=this.dl[this.dp].h,t=this.dq[i]||[];for(;t.length;){let s=t.shift(),r=this.cls.find(a=>a.id===s);if(r){this.draftPick(r);return}}let e=null,n=-1e9;for(let s of this.cls.slice(0,60)){let r=s.pk&&s.pk>this.dp+1?0:3,a=this.score(s,i)+r;a>n&&(n=a,e=s)}this.draftPick(e)},histSync(i){for(let[t,e]of i.ix){let n=this.ti(i,i.r[1][e]),s=this.P.get(t);n<0||this.human(n)||(s||(s=this.fromRow(t,i),s.t=-1,this.P.set(t,s)),!(s.t===n||s.t>=0&&this.human(s.t))&&this.mvTo(s,n,i))}this.T.forEach((t,e)=>{if(!this.human(e))for(let n of[...t.pl]){let s=i.ix.get(n.id);n.ps=0,s!=null?(i.r[12][s]&&(n.ps=1),this.ti(i,i.r[1][s])!==e&&this.mvTo(n,-1)):t.pl.length>60&&n.o<74&&this.mvTo(n,-1)}})},newCoach(){let i=this.rng,t=this.mkStaff("oc",9+i.n()*3.4);return{n:t.n,r:t.r,ag:t.ag,os:i.pick(Object.keys(fn)),ds:i.pick(Object.keys(zn)),y0:this.y}},live0(){for(let i of this.T)i.co||(i.co={n:i.coach,r:at(Math.round(10+(i.rec[0]/Math.max(1,i.rec[0]+i.rec[1])-.5)*12+this.rng.n()*2),4,19),ag:50,os:i.tac.os,ds:i.tac.ds,y0:this.y-2});this.cp=this.cp||[]},swapCoach(i,t){let e=this.T[i],n=e.co,s;t?s={...this.newCoach(),r:at(n.r-1,4,15),os:n.os,ds:n.ds,tmp:1}:(s=[...(this.cp||[]).filter(o=>o.n!==n.n),this.newCoach(),this.newCoach(),this.newCoach()].sort((o,c)=>c.r+this.rng.n()*3-o.r-this.rng.n()*3)[0],this.cp=(this.cp||[]).filter(o=>o!==s),s.y0=this.y+1),!n.tmp&&n.r>8&&n.ag<68&&(this.cp??=[]).push(n),e.co=s,e.coach=s.n,t||(e.tac=fa(s.os,s.ds,this.y),e.cn=1);let r=t?`${this.name(i,1)} fire ${n.n}. ${s.n} takes over for now`:`${this.name(i,1)} hire ${s.n} to replace ${n.n}`;return this.nws(r,1),r},exp(i){return at(8.5+(this.str(i)-this.T.reduce((t,e,n)=>t+this.str(n),0)/this.T.length)*.85,3,14)},liveWeek(){let i=this.rng;if(this.live0(),this.T.forEach((t,e)=>{if(this.human(e))return;let n=t.rec[0]+t.rec[1];t.co.hot=at((this.exp(e)/17*n-t.rec[0])*11+(10-t.co.r)*2,0,100),this.wk>=6&&this.wk<=14&&!t.co.tmp&&t.co.hot>48&&i.r()<.1&&this.msg("Coach fired",this.swapCoach(e,1)+".")}),this.wk<=this.nw-7){if(this.mkBlock(),i.r()<.28&&this.aiTrade(),this.wk===this.nw-7)for(let t=0;t<3;t++)this.aiTrade()}else this.block=[]},mode(i){let t=this.T[i].rec[0],e=this.T[i].rec[1],n=this.exp(i);return t+e<4?n>9.5?1:n<7?-1:0:t>e+1?1:e>t+2?-1:0},mkBlock(){let i=this.rng;this.block=(this.block||[]).filter(t=>{let e=this.P.get(t);return e&&e.t>=0&&!this.human(e.t)&&i.r()<.8});for(let t=0;t<3&&this.block.length<12;t++){let e=i.i(0,this.T.length-1);if(this.human(e))continue;let n=this.T[e].pl.filter(s=>s.o>=74&&!this.block.includes(s.id)&&(this.mode(e)<0?s.ag>=26:s.ag>=28&&this.need(e,s.pos)<9||xn(s).amb>16&&s.c.y<=1));n.length&&this.block.push(i.pick(n).id)}},aiTrade(){let i=this.rng;for(let t=0;t<14;t++){let e=i.i(0,this.T.length-1);if(this.human(e)||this.mode(e)<0)continue;let n=["QB","WR","EDGE","OT","CB","LB","S","DT","RB","TE","OG"].map(f=>[f,this.need(e,f)+i.r()*6]).sort((f,m)=>m[1]-f[1])[0][0],s=[...this.block.map(f=>this.P.get(f)).filter(f=>f&&f.pos===n),...this.T.flatMap((f,m)=>m===e||this.human(m)||this.mode(m)>0?[]:f.pl.filter(b=>b.pos===n&&b.o>=74&&b.o<=93&&(this.mode(m)<0||b.ag>=28)))].filter(f=>f.t!==e&&f.tdy!==this.y&&this.room(e)>f.c.s);if(!s.length)continue;let r=s.sort((f,m)=>m.o-f.o+i.n()*5)[0],a=r.t,o=this.pval(r)*.92,c=this.picks.filter(f=>f.h===e&&f.y>this.y-(this.phase==="reg"?0:1)).sort((f,m)=>this.kval(m)-this.kval(f)),l=[],h=0,d=r.t;for(let f of c)h+this.kval(f)<=o*1.12&&l.length<3&&(l.push(f),h+=this.kval(f));if(h<o*.78)continue;if(this.trade(e,a,{p:[],k:l},{p:[r],k:[]},0,1).ok)return r.o>=86&&(this.msg("Blockbuster trade",`The ${this.name(e,1)} trade for ${r.n}, sending ${l.map(m=>`${m.y} round ${m.r}`).join(", ")} to the ${this.name(a)}.`),this.tl.push([this.y,this.news[0][2]])),1}},liveOff(){let i=this.rng;this.live0();let t=[];this.T.forEach((e,n)=>{if(this.human(n))return;let s=e.rec[0],r=this.exp(n),a=e.co,o=a.tmp?s>8?.4:.92:at((r-s)*.13+(6-s)*.05-(this.champ===n?1:0)-(this.y-a.y0<1?.35:0)+(10-a.r)*.02,0,.95);a.ag++,a.ag>70&&i.r()<.4?(this.nws(`${a.n} retires as coach of the ${this.name(n)}`,1),a.tmp=1,t.push(this.swapCoach(n))):i.r()<o?t.push(this.swapCoach(n)):(a.r=at(a.r+(s>r+1?1:s<r-2?-1:0),3,20),a.tmp=0)}),t.length&&this.msg("Coaching changes",t.join(". ")+".")},comp(){let i=[],t=[];this.T.forEach((e,n)=>{let s=(e.lost||[]).sort((a,o)=>o-a),r=(e.got||[]).sort((a,o)=>o-a);for(let a of r){let o=s.findIndex(c=>c<=a*1.25);o>=0&&s.splice(o,1)}s.slice(0,4).forEach(a=>a>.012&&i.push([a,n])),e.lost=e.got=null}),i.sort((e,n)=>n[0]-e[0]).slice(0,32).forEach(([e,n])=>{let s=e>.06?3:e>.045?4:e>.03?5:e>.02?6:7;this.picks.push({y:this.y,r:s,o:n,h:n,cp:1}),this.human(n)&&t.push(s)}),t.length&&this.msg("Compensatory picks",`You get extra picks in round ${t.join(", round ")} for the free agents you lost.`)},waive(i){i.wv=1,this.wv.push(i.id),this.FA.push(i),this.FA.sort((t,e)=>e.o-t.o)},runWaivers(){let i=this.rng,t=this.hum[0],e=this.standings().reverse();for(let n of this.wv){let s=this.P.get(n);if(!s||s.t>=0||!s.wv)continue;let r=-1;for(let o of e){if(o===t){if(this.clm.includes(n)&&Ie(s)<=this.room(t)+.01){r=o;break}continue}if(s.last!==o&&this.need(o,s.pos)>10&&s.o>=(this.hm()?70:64)&&i.r()<(s.o-58)/90&&this.room(o)>Ie(s)){r=o;break}}s.wv=0;let a=s.c;if(r>=0){s.c={y:a.y,s:a.s,b:0};let o=this.FA.indexOf(s);o>=0&&this.FA.splice(o,1),s.t=r,this.T[r].pl.push(s),s.o>=68&&this.nws(`${this.ab(r)} claim ${s.pos} ${s.n} off waivers`),r===t?this.msg("Waiver claim won",`${s.n} is yours, on his old contract.`,{p:n}):this.clm.includes(n)&&this.msg("Waiver claim lost",`The ${this.name(r)} had priority and claimed ${s.n}.`)}else s.c=null,this.clm.includes(n)&&this.msg("Waiver claim failed",`You didn't have the cap space for ${s.n}. He's now a free agent.`)}this.wv=[],this.clm=[]},poach(){let i=this.hum[0],t=this.rng;for(let n of this.T[i].pl)if(n.po){if(n.ps&&this.wk>=n.po){let s=n.pk0;this.T[i].pl=this.T[i].pl.filter(r=>r!==n),n.t=s,n.ps=0,n.c={y:2,s:Pn(this),b:0},this.T[s].pl.push(n),this.msg(`${n.n} leaves`,`The ${this.name(s)} signed him off your practice squad.`)}n.po=0}let e=this.psq(i).filter(n=>n.o>=64);if(e.length&&t.r()<.22){let n=t.pick(e),s=[...this.T.keys()].filter(r=>r!==i&&this.need(r,n.pos)>8);s.length&&(n.po=this.wk+1,n.pk0=t.pick(s),this.msg(`${this.name(n.pk0)} want ${n.n}`,"They plan to sign him off your practice squad. Move him to your active roster before the next match to keep him.",{p:n.id}))}},tagPay(i){let t=this.T.flatMap(e=>e.pl).filter(e=>e.pos===i.pos&&e.c).map(Ie).sort((e,n)=>n-e).slice(0,5);return Math.max(t.reduce((e,n)=>e+n,0)/t.length,Ie(i)*1.2)},tag(i){return this.phase!=="resign"?"You can only use the tag before free agency.":this.T[i.t].tg===this.y?"You already used this year's tag.":i.c.y>1?"He's still under contract.":(i.c={y:2,s:this.tagPay(i),b:0},this.T[i.t].tg=this.y,i.mor=at(i.mor-(xn(i).amb>10?14:4),0,100),i.tag=this.y+1,"")},holdouts(){let i=this.hum[0];for(let t of this.T[i].pl){let e=xn(t);if(t.c&&t.o>=82&&t.c.y<=2&&(Ie(t)<li(t,this)*.5||t.tag===this.y&&e.amb>12)&&e.amb+e.tmp*-.3>9&&this.rng.r()<.5&&!this.T[i].hd){this.T[i].hd=this.y,this.msg(`${t.n} is holding out`,`He won't report until he gets a new deal. He wants about $${this.demand(t,i).apy.toFixed(1)}M a year.`,{a:"talk",p:t.id,why:"holdout",act:1}),t.ho=1;return}}},prep(i){let t={};for(let e of i.plan||[])t[e]=(t[e]||0)+1;return t},famWeek(i){let t=this.T[this.hum[0]];t.fam||this.initTeam(this.hum[0]);let e=this.prep(t);for(let[n,s,r]of[["o",t.tac.os,(e.run||0)+(e.pass||0)],["d",t.tac.ds,(e.srun||0)+(e.spass||0)]]){let a=t.fam[n];a[s]==null&&(a[s]=30);for(let o in a)a[o]=o===s?Math.min(100,a[o]+i*(2.2+r*1.6)*(a[o]<60?1.5:1)):Math.max(10,a[o]-i*.8)}for(let n of t.tac.book||[])n.fm=Math.min(100,(n.fm??25)+i*(3+(e[n.k==="run"?"run":"pass"]||0)*3));if(e.rest)for(let n of t.pl)n.inj>1&&this.rng.r()<.14*e.rest&&n.inj--},gameTac(i){let t=this.T[i];if(!this.human(i)){t.tac.fo=t.tac.fd=t.co&&!this.hm()?(t.co.r-10)*.06-(t.cn&&this.wk<7?.7:0):0,t.tac.prep=null;return}let e=t.fam||{o:{},d:{}};t.tac.fo=((e.o[t.tac.os]??30)-88)*.04,t.tac.fd=((e.d[t.tac.ds]??30)-88)*.04,t.tac.prep=this.prep(t)},recGame(i){for(let t of[0,1])for(let[e,n]of i.st[t])for(let s of Sl){let r=Math.round(n[z[s]]*2)/2,a=this.rx.g[s];if(!r||r<=(a[0]?.[0]??0))continue;let o=this.P.get(e);o&&(a.unshift([r,o.n,this.y]),a.length=Math.min(a.length,4),this.nws(`${o.n} sets the single-game record for ${ei[s].toLowerCase()} with ${r}`,1),this.msg("Record broken",`${o.n} sets the single-game record for ${ei[s].toLowerCase()}: ${r}.`,{p:e}))}},recSeason(){for(let i of this.T)for(let t of i.pl)if(t.ss)for(let e of Sl){let n=Math.round(t.ss[z[e]]*2)/2,s=this.rx.s[e];if(n<=s[s.length-1][0])continue;let r=n>s[0][0];s.push([n,t.n,this.y,1]),s.sort((a,o)=>o[0]-a[0]),s.splice(5),r&&(this.nws(`${t.n} breaks the season record for ${ei[e].toLowerCase()} with ${n}`,1),this.msg("Season record broken",`${t.n} finishes with ${n} ${ei[e].toLowerCase()}, the most ever in a season.`,{p:t.id}))}},carAdd(i,t){let e=i.car?[...i.car]:[];Sl.forEach((n,s)=>{e[s]=(e[s]||0)+Math.round(t[z[n]]*(n==="sck"?2:1))}),i.car=e,Sl.forEach((n,s)=>{let r=n==="sck"?e[s]/2:e[s],a=this.rx.c[n],o=a.findIndex(c=>c[1]===i.n);if(o>=0){let c=o;r>a[o][0]&&(a[o]=[r,i.n,1]),a.sort((l,h)=>h[0]-l[0]),a[0][1]===i.n&&c>0&&(this.nws(`${i.n} becomes the career leader in ${ei[n].toLowerCase()} with ${r}`,1),this.msg("Career record broken",`${i.n} is now the all-time leader in ${ei[n].toLowerCase()} with ${r}.`,{p:i.id}))}else r>a[a.length-1][0]&&(a.push([r,i.n,1]),a.sort((c,l)=>l[0]-c[0]),a.splice(10))})},hofScore(i){let t=i.car||[],e=(i.hon||[]).length;return({QB:(t[0]||0)/2100+(t[1]||0)/14,RB:((t[2]||0)+(t[5]||0)*.6)/480,WR:(t[5]||0)/440+(t[6]||0)/9,TE:(t[5]||0)/330+(t[6]||0)/8,EDGE:(t[7]||0)/2/4.4,DT:(t[7]||0)/2/3,CB:(t[8]||0)/1.9,S:(t[8]||0)/2,LB:(t[7]||0)/2/5+(t[8]||0)/2}[i.pos]??0)+e*9+(i.top||0)*.2+Math.max(0,(i.top||i.o)-90)*1.6},hofYear(){let i=this.y,t=this.hq.filter(n=>n.y<=i).sort((n,s)=>s.s-n.s),e=t.filter(n=>n.s>=30).slice(0,5);if(e.length){for(let n of e)this.hof.push([n.n,n.pos,i,n.h,n.l]),this.hq.splice(this.hq.indexOf(n),1);this.msg("Hall of Fame",`This year's class: ${e.map(n=>`${n.n} (${n.pos})`).join(", ")}.`)}this.hq=this.hq.filter(n=>n.y>i-10&&n.s>14)},preStart(){let i=this.rng,t=this.hum[0];this.pre=[];let e=this.y>=2021?3:4,n=[...this.T.keys()].filter(s=>s!==t).sort(()=>i.r()-.5);for(let s=0;s<e;s++)this.pre.push(s%2?{w:s+1,h:t,a:n[s]}:{w:s+1,h:n[s],a:t});this.pn=0},preGame(){return this.phase==="pre"?this.pre[this.pn]:null},preFinish(i,t){i.hs=t.sc[0],i.as=t.sc[1];let e=this.hum[0],n=i.h===e?0:1,s=[];for(let r of this.T[e].pl){let a=t.st[n].get(r.id);a&&a[z.snp]>12&&r.ag<26&&r.o<r.pt&&this.rng.r()<.3&&(r.o++,r._a=null,s.push(r))}for(let[r,a,o]of t.inj)a.inj=o>0?Math.min(o,8):0,(r?i.a:i.h)===e&&a.inj&&this.msg(`${a.n} injured`,`${a.injN} in a preseason game. Out ${a.inj} week${a.inj>1?"s":""}.`,{p:a.id});this.famWeek(1),this.msg(`Preseason: ${this.name(i.a)} ${i.as}, ${this.name(i.h)} ${i.hs}`,s.length?`Standing out in camp: ${s.slice(0,5).map(r=>`${r.n} (${r.pos})`).join(", ")}.`:"Nobody forced their way into your plans this week."),this.pn++,this.pn>=this.pre.length&&this.toCuts()},toCuts(){this.phase="cuts",this.msg("Cut-down day","Get to 53 active players and up to 16 on the practice squad before Week 1. Released players with under four years go through waivers.")},mkRep(i,t){let e=this.hum[0],n=i.h===e?0:1,s=n?i.h:i.a,r={},a={},o=[],c={},l={},h=0,d=new Map(this.T[e].pl.map(w=>[w.id,w]));for(let w of t.log)if(w.dn)if(w.i===n){let y=r[w.pl]??=[0,0,0];y[0]++;let v=w.k==="int"?0:w.yd||0;y[1]+=v,(w.td||w.fd||v>=(w.dn===1?w.tg*.45:w.dn===2?w.tg*.6:w.tg))&&y[2]++,w.air!=null&&o.push([Math.round(w.air),Math.round(w.ty),w.k==="pass"?w.td?2:1:w.k==="int"?-1:0]);for(let I of w.bt||[])c[I]=(c[I]||0)+1;if(w.k==="run"&&w.gp!=null){let I=w.gp<-2?"Left":w.gp>2?"Right":"Middle",S=l[I]??=[0,0];S[0]++,S[1]+=w.yd}}else{let y=w.dc?.cov;if(y&&w.k!=="run"){let v=a[y]??=[0,0];v[0]++,v[1]+=w.k==="pass"||w.k==="sack"?w.yd:0}}let u=t.ts[n],f=t.ts[1-n],m=[],b=t.sc[n]-t.sc[1-n],g=(w,y)=>m.push([w,y]);g((f.to-u.to)*4.2,u.to>f.to?`You gave the ball away ${u.to} time${u.to>1?"s":""} to their ${f.to}.`:`You won the turnover battle ${f.to} to ${u.to}.`);let p=u.td3[0]/Math.max(1,u.td3[1]),x=f.td3[0]/Math.max(1,f.td3[1]);g((p-x)*16,`Third downs: you converted ${Math.round(p*100)}%, they converted ${Math.round(x*100)}%.`);let _=u.yd/Math.max(1,u.pl),T=f.yd/Math.max(1,f.pl);g((_-T)*4,`You gained ${_.toFixed(1)} yards a play and allowed ${T.toFixed(1)}.`),g((f.sk-u.sk)*1.8,`Sacks: you had ${f.sk} and allowed ${u.sk}.`),g((u.ry-f.ry)*.035,`You ran for ${Math.round(u.ry)} yards and gave up ${Math.round(f.ry)}.`),g((f.py2-u.py2)*.06,`Penalties cost you ${Math.round(u.py2)} yards and them ${Math.round(f.py2)}.`),m.sort((w,y)=>b>=0?y[0]-w[0]:w[0]-y[0]);let A={id:this.rid=(this.rid||0)+1,y:this.y,w:i.w,o:s,sc:[t.sc[n],t.sc[1-n]],why:m.filter(w=>b>=0?w[0]>.5:w[0]<-.5).slice(0,3).map(w=>w[1]),P:Object.entries(r).sort((w,y)=>y[1][0]-w[1][0]).slice(0,14),C:Object.entries(a).sort((w,y)=>y[1][0]-w[1][0]),T:o,run:l,bt:Object.entries(c).map(([w,y])=>[d.get(+w)?.n||"",y]).filter(w=>w[0]).sort((w,y)=>y[1]-w[1]).slice(0,5)};return this.reps.unshift(A),this.reps.length=Math.min(6,this.reps.length),A}};Object.assign(hi.prototype,m1);var Ht=null,ip={go:"Go",fade:"Fade",post:"Post",corner:"Corner",in:"In",dig:"Dig",out:"Out",comeback:"Comeback",curl:"Curl",cross:"Cross",over:"Deep over",slant:"Slant",hitch:"Hitch",stick:"Stick",quickout:"Quick out",drag:"Drag",flat:"Flat",wheel:"Wheel",seam:"Seam",sit:"Sit",check:"Check down",screen:"Screen",block:"Block"},Sd=i=>{let t=un[i.f].per;return t==="11"?["X","Z","Slot","TE","RB"]:t==="12"?["X","Z","TE2","TE","RB"]:t==="21"?["X","Z","FB","TE","RB"]:["TE2","X","FB","TE","RB"]},gi=i=>180+i*6.3,Vn=i=>250-i*8.2,sp=i=>i<0?1:-1,rp=(i,t)=>{let e=()=>i.T[i.hum[0]];return{plays(){let n=e().tac,s=n.book||(n.book=[]),r=n.fav||{},a=n.script||[],o=t.U.pf||"Your plays",c=qn.map((h,d)=>[h,d]).filter(([h])=>h.n!=="Hail Mary"),l=o==="Your plays"?s.map((h,d)=>[h,1e3+d]):c.filter(([h])=>o==="Run"?h.k==="run":o==="Play action"?h.pa:h.k==="pass"&&h.t===o.toLowerCase()&&!h.pa);return`<div class="row" style="margin-bottom:12px"><button class="b" style="flex:1" data-a="pd:new:pass">Design a pass</button><button class="b s" data-a="pd:new:run">Design a run</button></div><p class="dim sm">Star a play and your coordinator calls it more. Add it to the script and he runs it early in the game.</p>${t.chips("pf",["Your plays","Run","Quick","Short","Medium","Deep","Play action","Screen"],o)}<div class="pg">${l.map(([h,d])=>`<div class="pc"><button data-a="${d>=1e3?`pd:edit:${d-1e3}`:`pd:copy:${d}`}">${ta(h,0)}${ut(h.n)}</button><span class="dim sm">${d>=1e3?`Drilled ${Math.round(h.fm??25)}%`:h.f}</span><div class="row" style="gap:4px;margin-top:4px"><button class="mb ${r[d]?"on":""}" aria-label="Star ${ut(h.n)}" data-a="fv:${d}">\u2605</button><button class="mb ${a.includes(d)?"on":""}" data-a="sc:${d}">${a.includes(d)?"#"+(a.indexOf(d)+1):"Script"}</button></div></div>`).join("")||'<p class="dim" style="grid-column:1/-1">Nothing here yet. Design one, or tap a play in another group to start from it.</p>'}</div>${a.length?`<div class="card" style="margin-top:14px"><h3>Opening script</h3>${a.map((h,d)=>`<div class="li" style="min-height:44px"><span class="pos">${d+1}</span><span class="g">${ut((h>=1e3?s[h-1e3]:qn[h])?.n||"")}</span><button class="x" aria-label="Remove" data-a="sc:${h}">\xD7</button></div>`).join("")}</div>`:""}`},week(){let n=e(),s=n.plan||(n.plan=[]),r=n.fam||{o:{},d:{}},a=(c,l)=>`<div style="flex:1"><div class="row sp sm"><span>${ut(c)}</span><b>${Math.round(l)}%</b></div><div class="bar"><i style="width:${l}%"></i></div></div>`,o=[...n.pl].filter(c=>["WR","TE","RB"].includes(c.pos)).sort((c,l)=>l.o-c.o).slice(0,9);return`<div class="card"><h2>Practice week</h2><p class="dim sm">Five sessions before each match. Repeating one doubles down on it.</p>${[0,1,2,3,4].map(c=>`<div class="row" style="margin-bottom:8px"><span class="pos">Day ${c+1}</span><select data-c="prep:${c}" aria-label="Session ${c+1}">${Object.keys(Tl).map(l=>`<option value="${l}" ${s[c]===l?"selected":""}>${Tl[l][0]}: ${Tl[l][1].toLowerCase()}</option>`).join("")}</select></div>`).join("")}</div><div class="card"><h3>How well the team knows your schemes</h3><div class="row" style="gap:18px">${a(n.tac.os,r.o[n.tac.os]??30)}${a(n.tac.ds,r.d[n.tac.ds]??30)}</div><p class="dim sm" style="margin:10px 0 0">A new scheme starts near 30% and hurts until it's learned. Sessions on your offense or defense speed it up.</p></div><div class="card"><h3>Feature a player</h3><select data-c="feat" aria-label="Featured player"><option value="">Nobody, spread it around</option>${o.map(c=>`<option value="${c.id}" ${n.tac.feat===c.id?"selected":""}>${ut(c.n)} (${c.pos})</option>`).join("")}</select><p class="dim sm" style="margin:8px 0 0">He gets more throws or carries. Defenses can double him.</p></div>`},reps(){return i.reps&&i.reps.length?i.reps.map(n=>`<button class="li" data-a="rpt:${n.id}"><span class="pos">Wk ${n.w}</span><span class="g"><b>${n.sc[0]>n.sc[1]?"Beat":n.sc[0]<n.sc[1]?"Lost to":"Tied"} the ${ut(i.name(n.o))}</b></span><b>${n.sc.join("-")}</b></button>`).join(""):'<p class="dim">A full report appears here after each match.</p>'},recs(){let n=t.U.rk||"py",s=t.U.rm||"Season",r=s==="Season"?i.rx.s[n]:s==="Career"?i.rx.c[n]:i.rx.g[n]||[];return t.chips("rm",["Season","Career","Single game"],s)+t.chips("rk",Object.values(ei),ei[n])+`<div class="card"><h2 style="margin-bottom:6px">${ei[n]}</h2>${r.map((a,o)=>{let c=s==="Career"?a[2]:a[2]>=(i.y0||9999);return`<div class="li" style="min-height:44px"><span class="pos">${o+1}</span><span class="g"><b class="${(s==="Season"?a[3]:c)?"good":""}">${ut(a[1])}</b>${s==="Career"?"":` <span class="dim sm">${a[2]}</span>`}</span><b>${Number(a[0]).toLocaleString()}</b></div>`}).join("")||'<p class="dim">No record yet.</p>'}</div><p class="dim sm">Green names were set in your league. The rest are the real records going into this save.</p>`},hof(){let n=(i.hof||[]).slice().reverse();return n.length?n.map(s=>`<div class="li"><span class="pos">${s[2]}</span><span class="g"><b>${ut(s[0])}</b><br><span class="dim sm">${s[1]}. ${ut(s[4]||"")}${s[3]?`. ${s[3]} major award${s[3]>1?"s":""}`:""}</span></span></div>`).join(""):'<p class="dim">Players become eligible five years after they retire. The first class from your league will appear here.</p>'},coach(){return i.T.map((n,s)=>[n,s]).filter(([,n])=>!i.human(n)).sort((n,s)=>i.name(n[1]).localeCompare(i.name(s[1]))).map(([n,s])=>{let r=!i.hm()&&n.co;return`<button class="li" data-a="tm:${s}"><span class="pos">${i.ab(s)}</span><span class="g"><b>${ut(n.coach||"")}</b><br><span class="dim sm">${ut(n.tac.os)} and ${ut(n.tac.ds)}. ${n.rec[0]}-${n.rec[1]}${r&&r.tmp?". Interim":""}</span></span>${r?`<span class="sm ${r.hot>45?"bad":r.hot>25?"mid":"good"}">${r.hot>45?"Hot seat":r.hot>25?"Under pressure":"Safe"}</span>`:""}</button>`}).join("")},wv(){let n=i.wv.map(r=>i.P.get(r)).filter(r=>r&&r.t<0),s=(i.block||[]).map(r=>i.P.get(r)).filter(r=>r&&r.t>=0);return`<h2 style="margin-bottom:4px">Waivers</h2><p class="dim sm">Claims are settled when you continue. The worst team gets first choice, and a claimed player keeps his contract.</p>${n.map(r=>`<div class="row" style="gap:6px"><div style="flex:1">${t.pline(r,`${r.ag} years old. ${t.m$(r.c.s)} for ${r.c.y}y`)}</div><button class="b ${i.clm.includes(r.id)?"":"s"}" data-a="clm:${r.id}">${i.clm.includes(r.id)?"Claimed":"Claim"}</button></div>`).join("")||"<p>Nobody on waivers right now.</p>"}${i.hm()?"":`<h2 style="margin:22px 0 4px">On the trade block</h2><p class="dim sm">Teams are listening to offers and want a little less than usual.</p>${s.map(r=>t.pline(r,`${ut(i.name(r.t))}, ${r.ag} years old. ${t.m$(r.c.s+r.c.b)}`)).join("")||"<p>Nobody right now.</p>"}`}`},ros(){let n=i.hum[0],s=i.act(n),r=i.psq(n),a=i.T[n].pl.filter(l=>l.ir),o=(l,h)=>`<div class="row" style="gap:6px"><div style="flex:1">${t.pline(l,`${l.ag} years old${l.ir?`. Out ${l.inj}w`:""}`)}</div>${h}</div>`,c=(l,h,d)=>`<button class="b s" data-a="${l}:${h.id}">${d}</button>`;return`<div class="card"><h2>${s.length} of 53 active</h2><p class="dim sm" style="margin:4px 0 10px">${r.length} of 16 on the practice squad${a.length?`, ${a.length} on injured reserve`:""}. Only active players can play in a match.</p><button class="b s w" data-a="autoros">Sort my roster for me</button></div><h2 style="margin:16px 0 2px">Practice squad</h2>${r.map(l=>o(l,c("psu",l,"Promote"))).join("")||'<p class="dim">Empty.</p>'}${a.length?`<h2 style="margin:16px 0 2px">Injured reserve</h2>${a.map(l=>o(l,l.inj?"":c("iro",l,"Activate"))).join("")}`:""}<h2 style="margin:16px 0 2px">Active</h2>${s.sort((l,h)=>l.o-h.o).map(l=>o(l,l.inj>=4&&i.phase==="reg"?c("irn",l,"To IR"):i.y-l.dy<5||l.o<66?c("psd",l,"To squad"):"")).join("")}`}}};function ap(i,t){let e=["#d9534a","#8f9a94","#fff","#ffd400"],n=t.T.map(([r,a,o])=>`<circle cx="${(180+a*6.2).toFixed(0)}" cy="${(210-Math.max(-5,Math.min(45,r))*4.2).toFixed(0)}" r="5" fill="${o<0?e[0]:o===0?"none":o===2?e[3]:e[2]}" stroke="${o===0?e[1]:o<0?e[0]:"#fff"}" stroke-width="2"/>`).join(""),s=(r,a)=>`<table><tr>${r.map(o=>`<th>${o}</th>`).join("")}</tr>${a.map(o=>`<tr>${o.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;return`<p style="margin-top:12px"><b>${t.sc[0]>t.sc[1]?"Why you won":t.sc[0]<t.sc[1]?"Why you lost":"What decided it"}</b></p>${(t.why.length?t.why:["It came down to a play or two."]).map(r=>`<p>${ut(r)}</p>`).join("")}<div class="card"><h3>Where you threw</h3><svg viewBox="0 0 360 236" style="width:100%;background:#2a5f32;border-radius:8px">${[0,10,20,30,40].map(r=>`<path d="M10 ${210-r*4.2}H350" stroke="#ffffff${r?"33":"cc"}"/><text x="14" y="${206-r*4.2}" fill="#ffffffaa" font-size="11">${r?r+" yds":"Line"}</text>`).join("")}${n}</svg><p class="dim sm" style="margin:8px 0 0">Filled is complete, hollow is incomplete, yellow is a touchdown and red is an interception.</p></div><div class="card"><h3>What worked</h3>${s(["Play","Calls","Yds each","Success"],t.P.map(([r,a])=>[ut(r),a[0],(a[1]/a[0]).toFixed(1),Math.round(a[2]/a[0]*100)+"%"]))}</div>${Object.keys(t.run).length?`<div class="card"><h3>Running direction</h3>${s(["Side","Carries","Yds each"],Object.entries(t.run).map(([r,a])=>[r,a[0],(a[1]/a[0]).toFixed(1)]))}</div>`:""}${t.C.length?`<div class="card"><h3>Your coverages</h3>${s(["Coverage","Passes","Yds allowed each"],t.C.map(([r,a])=>[r,a[0],(a[1]/a[0]).toFixed(1)]))}</div>`:""}${t.bt.length?`<div class="card"><h3>Blockers beaten</h3>${s(["Player","Times"],t.bt.map(r=>[ut(r[0]),r[1]]))}</div>`:""}`}var g1=i=>i==="run"?{n:"",f:"Singleback",k:"run",gap:3,style:"gap",t:"in"}:{n:"",f:"Spread",k:"pass",r:["curl","go","flat","in","check"],drop:2,t:"medium"};function op(i,t,e){let n=i.T[i.hum[0]].tac.book;Ht={W:i,ix:t==="edit"?+e:-1,s:0,draw:0,p:JSON.parse(JSON.stringify(t==="new"?g1(e):t==="edit"?n[+e]:qn[+e]))},t==="copy"&&(Ht.p.n=Ht.p.n+" 2",delete Ht.p.fm),Ht.p.k==="pass"&&!Ht.p.al&&(Ht.p.al=un[Ht.p.f].p.map(s=>[...s])),Qr()}var Jr=()=>{let i=Ht.p.r[Ht.s];return typeof i=="object"?i:null};function Td(){let i=Ht.p,t=i.al||un[i.f].p,e=Sd(i),n="";for(let s of[0,5,10,15,20,25])n+=`<path d="M0 ${Vn(s)}H360" stroke="#ffffff${s?"2e":"cc"}"/>`+(s?`<text x="4" y="${Vn(s)-3}" fill="#ffffff88" font-size="10">${s}</text>`:"");return[-3.3,-1.65,0,1.65,3.3].forEach(s=>n+=`<rect x="${gi(s)-5}" y="${Vn(-.9)-5}" width="10" height="10" fill="#cfe0d2"/>`),n+=`<circle cx="${gi(0)}" cy="${Vn(un[i.f].gun?-5.2:-1.9)}" r="7.5" fill="#cfe0d2"/><text x="${gi(0)-1}" y="${Vn(un[i.f].gun?-5.2:-1.9)+3}" text-anchor="middle" font-size="8" font-weight="700" fill="#111">QB</text>`,t.forEach((s,r)=>{let a=r===Ht.s?"#ffe100":"#fff";if(i.k==="pass"){let o=typeof i.r[r]=="object"?i.r[r]:is[i.r[r]];if(o&&o.w.length){let c=`M${gi(s[1])} ${Vn(s[0])}`,l=sp(s[1]);o.w.forEach(d=>c+=`L${gi(at(s[1]+d[1]*l,-27,27)).toFixed(1)} ${Vn(Math.min(29,d[0])).toFixed(1)}`),n+=`<path d="${c}" fill="none" stroke="${a}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" ${o.stop?"":'marker-end="url(#ar)"'}/>`;let h=o.w[o.w.length-1];o.stop&&(n+=`<circle cx="${gi(at(s[1]+h[1]*l,-27,27))}" cy="${Vn(Math.min(29,h[0]))}" r="4" fill="${a}"/>`)}}n+=`<g data-r="${r}" style="cursor:grab"><circle cx="${gi(s[1])}" cy="${Vn(s[0])}" r="17" fill="#0000"/><circle cx="${gi(s[1])}" cy="${Vn(s[0])}" r="${r===4&&Math.abs(s[1])<4?8.5:11}" fill="${a}"/><text x="${gi(s[1])}" y="${Vn(s[0])+4}" text-anchor="middle" font-size="10" font-weight="700" fill="#111">${e[r]}</text></g>`}),i.k==="run"&&(n+=`<path d="M${gi(t[4][1])} ${Vn(t[4][0])}L${gi(i.gap)} ${Vn(-.5)}L${gi(i.gap*1.2)} ${Vn(12)}" fill="none" stroke="#ffe100" stroke-width="4" marker-end="url(#ar)"/>`),`<svg id="df" viewBox="0 0 360 314" style="width:100%;background:#2a5f32;border-radius:10px;touch-action:none;display:block"><defs><marker id="ar" viewBox="0 0 8 8" refX="5" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="#fff"/></marker></defs>${n}</svg>`}function Qr(){let i=Ht.p,t=Sd(i),e=i.k==="pass"?i.r[Ht.s]:null;Zt("#sheet>div").innerHTML=`<div class="row sp" style="margin-bottom:10px"><h1>${Ht.ix>=0?"Edit play":i.k==="run"?"New run":"New pass"}</h1><button class="x" aria-label="Close" data-a="shut">\xD7</button></div>${Td()}<p class="dim sm" style="margin:8px 0">${i.k==="run"?"Choose where the run goes and how it's blocked.":Ht.draw?"Tap the field to add each point of the route.":"Drag a player to line him up. Tap him to change his route."}</p>
 ${i.k==="pass"?`<h3 style="margin-bottom:7px">${t[Ht.s]}'s route</h3><div class="ch hs"><button data-d="draw" class="${Ht.draw?"on":""}">Draw my own</button>${Object.keys(ip).map(n=>`<button data-d="rt:${n}" class="${e===n?"on":""}">${ip[n]}</button>`).join("")}</div>${Jr()?`<div class="row" style="margin-bottom:12px"><button class="b s" data-d="undo">Undo point</button><button class="b s" data-d="stop">${Jr().stop?"Settles at the end":"Keeps running"}</button></div>`:""}`:`<label for="gp"><b>Where it hits</b></label><input id="gp" type="range" min="-9" max="9" step=".5" value="${i.gap}" data-g="gap"><div class="row sp dim sm" style="margin:-4px 0 10px"><span>Left edge</span><span>Right edge</span></div><div class="ch" style="margin-bottom:12px">${[["zone","Zone"],["gap","Power"],["wide","Stretch"],["draw","Draw"],["read","Option"],["qb","QB run"]].map(([n,s])=>`<button data-d="st:${n}" class="${i.style===n?"on":""}">${s}</button>`).join("")}</div>`}
 <div class="row" style="align-items:flex-end;margin-bottom:10px"><div style="flex:1"><label class="sm" for="dfm">Formation</label><select id="dfm" data-g="f">${Object.keys(un).map(n=>`<option ${i.f===n?"selected":""}>${n}</option>`).join("")}</select></div>${i.k==="pass"?`<div style="flex:1"><label class="sm" for="ddr">Dropback</label><select id="ddr" data-g="drop">${[[1.1,"Quick"],[1.7,"Short"],[2.1,"Normal"],[2.6,"Deep"]].map(([n,s])=>`<option value="${n}" ${Math.abs(i.drop-n)<.26?"selected":""}>${s}</option>`).join("")}</select></div>`:""}</div>${i.k==="pass"?`<div class="ch" style="margin-bottom:12px"><button data-d="pa" class="${i.pa?"on":""}">Play action</button><button data-d="boot" class="${i.boot?"on":""}">Roll out</button></div>`:""}<label class="sm" for="dn">Name</label><input id="dn" type="text" maxlength="22" value="${ut(i.n)}" placeholder="Name this play" data-g="n"><div class="row" style="margin-top:14px"><button class="b" style="flex:1" data-d="save">Save play</button>${Ht.ix>=0?'<button class="b s" data-d="del">Delete</button>':""}</div>`,Zt("#sheet").classList.add("on")}var cp=i=>{let t=Zt("#df").getBoundingClientRect(),e=(i.clientX-t.left)/t.width*360;return[(250-(i.clientY-t.top)/t.height*314)/8.2,(e-180)/6.3]},hr=null;document.addEventListener("pointerdown",i=>{if(!Ht||!i.target.closest?.("#df"))return;let t=i.target.closest("[data-r]");if(Ht.draw&&Ht.p.k==="pass"&&!t){let[e,n]=cp(i),s=Ht.p.al[Ht.s],r=sp(s[1]),a=Jr();a||(a=Ht.p.r[Ht.s]={w:[]}),a.w.length<5&&a.w.push([+at(e,-4,29).toFixed(1),+((n-s[1])*r).toFixed(1)]),Qr();return}t&&(Ht.s=+t.dataset.r,Ht.p.k==="pass"&&(hr={i:Ht.s,m:0},i.target.setPointerCapture?.(i.pointerId)),Qr())});document.addEventListener("pointermove",i=>{if(!hr||!Ht||!Zt("#df"))return;let[t,e]=cp(i),n=hr.i,s=Ht.p.al[n],r=["FB","RB"].includes(Sd(Ht.p)[n]);if(!hr.m&&Math.hypot(t-s[0],e-s[1])<1)return;hr.m=1,Ht.p.al[n]=[r?at(t,-7.5,-.8):at(t,-1.8,-.3),at(e,-25,25)].map(o=>+o.toFixed(1));let a=Zt("#df");a.outerHTML=Td()});document.addEventListener("pointerup",()=>{hr&&(hr=null,Ht&&Qr())});document.addEventListener("click",i=>{let t=i.target.closest("[data-d]");if(!t||!Ht)return;let[e,n]=t.dataset.d.split(":"),s=Ht.p;if(e==="rt")s.r[Ht.s]=n,Ht.draw=0;else if(e==="draw")Ht.draw=!Ht.draw,Ht.draw&&(s.r[Ht.s]={w:[]});else if(e==="undo")Jr().w.pop();else if(e==="stop")Jr().stop=Jr().stop?0:1;else if(e==="st")s.style=n;else if(e==="pa")s.pa=s.pa?0:1;else if(e==="boot")s.boot=s.boot?0:1;else if(e==="del"){let r=Ht.W.T[Ht.W.hum[0]].tac,a=Ht.ix;r.book.splice(a,1),r.fav={},r.script=(r.script||[]).filter(o=>o<1e3),Ht=null,Zt("#sheet").classList.remove("on"),wd();return}else if(e==="save"){if(s.n=(s.n||"").trim(),!s.n)return Wt("Give the play a name first.");if(s.k==="pass"){if(s.r.some(o=>typeof o=="object"&&!o.w.length))return Wt("One route has no points yet.");if(s.r.every(o=>o==="block"))return Wt("Somebody has to run a route.");let a=Math.max(...s.r.map(o=>{let c=typeof o=="object"?o:is[o];return c?Math.min(30,c.w[c.w.length-1][0]):0}));s.t=s.r.includes("screen")?"screen":s.drop<1.4?"quick":s.drop<1.9?"short":a>=25&&s.drop>=2.5?"deep":"medium",s.scr=s.r.includes("screen")?1:0}else s.t=Math.abs(s.gap)>4.5?"out":"in";let r=Ht.W.T[Ht.W.hum[0]].tac;if(Ht.ix<0){if(r.book.length>=24)return Wt("Your playbook is full at 24 custom plays.");s.fm=25,r.book.push(s)}else r.book[Ht.ix]=s;Ht=null,Zt("#sheet").classList.remove("on"),Wt("Saved. Practice it to run it better."),wd();return}Qr()});document.addEventListener("change",i=>{let t=i.target.dataset?.g;if(!t||!Ht)return;let e=i.target.value;t==="f"?(Ht.p.f=e,Ht.p.k==="pass"&&(Ht.p.al=un[e].p.map(n=>[...n]))):(t==="drop"||t==="gap")&&(Ht.p[t]=+e),t!=="n"&&Qr()});document.addEventListener("input",i=>{i.target.dataset?.g==="n"&&Ht&&(Ht.p.n=i.target.value),i.target.dataset?.g==="gap"&&Ht&&(Ht.p.gap=+i.target.value,Zt("#df").outerHTML=Td())});var wd=()=>{},lp=i=>{wd=i},hp=()=>{Ht=null};var Z={},We,J,$e,re,Al=0,Ed=0,On=null,up=null,y1=JSON.parse((()=>{try{return localStorage.sm_opt||"{}"}catch{return"{}"}})()),Jt=Object.assign({hl:"Dynamic",cam:"TV",sp:1,co:!1,cd:!1,au:!0,snd:2},y1),ea=()=>{try{localStorage.sm_opt=JSON.stringify(Jt)}catch{}},oo=i=>i?ut(i.n):"",Pe=i=>i?ut(i.n.split(" ").slice(1).join(" ")||i.n):"",yi=i=>ut(We.name(i?$e.a:$e.h)),x1=(i,t)=>i===50?"midfield":i<50?`the ${yi(t)} ${Math.max(1,Math.round(i))}`:`the ${yi(1-t)} ${Math.max(1,Math.round(100-i))}`;function sa(i){let t=i.i,e=s=>`${Math.abs(s)} yard${Math.abs(s)===1?"":"s"}`,n="";switch(i.k){case"run":n=i.scr?`${Pe(i.p)} escapes and runs for ${e(i.yd)}`:i.yd>=15?`${Pe(i.p)} bursts through for ${e(i.yd)}`:i.yd>0?`${Pe(i.p)} runs for ${e(i.yd)}`:i.yd===0?`${Pe(i.p)} is stopped for no gain`:`${Pe(i.p)} loses ${e(i.yd)}`,!i.td&&i.d&&(n+=i.yd<=0?`, met by ${Pe(i.d)}`:`. ${Pe(i.d)} makes the tackle`);break;case"pass":n=`${Pe(i.p)} to ${Pe(i.w)} for ${i.yd<0?"a loss of ":""}${e(i.yd)}`,i.yac>=12&&(n+=`, ${i.yac} of them after the catch`),i.miss>1&&(n+=`, breaking ${i.miss} tackles`);break;case"inc":n=i.away?`${Pe(i.p)} throws it away`:i.drop?`${Pe(i.w)} drops it`:i.d?`${Pe(i.d)} breaks up the pass to ${Pe(i.w)}`:`${Pe(i.p)} can't connect with ${Pe(i.w)}`;break;case"sack":n=`${Pe(i.d)} sacks ${Pe(i.p)} for a loss of ${e(i.yd)}`;break;case"int":n=`Intercepted! ${Pe(i.d)} picks off ${Pe(i.p)}`;break;case"pen":n=`${i.t}, ${oo(i.p)} (${yi(i.who)}). Five yards`;break;case"flag":n=`Flag: ${i.f.toLowerCase()} on ${oo(i.p)} (${yi(i.who)}), ${e(i.yd)}${i.af?" and a first down":i.ld?" and loss of down":""}`;break;case"spike":n=`${Pe(i.p)} spikes the ball to stop the clock`;break;case"ons":n=i.won?`Onside kick, and the ${yi(i.i)} recover it! ${Pe(i.p)} has the ball`:`Onside kick, recovered by ${Pe(i.p)} of the ${yi(1-i.i)}`;break;case"rev":n=`${i.auto?"The booth reviews it":`The ${yi(i.side)} challenge`}: ${i.up?{inc:"it was a catch. Overturned",catch:"the ball hit the ground. No catch",fum:"he was down. No fumble",spot:"first down. The spot was wrong"}[i.rk]:"the call stands"+(i.auto?"":", and it costs them a timeout")}`;break;case"kneel":n=`${Pe(i.p)} takes a knee`;break;case"ko":n=i.td?`${Pe(i.rr)} takes the kickoff all the way back`:i.tb?"Kickoff, touchback":`${Pe(i.rr)} returns the kickoff ${e(i.ret||0)}`;break;case"punt":n=i.blk?"The punt is blocked!":i.td?`${Pe(i.rr)} returns the punt for a touchdown`:`${Pe(i.kp)} punts ${e(i.dist)}`+(i.tb?", touchback":i.fair?", fair catch":i.ret!=null?`, returned ${i.ret}`:", downed"),i.ib&&(n+=". Block in the back brings it back");break;case"fg":n=`${Pe(i.kp)} ${i.good?"is good":i.blk?"has it blocked":"misses"} from ${i.d}`;break;case"xp":n=i.good?"Extra point is good":"The extra point is no good";break;case"2pt":n=i.good?"Two-point try is good":"Two-point try fails";break;default:n=i.t||""}return i.k==="ko"&&i.ib&&(n+=". Block in the back brings it back"),i.fake&&(n=`Fake ${i.fake}! `+n),i.td&&(n+=". Touchdown!"),i.saf&&(n+=". Safety!"),i.fum&&(n+=`. Fumble by ${Pe(i.fum)}, ${i.lost?"recovered by the defense":"and they keep it"}`),i.rough&&(n+=`. ${i.rough} adds more`),i.tod?n+=". Turnover on downs":i.fd&&!i.td&&(n+=". First down"),i.inj&&(n+=`. ${oo(i.inj[0])} is hurt`),n}var Rl=(i,t)=>`${i>4?"OT":"Q"+i} ${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`,El=["","1st","2nd","3rd","4th"];function ta(i,t){let e=i.al?{...un[i.f],p:i.al}:un[i.f],n=2.05,s=c=>60+(t?-c:c)*n,r=c=>46-c*1.75,a="",o=[[e.gun?-5.2:-1.4,0],...[-3.3,-1.65,0,1.65,3.3].map(c=>[-.8,c]),...e.p];if(i.k==="pass")i.r.forEach((c,l)=>{let h=typeof c=="object"?c:is[c],d=e.p[l];if(!h)return;let u=d[1]<0?1:-1,f=`M${s(d[1])} ${r(d[0])}`;h.w.forEach(m=>{let b=Math.max(-26,Math.min(26,d[1]+m[1]*u));f+=`L${s(b)} ${r(Math.min(25,m[0]))}`}),a+=`<path d="${f}" fill="none" stroke="${l===0?"#ffe100":"#fff"}" stroke-width="1.7" stroke-linejoin="round"/>`});else{let c=i.style==="sneak"?[-1.4,0]:e.p[4];a+=`<path d="M${s(c[1])} ${r(c[0])}L${s(i.gap)} ${r(-.5)}L${s(i.gap*1.25)} ${r(13)}" fill="none" stroke="#ffe100" stroke-width="2.2"/>`}return`<svg viewBox="0 0 120 62" aria-hidden="true"><path d="M4 46H116" stroke="#ffffff66"/>${a}${o.map((c,l)=>`<circle cx="${s(c[1])}" cy="${r(c[0])}" r="2.4" fill="${l===0?"#fff":"#cfe0d2"}"/>`).join("")}</svg>`}function Cl(i,t,e,n){We=i,$e=t,J=e,re=We.human($e.h)?0:1,up=n,Z.tab="play",Z.wait=null,Z.live=0,Z.fin=0,Z.hq=0,Z.lt=null,Z.pend=0,Z.pause=0,Z.p=null,Z.log=[],Z.f="Suggested",Z.flip=0,Z.D={front:"Nickel",cov:"Cover 3",blitz:"None",press:.3},Z.auto=0,Z.ons=0,Z.ls={},J.hold=1,J.man=[0,0],J.man[re]=Jt.co?1:0,ee.open($e.d,[0,.45,1][Jt.snd]),Zt("#m").classList.add("on");let s=r=>{let a=We.T[r?$e.a:$e.h],o=di[a.ab];return{k:a.ab,n:We.name(r?$e.a:$e.h),c1:o[2],c2:o[3],ab:We.ab(r?$e.a:$e.h)}};Z.t=[s(0),s(1)],Zt("#m").innerHTML='<div class="sb" id="sb"></div><div class="vw"><canvas id="c3"></canvas><canvas id="c2"></canvas><div class="cap" id="cap" aria-live="polite"></div></div><div class="tools" id="tl"></div><div class="mr"><div class="mt" id="mt"></div><div id="mb"></div></div>';try{On=new lr(Zt("#c3")),On.setup({home:Z.t[0],away:Z.t[1],wx:J.wx,night:J.night||$e.sb,dome:$e.d,y:We.y}),On.mode=Jt.cam}catch(r){On=null,console.warn(r),Wt("3D isn't available on this device, so games use the 2D view.")}cancelAnimationFrame(Al),Ed=performance.now(),Al=requestAnimationFrame(fp),Pd("pre")}function v1(){ee.close(),cancelAnimationFrame(Al),On?.dispose(),On=null,Zt("#m").classList.remove("on"),Zt("#m").innerHTML=""}function fp(i){Al=requestAnimationFrame(fp);let t=Math.min(.05,(i-Ed)/1e3);Ed=i;let e=Z.p;if(!e)return;Z.pause||(e.time+=t*e.rate),Z.pause||_1(e);let n=Zt("#c3");if(n&&(n.style.visibility=e.d3?"visible":"hidden",Zt("#c2").style.visibility=e.d3?"hidden":"visible",e.d3?On.frame(Math.min(e.time,e.len),t*(Z.pause?0:e.rate)):Qf(Zt("#c2"),e.tape,Math.min(e.time,e.len),e.o),e.time>=e.len+(e.hold||0)&&!e.done)){e.done=1;let s=e.end;e.end=null,s&&s()}}function _1(i){if(!Jt.snd||!i.tape||i.len>1e8)return;let t=i.tape.T,e=Math.min(t.length-1,Math.floor(i.time*10));if(i.k0==null&&(i.k0=0),e<=i.k0)return;let n=t[i.k0][1],s=t[e][1];for(let o=0;o<22;o++)n[o]!==s[o]&&(s[o]===5&&!(i.h1>e-3)?(i.h1=e,ee.hit(i.o.big?1:.72)):s[o]===10&&!i.kk?(i.kk=1,ee.kick()):s[o]===6&&n[o]!==5&&!(i.h1>e-3)&&(i.h1=e,ee.hit(.55)));let r=i.tape.B[0],a=i.tape.B[e];a&&r&&i.o.offHome!=null&&a[0]-r[0]>14&&!i.up&&a[3]>=0&&(i.up=1,ee.bed(i.o.offHome?.42:.2,.35)),i.k0=e,e>=t.length-8&&!i.wh&&i.o.los!=null&&(i.wh=1,ee.whistle(0))}var b1=()=>{if(!Jt.snd||J.over)return;let i=J.poss===1&&J.mode==="play",t=J.q>=4&&Math.abs(J.sc[0]-J.sc[1])<=8;ee.bed(.13+(i?J.dn>=3?.24:.07:.02)+(t?.08:0)+(J.x>85?.05:0),.6),i&&J.dn===3&&$e.h!=null&&!$e.sb&&ee.drum()};function Rd(i,t){if(!Jt.snd)return;let e=t===0?1:-1,n=$e.sb?1:0;if(i.k==="rev")return i.up?i.side===0?ee.cheer(.6):ee.boo(.8):i.side===0?ee.boo(.7):ee.cheer(.35);if(i.k==="pen"||i.k==="flag")return ee.whistle(1),setTimeout(()=>i.who===0?ee.boo(.7):ee.cheer(.3),500);if(i.td&&i.k!=="int")return(i.k==="ko"||i.k==="punt"?-e:e)>0||n?ee.cheer(1.15):ee.groan(1);if(i.k==="int"||i.lost)return e<0||n?ee.cheer(1):ee.groan(.9);if(i.k==="fg")return i.good?e>0||n?ee.cheer(.8):ee.groan(.5):e>0?ee.groan(.9):ee.cheer(.9);if(i.k==="ons")return(i.won?e:-e)>0?ee.cheer(1):ee.groan(1);if(i.k==="sack")return e<0?ee.cheer(.7):ee.groan(.5);if(i.k==="2pt")return(i.good?e:-e)>0?ee.cheer(.8):ee.groan(.6);let s=i.yd||0;if(i.tod)return e<0?ee.cheer(.9):ee.groan(.8);if(s>=15)return e>0||n?ee.cheer(Math.min(.9,.35+s/70)):ee.groan(.35);i.fd&&e>0?ee.cheer(.22):i.dn===3&&!i.fd&&i.yd!=null&&(e<0?ee.cheer(.45):ee.groan(.3))}var M1=i=>{let t=i.log;if(!i.r)return 0;let n=0;if(t.td||t.k==="int"||t.lost||t.saf||t.blk||t.k==="ons"||t.fake)n=10;else if(t.k==="fg")n=6;else if(t.k==="xp")n=1;else if(t.k==="2pt")n=8;else{let s=t.yd||0;n=s>=30?8.5:s>=18?6:s>=12?3.5:1,t.k==="sack"&&(n=Math.max(n,5.5)),t.dn===4&&(n+=4),t.dn===3&&(n+=1),t.x>85&&(n+=1.5),(t.k==="ko"||t.k==="punt")&&(n=(t.ret||0)>30?6:.5),t.k==="inc"&&t.d&&(n+=1)}return J.q>=4&&Math.abs(J.sc[0]-J.sc[1])<=8&&(n+=J.clk<150?6:2.5),n},w1=i=>{if(!On||!i.r)return!1;let t=M1(i);return Jt.hl==="Every play"?!0:Jt.hl==="Extended"?t>=3.4:Jt.hl==="Key"?t>=6:Jt.hl==="Dynamic"?t>=(Math.abs(J.sc[0]-J.sc[1])>16&&J.q>2?8:5.2):!1};function ia(){if(Z.live)return;let i=J.poss,t=n=>`<div class="t" style="background:${Z.t[n].c1};color:${Zr(Z.t[n].c1)}"><span>${ut(Z.t[n].ab)}${i===n&&J.mode==="play"?" \u25CF":""}</span><b>${J.sc[n]}</b></div>`,e=J.over?"Final":Rl(J.q,J.clk);Zt("#sb").innerHTML=t(1)+`<div class="c">${e}<small>${J.over?"":J.mode==="play"?`${El[J.dn]} & ${J.tg>=100-J.x-.5?"goal":Math.max(1,Math.round(J.tg))}`:J.mode==="pat"?"Try":"Kickoff"}</small><small>${J.over||J.mode!=="play"?"":J.x<=50?`${ut(Z.t[i].ab)} ${Math.max(1,Math.round(J.x))}`:`${ut(Z.t[1-i].ab)} ${Math.max(1,Math.round(100-J.x))}`}</small></div>`+t(0)}var Zi=i=>{Zt("#cap").innerHTML=i};function Ci(){let i=(t,e,n)=>`<button data-m="${t}" class="${n?"on":""}">${e}</button>`;Zt("#tl").innerHTML=J.over?"":(Z.tk||Z.wait?"":i("pause",Z.pause?"Resume":"Pause",Z.pause))+(Z.p&&!Z.p.done&&Z.p.len<1e8?i("skip","Skip play"):"")+i("sp",Jt.sp+"\xD7 speed")+(Z.lt?i("rep","Replay"):"")+i("snd","Sound: "+["off","low","full"][Jt.snd])+i("cam","Camera: "+Jt.cam)+i("hl","Highlights: "+Jt.hl)+i("simq","To end of quarter")+i("sim","Sim to end")}var S1=[["play","Calls"],["tac","Tactics"],["sh","Shouts"],["st","Stats"],["log","Log"]];function T1(){Zt("#mt").innerHTML=S1.map(([i,t])=>`<button data-m="tab:${i}" class="${Z.tab===i?"on":""}">${t}</button>`).join("")}var na=(i,t,e)=>`<div class="ch">${t.map(n=>`<button data-m="${i}:${n}" class="${n===e?"on":""}">${n}</button>`).join("")}</div>`;function Te(){T1(),ia(),Ci();let i=Zt("#mb");if(Z.tk)return i.innerHTML=P1();if(J.over&&!Z.live&&Z.fin)return i.innerHTML=k1();let t=Z.tab,e=We.T[re?$e.a:$e.h],n=e.tac,s="";if(t==="play"){let a=Z.wait;if(s=a&&a.k==="aud"?"":`<div class="ctl"><button data-m="co"><span>Offense</span>${Jt.co?"I call plays":"Coordinator"}</button><button data-m="cd"><span>Defense</span>${Jt.cd?"I call plays":"Coordinator"}</button></div>`,!a)s+=`<p class="dim">${Jt.co||Jt.cd?"Your next call comes up when it's your turn.":"Your coordinators are calling the game from your tactics. Switch either side above to call plays yourself."}</p>`+A1();else if(a.k==="rev"){let o=a.rv;s=`<h2>Challenge it?</h2><p>${{inc:"Ruled incomplete.",catch:"Ruled a catch.",fum:"Ruled a fumble.",spot:"Ruled short of the first down."}[o.k]} ${o.v>.72?"The replay looks clear. They got it wrong.":o.v>.5?"It's close. There's a real chance.":o.v>.3?"Hard to tell. You'd need some luck.":"The call looks right."}</p><p class="dim sm">You have ${J.to[re]} timeout${J.to[re]===1?"":"s"}. Lose the challenge and you lose one.</p><div class="row wrap"><button class="b" data-m="rv:1">Challenge</button><button class="b s" data-m="rv:0">Let it go</button>${Z.lt?'<button class="b s" data-m="rep">Watch replay</button>':""}</div>`}else if(a.k==="ko")s+=`<h2>Your kickoff</h2><p>You're behind and time is short. An onside kick comes off about ${We.y>=2018?"1 time in 11":"1 time in 5"} when they expect it. A miss gives them a short field.</p><div class="row wrap"><button class="b" data-m="kk:0">Kick it deep</button><button class="b s" data-m="kk:1">Onside kick</button></div>`;else if(a.k==="aud")s+=R1(a);else if(a.k==="def"){let o=Z.D;s+=`<h2>${El[J.dn]} & ${Math.round(J.tg)||1}: defense</h2><p class="dim sm">They're in ${un[J.play(1-re,a.oc.p).f].per} personnel.</p><h3>Front</h3>${na("dfr",Object.keys(Ys),o.front)}<h3 style="margin-top:12px">Coverage</h3>${na("dcv",Yd,o.cov)}<h3 style="margin-top:12px">Blitz</h3>${na("dbl",jd,o.blitz)}<h3 style="margin-top:12px">Corners</h3>${na("dpr",["Off","Mixed","Press"],o.press<.2?"Off":o.press>.6?"Press":"Mixed")}<div class="row" style="margin-top:16px"><button class="b g" style="flex:1" data-m="dgo">Run this defense</button><button class="b s" data-m="dco">Coordinator</button></div>`}else{let o=J.dn===4&&J.mode==="play",c=J.mode==="pat";s+=`<div class="row sp" style="margin-bottom:9px"><h2>${c?"After the touchdown":`${El[J.dn]} & ${Math.round(J.tg)||1} at ${x1(J.x,J.poss)}`}</h2><button class="b s" data-m="flip">Flip${Z.flip?" \u2713":""}</button></div>`,o&&(s+=`<div class="row" style="margin-bottom:11px"><button class="b s" data-m="go:punt">Punt</button><button class="b s" data-m="go:fg">Field goal (${Math.round(117-J.x)})</button><button class="b s" data-m="fake">Fake it</button></div>`),o&&Z.fake&&(s+=`<div class="ch" style="margin-bottom:11px">${[["fpr","Fake punt, run"],["fpp","Fake punt, throw"],["ffr","Fake field goal, run"],["ffp","Fake field goal, throw"]].map(([f,m])=>`<button data-m="go:${f}">${m}</button>`).join("")}</div>`);let l=(J.q===2||J.q===4)&&J.clk<=150&&!c,h=J.q===4&&J.sc[re]>J.sc[1-re]&&J.clk<150&&!c;l&&(J.runClk||h)&&(s+=`<div class="row wrap" style="margin-bottom:11px">${J.runClk?`<button class="b s" data-m="tout" ${J.to[re]?"":"disabled"}>Timeout (${J.to[re]})</button>${J.dn<4?'<button class="b s" data-m="go:spike">Spike it</button>':""}`:""}${h&&J.dn<4?'<button class="b s" data-m="go:kneel">Take a knee</button>':""}${J.runClk?'<span class="dim sm">The clock is running.</span>':""}</div>`),c&&(s+='<div class="row" style="margin-bottom:11px"><button class="b" data-m="go:xp">Kick</button><span class="dim">or pick a play to go for two</span></div>'),s+=`<div class="ch hs">${["Suggested","Yours","Run","Quick","Short","Medium","Deep","Play action","Screen"].map(f=>`<button data-m="f:${f}" class="${Z.f===f?"on":""}">${f}</button>`).join("")}</div>`;let u=f=>Z.f==="Run"?f.k==="run":Z.f==="Play action"?f.pa:Z.f==="Suggested"?a.sg.includes(Ss[f.n]):f.t===Z.f.toLowerCase()&&!f.pa||Z.f==="Deep"&&f.t==="hail";s+=`<div class="pg">${Z.f==="Yours"?(n.book||[]).map((f,m)=>`<button data-m="call:${1e3+m}">${ta(f,Z.flip)}${ut(f.n)}<br><span class="dim sm">Drilled ${Math.round(f.fm??25)}%</span></button>`).join("")||'<p class="dim">Design plays under Tactics, then Playbook.</p>':qn.filter(u).map(f=>`<button data-m="call:${Ss[f.n]}">${ta(f,Z.flip)}${f.n}<br><span class="dim sm">${f.f}</span></button>`).join("")}</div>`}Jt.co&&!(a&&["rev","aud"].includes(a.k))&&(s+=`<div class="row wrap" style="margin-top:14px"><button class="b s" data-m="au">Audibles: ${Jt.au?"on":"off"}</button>${J.osOK(re)||J.sc[re]<=J.sc[1-re]?`<button class="b s" data-m="ons">Onside next kickoff: ${Z.ons?"yes":"no"}</button>`:""}</div>`)}else if(t==="tac"){let a=(o,c,l,h)=>`<label class="sm" for="r${o}">${c}</label><input id="r${o}" type="range" min="0" max="100" value="${n[o]}" data-s="${o}"><div class="row sp dim sm" style="margin:-4px 0 10px"><span>${l}</span><span>${h}</span></div>`;s=`<h3>Offense</h3>${na("os",Object.keys(fn),n.os)}<div style="height:12px"></div>${a("ps","Run or pass","Run","Pass")}${a("dp","Passing depth","Short","Deep")}${a("tp","Tempo","Milk the clock","Hurry up")}${a("ag","Fourth downs","Kick","Go for it")}<h3>Defense</h3><div class="ch" style="margin-bottom:12px">${[["dbl","Double top receiver"],["shadow","Shadow him"],["spy","Spy the QB"]].map(([o,c])=>`<button data-m="opp:${o}" class="${n.opp&&n.opp[o]?"on":""}">${c}</button>`).join("")}</div>${na("ds",Object.keys(zn),n.ds)}<div style="height:12px"></div>${a("man","Coverage","Zone","Man")}${a("bl","Blitz","Rarely","Often")}${a("pr","Corners","Off","Press")}`}else if(t==="sh"){let a=J.shT[re];s=`<p class="dim">Shouts lift or hurt your team for about 14 plays. The same one works less each time.</p>${a>0?`<p class="${J.shout[re]>0?"good":"bad"}">${J.shout[re]>1?"The team responded well.":J.shout[re]>0?"A small lift.":"That didn't land."} ${a} plays left.</p>`:""}<div class="pg" style="grid-template-columns:1fr 1fr">${["Encourage","Demand more","Praise","Calm down","Fire up","Focus","Berate"].map(o=>`<button data-m="sh:${o}" style="padding:15px 12px;font-size:15px" ${a>8?"disabled":""}>${o}</button>`).join("")}</div>`}else t==="st"?s=Z.live&&i._k==="st"?i.innerHTML:pp():s=Z.log.slice(-90).reverse().map(a=>`<div class="lg ${a.b?"k":""}"><span class="dim sm">${a.c}</span> ${a.t}</div>`).join("");let r=i._k===t?i.scrollTop:0;i.innerHTML=s,i._k=t,i.scrollTop=Z.wait&&t==="play"?0:r}var A1=()=>Z.log.slice(-7).reverse().map(i=>`<div class="lg ${i.b?"k":""}"><span class="dim sm">${i.c}</span> ${i.t}</div>`).join("");function pp(){let i=J.ts,t=(s,r)=>`<div class="cmp"><b>${r(i[1],1)}</b><span class="dim">${s}</span><b>${r(i[0],0)}</b></div>`,e=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,n=t("Total yards",s=>Math.round(s.yd))+t("Passing",s=>Math.round(s.py))+t("Rushing",s=>Math.round(s.ry))+t("First downs",s=>s.fd)+t("Third downs",s=>s.td3.join("/"))+t("Turnovers",s=>s.to)+t("Sacks allowed",s=>s.sk)+t("Penalties",s=>s.pen)+t("Possession",s=>e(s.top));for(let s of[re,1-re]){let r=We.T[s?$e.a:$e.h],a=new Map(r.pl.map(l=>[l.id,l])),o=[...J.st[s]].map(([l,h])=>[a.get(l),h]).filter(l=>l[0]),c=(l,h,d)=>o.filter(u=>u[1][z[l]]>0).sort((u,f)=>f[1][z[l]]-u[1][z[l]]).slice(0,d).map(([u,f])=>`<div class="li" style="min-height:0;padding:6px 0"><span class="g">${oo(u)}</span><span class="sm">${h(f)}</span><b class="ov ${f[z.rt]>=7.5?"good":f[z.rt]<5.3?"bad":""}">${Math.max(3,Math.min(10,f[z.rt])).toFixed(1)}</b></div>`).join("");n+=`<h3 style="margin:16px 0 4px">${yi(s)}</h3>`+c("pa",l=>`${l[z.pc]}/${l[z.pa]}, ${Math.round(l[z.py])} yds, ${l[z.ptd]} TD, ${l[z.pi]} INT`,1)+c("ra",l=>`${l[z.ra]} for ${Math.round(l[z.ry])}${l[z.rtd]?`, ${l[z.rtd]} TD`:""}`,2)+c("rey",l=>`${l[z.rc]} for ${Math.round(l[z.rey])}${l[z.retd]?`, ${l[z.retd]} TD`:""}`,4)+c("tk",l=>`${l[z.tk]} tackles${l[z.sck]?`, ${l[z.sck]} sacks`:""}${l[z.int]?`, ${l[z.int]} INT`:""}`,4)}return n}var E1=i=>Ys[i].filter(t=>t!=="CB"&&t!=="S").length;function dp(i){let t=J.play(re,i.p),e=J.aiDef(t.f),n=J.off(re,t.f)[0],s=n?dn(n).awr:70,r=Math.max(.06,.3-(s-60)*.006),a=["Cover 2","Cover 4","2-Man","Tampa 2"].includes(e.cov),o=Math.random,c={two:o()<r?!a:a,bl:e.blitz!=="None"?o()<.8-r*.5:o()<r*.55,box:E1(e.front)+(o()<r*.4?1:0),pr:e.press>.6,qb:n};return{k:"aud",oc:i,dc:e,rd:c,pl:t}}function Ad(i){let t=J.rng.s;try{let e=i.pl,n=J.off(re,e.f),s=J.def(1-re,i.dc.front),r=da({off:n,def:s,play:{...e,flip:i.oc.flip},dc:i.dc,x0:J.x,by:J.by,rng:J.rng,ot:{},eff:()=>({}),om:0,dm:0,env:{},down:J.dn,togo:J.tg}),a=[r.tape.T[0],r.tape.T[0]],o=[r.tape.B[0],r.tape.B[0]];J.rng.s=t,Pl({T:a,B:o,players:r.tape.players},!!On&&Jt.hl!=="2D only"&&Jt.hl!=="Commentary",{i:re,q:J.q,los:J.x,fd:J.x+J.tg},null,1),Z.p.len=1e9,Zi(`At the line. ${ut(e.n)}`),Ci()}catch(e){J.rng.s=t,console.warn(e)}}function R1(i){let t=i.rd,e=i.pl,n=t.bl?"They look ready to blitz. A quick throw or a screen gets it out in time.":t.box>=8?"The box is loaded. Throwing should be easier than running.":t.box<=6?"The box is light. That's an invitation to run.":t.two?"Two deep safeties take away the long ball. Work underneath or run.":"One safety deep. The outside and the seams can be there.",s=qn.map((r,a)=>[r,a]).filter(([r,a])=>r.f===e.f&&a!==i.oc.p&&r.n!=="Hail Mary");return`<h2>At the line: ${ut(e.n)}</h2><div class="row" style="margin:10px 0"><button class="b g" style="flex:1" data-m="snap">Snap it</button><button class="b s" data-m="aflip">Flip${i.oc.flip?" \u2713":""}</button><button class="b s" data-m="aback">Back</button></div><div class="card" style="margin:9px 0"><div class="at"><div><span>In the box</span><b>${t.box}</b></div><div><span>Deep safeties</span><b>${t.two?"Two":"One"}</b></div><div><span>Blitz</span><b class="${t.bl?"bad":""}">${t.bl?"Showing it":"No sign"}</b></div><div><span>Corners</span><b>${t.pr?"Up close":"Playing off"}</b></div></div><p class="sm" style="margin:9px 0 0">${n} <span class="dim">They can disguise it${t.qb?`, and ${ut(t.qb.n.split(" ").slice(1).join(" "))} doesn't always read it right`:""}.</span></p></div><h3 style="margin-bottom:7px">Change the play</h3><div class="pg">${s.map(([r,a])=>`<button data-m="aud:${a}">${ta(r,i.oc.flip)}${r.n}</button>`).join("")}</div>`}var mp={pre:[["Let's set the tone early.",.8],["No pressure. Go enjoy it.",.5],["I expect a win today.",.4,1],["Trust the game plan.",.6]],up:[["Great half. Keep your foot down.",1],["Don't get complacent.",.7],["It isn't over. Focus.",.5],["We can do much better.",-.5,1]],down:[["We're still in this.",.9],["I believe in you.",.7],["That wasn't good enough.",.3,1],["You've let everyone down.",-.9,1]],win:[["Outstanding. Enjoy this one.",1],["Good win. Back to work Monday.",.6],["We got away with one.",-.4]],lose:[["Heads up. We go again.",.8],["That's on me.",.7],["That was unacceptable.",-.6,1]]};function Pd(i){Z.tk=i,Z.p=Z.p||null,Te(),i==="full"&&Zi(`Final: ${yi(1)} ${J.sc[1]}, ${yi(0)} ${J.sc[0]}`),i==="pre"&&(Zi(`${ut(J.wx==="Dome"?"Indoors":J.wx)}${J.wx==="Wind"?`, ${Math.round(J.wind)} mph`:""}. ${yi(1)} at ${yi(0)}.`),C1())}function C1(){let i=qn[Ss["Inside zone"]],t=J.off(J.poss,i.f),e=J.def(1-J.poss,"Nickel"),n=[],s=new Uint8Array(22);s.fill(8);let r=new Int16Array(44);for(let o=0;o<22;o++)r[o*2]=(o<11?44:56)*100,r[o*2+1]=(8+o%11*3.7)*100;n.push([r,s],[r,s]);let a={T:n,B:[[50,26.6,.15,-1],[50,26.6,.15,-1]],players:[...t,...e]};Pl(a,!!On,{los:null,fd:null},null,1),Z.p.len=1e9}var P1=()=>{let i=Z.tk,t=J.sc[re]-J.sc[1-re],e=i==="pre"?"pre":i==="half"?t>=0?"up":"down":t>0?"win":"lose";return`<h2>${i==="pre"?"Before kickoff":i==="half"?"Half-time team talk":"Full-time team talk"}</h2><p class="dim">What do you tell the players?</p>${mp[e].map((n,s)=>`<button class="li" data-m="talk:${e}:${s}"><span class="g"><b>\u201C${n[0]}\u201D</b></span></button>`).join("")}`},k1=()=>{let i=J.best(),t=i&&We.P.get(i[1]),e=J.sc[re]-J.sc[1-re];return`<h1>${e>0?"You win":e<0?"You lose":"Tie game"}, ${Math.max(...J.sc)}-${Math.min(...J.sc)}</h1><p class="dim">Player of the match: ${oo(t)}.</p><button class="b w" data-m="done" style="margin-bottom:14px">Continue</button>${pp()}`};function Pl(i,t,e,n,s,r){let a=e.i??J.poss,o=e.q??J.q,l={dir:a===0==(o%2===1)?1:-1,offHome:a===0,los:e.los,fd:e.fd,td:e.td,big:e.big,home:Z.t[0],away:Z.t[1]};t&&On.load(i,l),Z.p={tape:i,d3:t,o:l,time:0,len:(i.T.length-1)/10,rate:s,end:n,hold:r}}function dr(){if(!J||Z.tk)return;if(J.over){D1();return}if(J.half&&Z.hq!==J.q){Z.hq=J.q,Pd("half");return}b1();let i=J.need();Z.wait=null;let t=i.i===re;if(i.k==="ko"&&t){let e=J.sc[re]-J.sc[1-re];if(Z.ons&&J.osOK(re))return Z.ons=0,Ki({go:"onside"});if(J.q===4&&e<0&&e>=-17&&J.clk<240&&J.osOK(re)){Z.wait={k:"ko"},Z.tab="play",Te();return}}if(Jt.co&&t&&(i.k==="play"||i.k==="4th"||i.k==="pat")){let e=new Set,n=J.rng.s;for(let s=0;s<30&&e.size<8;s++){let r=J.aiOff().p;r<1e3&&e.add(r)}J.rng.s=n,Z.fake=0,Z.wait={k:"off",sg:[...e]},Z.tab="play",Te();return}if(Jt.cd&&!t&&i.k==="play"){let e=J.aiOff(),n=J.aiDef(J.play(1-re,e.p).f);Z.D={...n},Z.wait={k:"def",oc:e},Z.tab="play",Te();return}Ki()}function Ki(i,t){Z.wait=null;let e={i:J.poss,q:J.q,x:J.x,tg:J.tg,m:J.mode,c:Rl(J.q,Math.max(0,J.clk))},n=J.step(i,t),s=n.log,r=sa(s),a=s.td||s.k==="int"||s.lost||s.k==="fg"&&s.good||s.saf,o={t:r,c:e.c,b:a};Z.live=1;let c=()=>{Z.live=0,Z.log.push(o),Zi(r),Rd(s,e.i);let l=J.rv;if(l){if(!l.auto&&l.side===re&&J.canCh(re)&&!Z.quick){Z.wait={k:"rev",rv:l},Z.tab="play",ia(),Te(),Ci();return}let h=J.settle();if(h){let d=sa(h);Z.log.push({t:d,c:e.c,b:1}),Zi(r+". "+d),h.up&&Rd(h,e.i)}}ia(),Ci(),(Z.tab!=="tac"&&Z.tab!=="play"||Z.tab==="play")&&Te(),clearTimeout(Z.to),Z.to=setTimeout(Cd,Z.quick?0:(s.td||s.k==="int"?1900:900)/Jt.sp)};if(n.r?.tape&&Jt.hl!=="Commentary"){let l=w1(n),h=e.m==="play"&&!["ko","punt","fg","xp","ons"].includes(s.k);s.pl?Zi(h?`${El[s.dn]} & ${s.tg||1}. ${ut(s.pl)}`:""):Zi(s.k==="fg"?`${s.d}-yard field goal`:s.k==="punt"?"Punt":s.k==="ko"?"Kickoff":s.k==="ons"?"Onside kick":"");let d={i:e.i,q:e.q,los:s.k==="ko"?null:s.k==="ons"?We.y<2011?30:35:s.k==="xp"?null:e.x,fd:h?e.x+e.tg:null};if((s.k==="ko"||s.k==="ons")&&(d.i=s.i),s.k==="ons"&&(d.fd=null),s.td&&n.r.car){let u=n.r.tape.players.findIndex(f=>f&&f.id===n.r.car.id);u>=0&&(d.td=u)}d.big=a,Z.lt={tape:n.r.tape,m:d,t:r},Pl(n.r.tape,l,d,c,(l?1:2.6)*Jt.sp,l?s.td?2.6:.5:.05),I1()}else Z.p&&(Z.p.done=1),c()}var I1=()=>{Ci(),L1(),Z.tab==="play"&&!Z.wait&&Zt("#mb").innerHTML&&Te()},L1=()=>{};function Cd(){if(Z.pause){Z.pend=1;return}dr()}function D1(){Z.fin?Te():(Z.fin=1,Pd("full"))}function N1(i){if(clearTimeout(Z.to),Z.p){let t=Z.p.end;Z.p.end=null,Z.p.done=1,Z.live&&t&&(t(),clearTimeout(Z.to))}for(Z.wait=null,J.rv&&J.settle(),J.hold=0,J.man=[0,0],Z.tk=Z.tk==="pre"?null:Z.tk;!J.over&&!i();){let t=Rl(J.q,Math.max(0,J.clk)),e=J.step(),n=e.log;Z.log.push({t:sa(n),c:t,b:n.td||n.k==="int"}),e.rev&&Z.log.push({t:sa(e.rev),c:t,b:1})}J.hold=1,J.man[re]=Jt.co?1:0}document.addEventListener("visibilitychange",()=>ee.pause(document.hidden));document.addEventListener("click",i=>{ee.wake();let t=i.target.closest("[data-m]");if(!t||t.disabled)return;let[e,n,s]=t.dataset.m.split(":");if(e==="pdone")return Z.pd();let r=We.T[re?$e.a:$e.h];if(e==="tab")Z.tab=n,Te();else if(e==="pause")Z.pause=!Z.pause,Ci(),!Z.pause&&Z.pend&&(Z.pend=0,dr());else if(e==="skip")Z.p&&!Z.p.done&&(Z.p.time=Z.p.len+9);else if(e==="sp")Jt.sp=Jt.sp===1?2:Jt.sp===2?4:Jt.sp===4?.5:1,Z.p&&Z.p.len<1e8&&(Z.p.rate=(Z.p.d3?1:2.6)*Jt.sp),ea(),Ci();else if(e==="cam"){let a=["TV","Skycam","All-22","Sideline","End zone"];Jt.cam=a[(a.indexOf(Jt.cam)+1)%a.length],On&&(On.mode=Jt.cam),ea(),Ci()}else if(e==="hl"){let a=["Dynamic","Every play","Extended","Key","2D only","Commentary"];Jt.hl=a[(a.indexOf(Jt.hl)+1)%a.length],ea(),Ci()}else if(e==="snd")Jt.snd=(Jt.snd+1)%3,ee.set([0,.45,1][Jt.snd]),ea(),Ci();else if(e==="au")Jt.au=!Jt.au,ea(),Te();else if(e==="ons")Z.ons=!Z.ons,Z.ons&&!J.osOK(re)&&(Z.ons=0,Wt(We.y===2024?"In 2024 you can only try one when trailing in the fourth quarter.":"You can only try one when you're behind.")),Te();else if(e==="kk")Ki(n==="1"?{go:"onside"}:{go:"ko"});else if(e==="rv"){let a=n==="1"?J.settle(!0):J.rv=null;if(a){let o=sa(a);Z.log.push({t:o,c:Rl(J.q,Math.max(0,J.clk)),b:1}),Zi(o),Rd(a,a.i)}Z.wait=null,ia(),Te(),clearTimeout(Z.to),Z.to=setTimeout(Cd,a?1900/Jt.sp:250)}else if(e==="fake")Z.fake=!Z.fake,Te();else if(e==="tout")J.timeout(re)&&(ee.whistle(1),Wt("Timeout."),ia(),Te());else if(e==="snap"){let a=Z.wait;Ki(a.oc,a.dc)}else if(e==="aflip")Z.wait.oc.flip=!Z.wait.oc.flip,Ad(Z.wait),Te();else if(e==="aback")Z.wait=null,Z.p&&(Z.p.done=1),dr();else if(e==="aud"){let a=Z.wait,o={p:+n,flip:a.oc.flip},c=J.play(re,o.p),l=Math.random()<.3,h=dp(o);l?Wt("The defense checks to something new."):(h.dc=a.dc,h.rd=a.rd),Z.wait=h,Ad(h),Te()}else if(e==="rep"){if(Z.lt){clearTimeout(Z.to);let a=Z.p&&!Z.p.done&&Z.p.len<1e8?Z.p.end:null;Pl(Z.lt.tape,!!On,Z.lt.m,()=>{Zi(Z.lt.t),a?a():!Z.wait&&!Z.tk&&(Z.to=setTimeout(Cd,500))},.6,.3),Zi("Replay"),Ci()}}else if(e==="sim"||e==="simq"){let a=J.q;if(N1(e==="sim"?()=>!1:()=>J.q!==a||J.half),Z.tk&&!J.over)return Te();Z.hq=J.half?void 0:Z.hq,dr(),ia()}else if(e==="co"||e==="cd")Jt[e]=!Jt[e],J.man[re]=Jt.co?1:0,ea(),Z.wait&&Z.wait.k!=="rev"&&(Z.wait=null,dr()),Te();else if(e==="flip")Z.flip=!Z.flip,Te();else if(e==="f")Z.f=n,Te();else if(e==="call"){let a={p:+n,flip:Z.flip};Jt.au&&(J.mode==="play"||J.mode==="pat")?(Z.wait=J.mode==="pat"?null:dp(a),Z.wait?(Ad(Z.wait),Te(),Zt("#mb").scrollTop=0):Ki(a)):Ki(a)}else if(e==="go")Ki(n==="xp"?{go:"xp"}:{go:n});else if(e==="dfr")Z.D.front=n,Te();else if(e==="dcv")Z.D.cov=n,Te();else if(e==="dbl")Z.D.blitz=n,Te();else if(e==="dpr")Z.D.press={Off:0,Mixed:.4,Press:.9}[n],Te();else if(e==="dgo")Ki(Z.wait.oc,{...Z.D});else if(e==="dco")Ki(Z.wait.oc);else if(e==="os")r.tac.os=n,r.tac.ps=fn[n].ps,r.tac.dp=fn[n].dp,r.tac.gun=fn[n].f.Spread>1?70:35,Te();else if(e==="ds")r.tac.ds=n,r.tac.man=zn[n].man,r.tac.bl=zn[n].bl||24,Te();else if(e==="opp")r.tac.opp={...r.tac.opp||{}},r.tac.opp[n]=!r.tac.opp[n],Te();else if(e==="sh"){let a=J.doShout(re,n);Wt(a>1?"The team responds.":a>0?"A small lift.":"That didn't land well."),Te()}else if(e==="talk"){let a=mp[n][+s],o=We.teamTalk({f:a[1],h:a[2]},J);Wt(`${o.g} players react well${o.b?`, ${o.b} badly`:""}.`),Z.tk!=="full"&&(J.mod[re]=Math.max(-3,Math.min(3.5,J.mod[re]+o.v*.7))),Z.tk=null,J.over?Te():(Te(),dr())}else if(e==="done"){let a=J,o=$e;v1(),up(a,o),J=null}});document.addEventListener("input",i=>{let t=i.target.dataset?.s;t&&J&&Zt("#m").classList.contains("on")&&(We.T[re?$e.a:$e.h].tac[t]=+i.target.value)});var F1=()=>({G:J,V:Z,opt:Jt,view:On,next:dr,run:Ki});function kd(i,t){We=i;let e=We.hum[0],n=We.T[e],s=di[n.ab],r=We.champs.at(-1),a={k:n.ab,n:We.name(e),c1:s[2],c2:s[3],ab:We.ab(e)},o=Zt("#m");o.innerHTML=`<div class="party"><canvas id="c3"></canvas><div class="pt"><h1>World champions</h1><p>${ut(We.name(e,1))}, ${r[0]}. You won it ${r[3]}-${r[4]}.</p><button class="b" data-m="pdone">Lift the trophy</button></div></div>`,o.classList.add("on"),J=null,Z.p=null,ee.open(0,[0,.45,1][Jt.snd]),ee.bed(.4,.4);let c=null,l=0,h=performance.now(),d=1,u=()=>{d&&(ee.cheer(1.1),setTimeout(u,3800))};setTimeout(u,200);try{c=new lr(Zt("#c3")),c.setup({home:a,away:a,night:1,wx:"Clear",dome:0,y:We.y}),c.party({home:a});let f=[...n.pl].filter(x=>!x.ps&&!x.ir).sort((x,_)=>_.o-x.o).slice(0,22),m=new Int16Array(44),b=new Uint8Array(22).fill(7);for(let x=0;x<22;x++){let _=x<9?2.3:4.2,T=(x<9?x/9:(x-9)/13)*6.283;m[x*2]=(50+Math.cos(T)*_)*100,m[x*2+1]=(26.665+Math.sin(T)*_)*100}c.load({T:[[m,b],[m,b]],B:[[50,26.6,0,-1],[50,26.6,0,-1]],players:f},{dir:1,offHome:!0,all:1,los:null,fd:null}),c.los.visible=c.fdl.visible=!1;for(let x of c.rig)x.hd=0;for(let x=0;x<22;x++)c.rig[x].hd=Math.atan2(-(m[x*2]/100-50),-(m[x*2+1]/100-26.665));let g=x=>{if(!d)return;l=requestAnimationFrame(g);let _=Math.min(.05,(x-h)/1e3);h=x,c.frame(c.wall||0,_)},p=c.frame.bind(c);c.frame=(x,_)=>{c.o2.cl=(c.o2.cl||0)+_,p(0,_)},l=requestAnimationFrame(g)}catch(f){console.warn(f)}Z.pd=()=>{d=0,cancelAnimationFrame(l),c?.dispose(),ee.close(),o.classList.remove("on"),o.innerHTML="",t&&t()}}var ni=null;async function O1(i){if(ni&&ni.y===i)return ni;if(!me.h["g"+i])return ni=null;let[t,e]=[await _o("g"+i),await Ce(i)],n=[];t.i.forEach(o=>{let c=0;o.forEach(l=>{c+=l,n.push([c,new Float32Array(_i.length)])})}),t.c.forEach((o,c)=>{let l=0;for(let h=0;h<o.length;h+=2)l+=o[h],n[l][1][c+1]=o[h+1]*(c===14||c===15?.5:1)});let s=e.t,r=new Map,a=0;return t.g.forEach((o,c)=>{let l={w:o[0],a:s[o[1]],h:s[o[2]],as:o[3],hs:o[4],ot:o[5],ts:[o[7],o[6]]};l.A=n.slice(a,a+=t.i[c*2].length),l.H=n.slice(a,a+=t.i[c*2+1].length);for(let h of[l.A,l.H]){let d=u=>h.reduce((f,m)=>f+m[1][u],0);if(d(z.tg)<d(z.rc)){let u=d(z.pa)/Math.max(1,d(z.pc));for(let f of h)f[1][z.tg]=Math.round(f[1][z.rc]*u)}}r.set(l.w+l.a+"@"+l.h,l)}),ni={y:i,ix:r,ab:s,o:t.o,q:t.q,sd:t.sd,mx:Math.max(...t.g.map(o=>o[0]))}}var Ld=new Set(["QB","RB","FB","WR","TE","OT","OG","C","K"]),Dd=["OT","OG","C"],B1={QB:.27,RB:.035,FB:.01,WR:.055,TE:.04,OT:.045,OG:.035,C:.035,EDGE:.055,DT:.045,LB:.04,CB:.05,S:.04,K:.04,P:.02},ra={QB:1,RB:1,FB:1,WR:3,TE:1,OT:2,OG:2,C:1,EDGE:2,DT:2,LB:3,CB:3,S:2,K:1,P:1},kl=i=>i[z.pa]*2+i[z.py]*.05+i[z.ra]*1.2+i[z.ry]*.1+i[z.tg]+i[z.rey]*.1+i[z.tk]+i[z.sck]*3+i[z.int]*3+i[z.pd]+i[z.fga]+i[z.pn],U1=(i,t)=>{let e=6;return i==="QB"?e=t[z.pa]<5?6:5.9+((t[z.py]+20*t[z.ptd]-45*t[z.pi]-6*t[z.sk])/(t[z.pa]+t[z.sk])-5.6)*.42*Math.min(1,t[z.pa]/22)+t[z.ptd]*.12+t[z.ry]/50+t[z.rtd]*.4:["RB","FB","WR","TE"].includes(i)?e=5.6+(t[z.ry]+t[z.rey])/46+(t[z.rtd]+t[z.retd])*.55-t[z.fum]*.7:i==="K"?e=6+t[z.fgm]*.4-(t[z.fga]-t[z.fgm])*.8-(t[z.xpa]-t[z.xpm])*.5:i==="P"?e=t[z.pn]?6+(t[z.pny]/t[z.pn]-44)*.08:6:e=5.7+t[z.tk]*.11+t[z.sck]*.85+t[z.int]*1.05+t[z.pd]*.3+t[z.ff]*.6,at(e,3,10)},z1=(i,t,e)=>{let n=at,s=0,r=1,a=0;if(i==="QB"){if(t[z.pa]<8||e(z.pa)<8)return null;let o=c=>(c(z.py)-27*c(z.pi))/c(z.pa);s=n((o(c=>t[c])-o(e))*2.6,-9,10),a=n((t[z.ptd]-e(z.ptd))*6,-14,20)}else if(i==="RB"||i==="FB")r=n(Math.pow((t[z.ra]+3)/(e(z.ra)+3),.8),.45,1.9),s=n(((t[z.ry]+16)/(t[z.ra]+4)-(e(z.ry)+16)/(e(z.ra)+4))*2.4,-6,7),a=n((t[z.rtd]-e(z.rtd))*13,-14,22);else if(i==="WR"||i==="TE")r=n(Math.pow((t[z.rc]+1.2)/(e(z.rc)+1.2),1.1),.4,2.4),s=n(Math.log((t[z.rey]+22)/(e(z.rey)+22))*5.5,-6,7),a=n((t[z.retd]-e(z.retd))*13,-10,22);else if(["EDGE","DT","LB"].includes(i))a=n(20*Math.log((t[z.sck]+.4)/(e(z.sck)+.4))*.9,-14,24);else if(i==="CB"||i==="S")a=n(20*Math.log((t[z.int]+.4)/(e(z.int)+.4))*.8,-10,22);else return null;return{a:s,u:r,t:a}},$1=(i,t,e)=>{if(!i.by){i.by=new Map,i.fm=new Map;for(let o of i.ix.values())for(let c of[o.A,o.H])for(let[l,h]of c)(i.by.get(l)||i.by.set(l,[]).get(l)).push([o.w,h])}let n=t.id+t.pos;if(i.fm.has(n))return i.fm.get(n);let s=i.by.get(t.id)||[],r=s.filter(o=>o[0]<=e),a={};if(r.length>=3){let o=u=>r.reduce((f,m)=>f+m[1][u],0)/r.length,c=0,l=0,h=0,d=0;for(let[u,f]of s){let m=z1(t.pos,f,o);m&&(a[u]=m,u<=e&&(c++,l+=m.a,h+=m.u,d+=m.t))}if(c)for(let u in a)a[u].a-=l/c,a[u].u/=h/c,a[u].t-=d/c}return i.fm.set(n,a),a},G1={formFor(i,t){if(!this.hm()||this.rfm===0||!ni||ni.y!==this.y)return null;let e=new Map;for(let n of t)for(let s of this.T[n].pl){let r=$1(ni,s,this.nw)[i];r&&(r.a||r.t||r.u!==1)&&e.set(s.id,r)}return e.size?e:null},async realLoad(){return this.hm()?O1(this.y):null},tieR(){if(!this.hm()||!ni||ni.y!==this.y||!ni.sd)return null;let i=this.T.map(()=>99);return ni.sd.forEach((t,e)=>{let n=this.T.findIndex(s=>s.ab===ni.ab[e]);n>=0&&t&&(i[n]=t)}),i},async realWeek(){let i=await this.realLoad(),t=this.T.length;if(!i){for(let s=0;s<t;s++)if(!this.human(s)){delete this.T[s].tac.depth.QB;for(let r of this.T[s].pl)r.ri&&(r.ri=0,r.inj=0)}return}let e=this.wk,n=new Map;for(let[s,r,a]of i.o){let o=a===i.mx&&i.mx<this.nw&&a-r>=2?this.nw:a;r<=e&&e<=o&&n.set(s,o-e+1)}for(let s=0;s<t;s++)if(!this.human(s))for(let r of this.T[s].pl){let a=n.get(r.id);a?a>r.inj&&(r.inj=a,r.ri=1,r.injN="Out"):r.ri&&(r.ri=0,r.inj=0)}await this.cover();for(let[s,r,a]of i.q){if(s!==e)continue;let o=this.T.findIndex(d=>d.ab===i.ab[r]);if(o<0||this.human(o))continue;let c=this.T[o],l=this.P.get(a),h=c.pl.filter(d=>d.pos==="QB"&&ci(d)&&d.tdy===this.y).sort((d,u)=>u.o-d.o)[0];h&&(!l||l.t!==o||h.o>l.o)?c.tac.depth.QB=[h.id]:l&&l.t===o&&(l.ps=0,c.tac.depth.QB=[a])}},async cover(){let i=await Ce(this.y);this.T.forEach((t,e)=>{if(!this.human(e))for(let n in ra){if(n==="FB")continue;let s=ra[n]-t.pl.filter(r=>r.pos===n&&ci(r)).length;for(;s-- >0;){let r=t.pl.filter(a=>a.pos===n&&!a.inj&&!a.ir&&a.ps).sort((a,o)=>o.o-a.o)[0];if(r){r.ps=0;continue}r=this.FA.filter(a=>a.pos===n&&!a.inj&&(a.dst==null||a.dst<0)).sort((a,o)=>o.o-a.o)[0]||this.gen(n,50,25),this.mvTo(r,e,i)}}})},async realTeam(){let i=await Ce(this.y),t=new Map;for(let[e,n]of i.ix)t.set(e,this.ti(i,i.r[1][n]));for(let[e,n,s,r]of i.ev)e<=this.wk&&t.set(n,this.ti(i,r));return t},async realGame(i){if(!this.hm()||this.human(i.a)||this.human(i.h))return null;let t=await this.realLoad();if(!t)return null;let e=this.T[i.a].ab,n=this.T[i.h].ab,s=t.ix.get(i.w+e+"@"+n),r=0;if(!s&&i.po)for(let _ of t.ix.values())_.w>this.nw&&(_.a===e&&_.h===n||_.a===n&&_.h===e)&&(s=_,r=_.a===n);if(!s)return null;if(!s.A.length||!s.H.length){let _=r?[s.as,s.hs]:[s.hs,s.as],T=[i.a,i.h].flatMap(y=>this.T[y].pl).map(y=>[y,y.inj,y.e]),A=null,w=1e9;for(let y=0;y<10;y++){for(let[S,P,O]of T)S.inj=P,S.e=O;let v=this.mkGame(i).run(),I=Math.abs(v.sc[0]-_[0])+Math.abs(v.sc[1]-_[1]);I<w&&(w=I,A=v)}for(let[y,v]of T)y.inj=v;return A.sc=_,A.q=s.ot?5:4,A}let a=await Ce(this.y),o=this.rng,c=[i.h,i.a],l=r?[s.A,s.H]:[s.H,s.A],h=r?[s.as,s.hs]:[s.hs,s.as],d=r?[s.ts[1],s.ts[0]]:s.ts,u=d.map(_=>({pl:_[0],yd:_[1],py:_[2],ry:_[3],fd:_[4],to:_[5],sk:_[6],td3:[_[7],_[8]],pen:_[9]})),f=[0,0],m=[];(!this._rt||this._rt[0]!==this.y*100+this.wk)&&Object.defineProperty(this,"_rt",{value:[this.y*100+this.wk,await this.realTeam()],writable:!0,configurable:!0,enumerable:!1});let b=this._rt[1];for(let _ of[0,1]){let T=c[_],A=this.T[T],w=[];for(let[D,X]of l[_]){let $=this.P.get(D),K=Float32Array.from(X);if($)$.t!==T&&!($.t>=0&&this.human($.t))&&$.tdy!==this.y&&this.mvTo($,T,a);else{if($=this.fromRow(D,a),!$)continue;this.cls.some(H=>H.id===D)||($.t=-1,this.P.set(D,$),this.mvTo($,T,a))}$.ri&&($.ri=0,$.inj=0),w.push({p:$,o:$.o,pos:$.pos,s:K,no:$.t!==T||$.inj>0})}m.push(w);let y=new Set(w.map(D=>D.p)),v=A.pl.filter(D=>D.tdy===this.y&&!y.has(D)&&ci(D)&&D.o>=60&&b.get(D.id)!==T),I=(D,X,$)=>{let K=X*B1[D]*(D==="WR"||D==="CB"?[1.4,1,.6][$]||0:1);Ld.has(D)?f[_]+=K:f[1-_]-=K};for(let D of Dd){let X=[...this.P.values()].filter(B=>B.pos===D&&b.get(B.id)===T&&B.t!==T&&(B.tdy===this.y||B.t>=0&&this.human(B.t))&&!B.ri),$=A.pl.filter(B=>B.pos===D&&ci(B)),K=[...$.filter(B=>!v.includes(B)),...X],H=B=>B.map(tt=>tt.o).sort((tt,pt)=>pt-tt).slice(0,ra[D]).reduce((tt,pt)=>tt+pt,0);(X.length||v.some(B=>B.pos===D))&&I(D,H($)-H(K),0)}let S=[z.rey,z.ry].map(D=>w.reduce((X,$)=>X+$.s[D],0)),P=0,O=1,N=new Set([...w.filter(D=>D.no).map(D=>D.pos),...v.map(D=>D.pos)].filter(D=>!Dd.includes(D)));for(let D of N){let X=w.filter(H=>H.pos===D).sort((H,B)=>kl(B.s)-kl(H.s));if(!X.length)continue;let $=X.map(H=>[H.p,H.o]),K=X.filter(H=>!H.no).map(H=>H.p);for(let H of v.filter(B=>B.pos===D).sort((B,tt)=>tt.o-B.o)){let B=K.findIndex(tt=>tt.o<H.o);B<0&&(B=K.length),K.splice(B,0,H)}if(K.length<X.length)for(let H of A.pl.filter(B=>B.pos===D&&!B.inj&&!B.ir&&!K.includes(B)&&!y.has(B)).sort((B,tt)=>(B.ps||0)-(tt.ps||0)||tt.o-B.o)){if(K.length>=X.length)break;K.push(H)}if(!K.length){let H=this.FA.find(B=>B.pos===D&&!B.inj);H&&(this.mvTo(H,T,a),K.push(H))}D==="QB"&&K.sort((H,B)=>(B===$[0][0])-(H===$[0][0])||B.o-H.o),X.forEach((H,B)=>{let tt=K[B];if(!tt){B<ra[D]&&I(D,Math.min(0,50-$[B][1]),B),H.dead=1,P=1;return}let pt=tt.o-$[B][1];if(H.p=tt,H.no=0,tt===$[B][0])return;P=1,H.nw=1,B<ra[D]&&I(D,pt,B);let wt=H.s,Ot=at(1+pt*(D==="QB"?.011:.016),D==="QB"?.6:.45,1.3),V=(xt,Tt)=>{wt[xt]=Math.round(wt[xt]*Tt)},ot=xt=>{let Tt=wt[xt]*Ot;wt[xt]=xt===z.sck?Math.floor(Tt*2+o.r())/2:Math.floor(Tt+o.r())};if(D==="QB"){B===0&&(O=Ot);let xt=($[B][0].tn?.[0]||0)+($[B][0].tn?.[1]||0),Tt=(tt.tn?.[0]||0)+(tt.tn?.[1]||0),bt=at((Tt+12)/(xt+12),.25,3);V(z.ra,bt),V(z.ry,bt),pt<-6&&o.r()<-pt*.012&&wt[z.pi]++}else Ld.has(D)&&D!=="K"?(V(z.rey,Ot),V(z.ry,Ot),wt[z.rc]=Math.min(wt[z.tg],Math.round(wt[z.rc]*at(1+pt*.008,.7,1.12)))):D!=="K"&&D!=="P"&&(V(z.tk,at(1+pt*.012,.6,1.2)),ot(z.sck),ot(z.int),ot(z.pd),ot(z.ff))})}if(P){for(let H=w.length-1;H>=0;H--)w[H].dead&&w.splice(H,1);if(O!==1)for(let H of w)H.pos!=="QB"&&(H.s[z.rey]=Math.round(H.s[z.rey]*O),H.s[z.rc]=Math.min(H.s[z.tg],Math.round(H.s[z.rc]*at(1+(O-1)*.45,.75,1.1))));let D=w.filter(H=>H.s[z.pa]>0).sort((H,B)=>B.s[z.pa]-H.s[z.pa]),X=H=>w.reduce((B,tt)=>B+tt.s[H],0);if(D[0]){let H=B=>D.slice(1).reduce((tt,pt)=>tt+pt.s[B],0);D[0].s[z.py]=X(z.rey)-H(z.py),D[0].s[z.pc]=Math.max(0,X(z.rc)-H(z.pc)),D[0].s[z.pa]=Math.max(D[0].s[z.pa],D[0].s[z.pc])}let $=X(z.rey)-S[0],K=X(z.ry)-S[1];u[_].py+=$,u[_].ry+=K,u[_].yd+=$+K}}let g=[...h];for(let _ of[0,1]){let T=m[_],A=S=>{let P=T.map(N=>[N,S(N)]).filter(N=>N[1]>0),O=o.r()*P.reduce((N,D)=>N+D[1],0);for(let N of P)if((O-=N[1])<=0)return N[0];return P[0]?.[0]},w=T.filter(S=>S.pos==="K"),y=w.find(S=>S.s[z.xpm]>0)||w[0],v=T.filter(S=>S.pos==="QB").sort((S,P)=>P.s[z.pa]-S.s[z.pa])[0],I=Math.floor(Math.abs(f[_])/7+o.r());for(Math.abs(f[_])<.7&&(I=0);I-- >0;)if(f[_]<0){let S=A(P=>(P.s[z.retd]+P.s[z.rtd])*(P.nw?3:1));if(S&&h[_]>=6&&(h[_]!==7||y&&y.s[z.xpm]>0)&&h[_]!==8){let P=S.s[z.retd]>0&&(S.s[z.rtd]<=0||o.r()<.6);if(S.s[P?z.retd:z.rtd]--,P){let N=v&&v.s[z.ptd]>0?v:T.find(D=>D.s[z.ptd]>0);N&&N.s[z.ptd]--}let O=6;y&&y.s[z.xpm]>0&&h[_]>=7&&(y.s[z.xpm]--,y.s[z.xpa]--,O=7),h[_]-=O}else y&&y.s[z.fgm]>0&&h[_]>=3&&(y.s[z.fgm]--,h[_]-=3)}else{let S=A(P=>["RB","WR","TE"].includes(P.pos)?(P.s[z.rey]+P.s[z.ry]+5)*(P.nw?2:1):0);if(S){let P=o.r()<S.s[z.rey]/(S.s[z.rey]+S.s[z.ry]+1)&&v;S.s[P?z.retd:z.rtd]++,P&&(v.s[z.ptd]++,S.s[z.rc]||(S.s[z.rc]++,S.s[z.tg]++,S.s[z.rey]+=5,v.s[z.pc]++,v.s[z.pa]++,v.s[z.py]+=5)),h[_]+=6,y&&(y.s[z.xpm]++,y.s[z.xpa]++,h[_]++)}}}let p=s.ot;if(h[0]===h[1]&&(g[0]!==g[1]||i.po)){let _=o.r()<.5?0:1,T=m[_].find(A=>A.pos==="K");h[_]+=3,T&&(T.s[z.fgm]++,T.s[z.fga]++),p=1}let x=m.map((_,T)=>{let A=new Map,w=this.T[c[T]],y={};for(let v of[..._].sort((I,S)=>kl(S.s)-kl(I.s))){let I=v.s,S=y[v.pos]=(y[v.pos]??-1)+1;A.has(v.p.id)||(I[0]=1,I[z.snp]={QB:[62,4],RB:[40,20,6],FB:[20],WR:[56,48,34,14],TE:[48,18],K:[0],P:[0]}[v.pos]?.[S]??(Ld.has(v.pos)||v.pos==="P"?4:I[z.tk]>=2||I[z.sck]?54:24),I[z.rt]=U1(v.pos,I),A.set(v.p.id,I))}for(let v of Dd)vi(w,v).filter(ci).slice(0,ra[v]).forEach(I=>{if(A.has(I.id)){A.get(I.id)[z.snp]=62;return}let S=new Float32Array(_i.length);S[0]=1,S[z.snp]=62,S[z.rt]=at(5.6+(I.o-70)*.03+(h[T]-20)*.02,4,8),A.set(I.id,S)});return A});return{sc:h,ts:u,st:x,inj:[],q:p?5:4,mod:[0,0],real:1,best(){let _=null,T=-1;for(let A of[0,1])for(let[w,y]of x[A]){let v=y[z.rt]+(h[A]>h[1-A]?.8:0);v>T&&(T=v,_=[A,w])}return _}}}};Object.assign(hi.prototype,G1);var Fd=hi.prototype,Ji=(i,t)=>{let e=Fd[i];Fd[i]=t(e)},H1=["pl","yd","py","ry","fd","to","sk"],V1=i=>{let t=n=>Math.round(n*2)/2;return[i.lines?i.lines.map(n=>[...n].map(s=>s||0)):0,i.ts.map(n=>[...H1.map(s=>Math.round(n[s])),n.td3[0],n.td3[1],n.pen,Math.round(n.top||0)]),[0,1].map(n=>{let s=[];for(let[r,a]of i.st[n]){if(!(a[z.pa]+a[z.ra]+a[z.tg]+a[z.rc]+a[z.fga]+a[z.xpa]+a[z.pn]+a[z.fum]||a[z.tk]>=2||a[z.sck]||a[z.int]||a[z.pd]||a[z.ff]))continue;let c=[r];for(let l=1;l<_i.length;l++){if(l===z.snp)continue;let h=l===z.rt?Math.round(at(a[l],3,10)*10)/10:t(a[l]);h&&c.push(l,h)}s.push(c)}return s})]},Od=i=>{let t=new Array(_i.length).fill(0);for(let e=1;e<i.length;e+=2)t[i[e]]=i[e+1];return t},Bd=(i,t)=>i.P.get(t)?.n||(t<1e6?ss(t,"n"):"")||"Unknown",W1=[["QB"],["RB","FB"],["WR","TE"],["OT","OG","C"],["EDGE","DT"],["LB"],["CB","S"],["K","P"]],Nd=i=>W1.findIndex(t=>t.includes(i.pos));Object.assign(Fd,{me(){return this.hum[0]},xInit(i){let t=this.me(),e=this.T[t];if(!this.car){let n=e.hist||[];this.car={n:(i||"").trim(),rep:42,w:0,l:0,t:0,pw:0,pl:0,ti:0,coy:0,yr:4,s:n.map(s=>({y:s[0],ab:e.ab,w:s[1],l:s[2],t:s[3],r:s[4]}))};for(let s of this.car.s)this.car.w+=s.w,this.car.l+=s.l,this.car.t+=s.t,s.r==="Champions"&&this.car.ti++,this.car.rep=at(this.car.rep+(s.w-8)*1.5+(s.r==="Champions"?14:s.r?4:0),5,100);this.phase==="reg"&&(this.car.w+=e.rec[0],this.car.l+=e.rec[1],this.car.t+=e.rec[2])}i&&(this.car.n=i.trim()),this.car.n&&(e.coach=this.car.n),this.capFix()},repName(){let i=this.car.rep;return i>=85?"One of the greats":i>=70?"Highly respected":i>=55?"Well regarded":i>=40?"Finding your feet":i>=22?"Under pressure":"Damaged"},carGame(i){let t=this.me(),e=i.h===t,n=e?i.hs:i.as,s=e?i.as:i.hs,r=this.car;r&&(i.po?n>s?r.pw++:r.pl++:(n>s?r.w++:n<s?r.l++:r.t++,n>s&&[1,25,50,100,150,200,250,300].includes(r.w)&&this.msg(r.w===1?"Your first win":`${r.w} career wins`,r.w===1?`You beat the ${this.name(e?i.a:i.h)} ${n}-${s}. The game ball is yours.`:`Only the coaches who last get here. Your record is ${r.w}-${r.l}.`)))},closeYear(){let i=this.car,t=this.me(),e=this.T[t],n=e.hist.at(-1);if(!i||!n||i.done===this.y)return;i.done=this.y;let s=n[4],r=n[1];i.s.push({y:n[0],ab:e.ab,w:r,l:n[2],t:n[3],r:s}),s==="Champions"&&i.ti++;let o=this.T.map((l,h)=>{let d=l.rec[0]+l.rec[1]+l.rec[2];return[h,l.rec[0]+l.rec[2]*.5-this.exp(h)/17*d+(this.sd&&Object.values(this.sd).flat().includes(h)?1.2:0)]}).sort((l,h)=>h[1]-l[1])[0][0];this.coy=[this.y,this.T[o].coach||"",this.T[o].ab];let c=o===t;c&&i.coy++,this.msg("Coach of the Year",c?"It's you. Nobody got more out of their team this season.":`${this.T[o].coach} of the ${this.name(o)} wins it after a ${this.T[o].rec[0]}-${this.T[o].rec[1]} season.`),i.rep=at(i.rep+(r-this.goalN)*2+(s==="Champions"?16:s?4:-1)+(c?6:0)+(50-i.rep)*.04,3,100),i.yr--,!this.fired&&i.yr<=0&&(e.own>=42?(i.yr=e.own>72?5:3,this.msg("New contract",`The owner has given you a new ${i.yr}-year deal.`)):(this.fired=1,this.msg("Contract not renewed","Your deal is up and the owner is moving on. It's time to find another team."))),this.fired&&(i.rep=at(i.rep-7,3,100))},wants(i){let t=[...this.T.keys()].sort((e,n)=>this.str(n)-this.str(e)).indexOf(i);return Math.round(79-t*1.3)},async openings(){let i=[],t=await Ce(this.y+1),e=await Ce(this.y);return this.T.forEach((n,s)=>{if(!this.human(s))if(this.hn?.()&&t&&e){let r=e.t.indexOf(n.ab),a=t.t.indexOf(n.ab);r>=0&&a>=0&&e.coach[r]!==t.coach[a]&&i.push(s)}else(n.co&&(n.co.y0===this.y+1||n.co.tmp)||n.cn)&&i.push(s)}),i},async jobOffers(){let i=this.car;if(!i||i.off===this.y)return;i.off=this.y;let t=this.rng,e=(await this.openings()).filter(n=>t.r()<.62&&i.rep+t.n()*6>=this.wants(n)).sort((n,s)=>this.wants(s)-this.wants(n)).slice(0,3);for(let n of e)this.msg(`The ${this.name(n)} want you`,`They're looking for a coach after going ${this.T[n].rec[0]}-${this.T[n].rec[1]}, and your name is at the top of the list. The offer stands until free agency opens.`,{a:"job",k:n,act:1})},async jobList(){let i=this.car,t=await this.openings(),e=[...this.T.keys()].filter(s=>!this.human(s)).sort((s,r)=>this.wants(s)-this.wants(r));return[...new Set([...t.filter(s=>i.rep+12>=this.wants(s)),...e.slice(0,3)])].sort((s,r)=>this.wants(r)-this.wants(s)).slice(0,6)},async takeJob(i){let t=this.me(),e=this.car,n=this.hist==="real"?await Ce(this.y):null,s=this.T[t],r=n?n.t.indexOf(s.ab):-1;this.hum=[i],s.caps=[],s.mnt=[],s.tac&&(s.tac.opp=null,s.tac.script=null,s.tac.feat=null);let a=this.newCoach();s.coach=r>=0?n.coach[r]:a.n,s.co&&(s.co=a);for(let c of s.pl)c.tf=null,c.prom=null;this.phase!=="reg"&&this.phase!=="po"&&this.squad(t),this.initTeam(i);let o=this.T[i];o.co=o.co&&{...o.co,n:e.n||"You",tmp:0},e.n&&(o.coach=e.n),o.cn=0,o.own=62,this.fired=0,e.yr=4,this.know={},this.short=[],this.inbox.forEach(c=>{c.act&&(c.dn=1)}),this.goal(),this.capFix(1),this.msg("New job",`Welcome to ${this.name(i,1)}. You have a four-year deal, and the owner expects you to ${this.goalT}.`),this.nws?.(`The ${this.name(i,1)} hire ${e.n||"a new coach"} away from the ${this.name(t)}`,1)},led(i){return xn(i).led+(i.ag>=30?1:0)},capFix(i){let t=this.T[this.me()];if(t.caps=(t.caps||[]).filter(e=>t.pl.some(n=>n.id===e)),!t.caps.length||i){let e=t.pl.filter(n=>!n.ps&&n.o>=66).sort((n,s)=>this.led(s)*3+s.o*.5+s.mor*.1-(this.led(n)*3+n.o*.5+n.mor*.1));return t.caps=e.slice(0,4).map(n=>n.id),1}return 0},caps(){return(this.T[this.me()].caps||[]).map(t=>this.P.get(t)).filter(t=>t&&t.t===this.me())},capPow(){let i=this.caps();return i.length?at(i.reduce((t,e)=>t+(this.led(e)-10)/9*(e.mor>=45?1:-.6),0)/Math.max(3,i.length),-1,1):-.3},setCap(i){let t=this.T[this.me()],e=this.P.get(i);if(t.caps??=[],t.caps.includes(i))return t.caps=t.caps.filter(n=>n!==i),e.mor=at(e.mor-11,0,100),`${e.n} is no longer a captain. He won't be happy about it.`;if(t.caps.length>=4)return"You already have four captains. Take it from someone first.";if(t.caps.push(i),e.mor=at(e.mor+7,0,100),this.led(e)<8){for(let n of t.pl)n.mor=at(n.mor-1.5,0,100);return`${e.n} is a captain. Some of the room is surprised.`}return`${e.n} is a captain.`},mentOK(i,t){return i&&t&&i!==t&&i.t===this.me()&&t.t===this.me()&&Nd(i)===Nd(t)&&Nd(i)<7&&i.ag>=27&&t.ag<=24&&i.ag-t.ag>=4},mnt(){let i=this.T[this.me()];return i.mnt=(i.mnt||[]).filter(([t,e])=>this.mentOK(this.P.get(t),this.P.get(e)))},mentQ(i){let t=xn(i);return at((t.pro-10)*.09+(t.led-10)*.05+(i.o-74)*.02,-1,1.3)},mentWeek(){for(let[i,t]of this.mnt()){let e=this.P.get(i),n=this.P.get(t);if(e.ps||n.inj>3)continue;let s=this.mentQ(e);if(n.pb=at((n.pb||0)+s*.09,-4,5),s>0&&(n.mg||0)<4){let r=ns[n.pos][(this.wk+n.id)%ns[n.pos].length],a=n.gr||(n.gr={});(a[r]||0)<7&&(a[r]=(a[r]||0)+.13*s),n.mg=(n.mg||0)+.13*s,n._a=null}n.mor=at(n.mor+(s>0?.5:-.3),0,100)}},meet(){let i=this.T[this.me()],t=this.y*100+this.wk;if(i.mt&&t-i.mt<4&&t>=i.mt)return"You called one recently. Give it a few weeks.";i.mt=t;let e=this.capPow(),n=e*3.2+(i.streak<0?1.4:-1.2)+this.rng.n()*1.6;for(let s of i.pl)s.mor=at(s.mor+n,0,100);return i.mor=at(i.mor+n,10,95),n>2.5?"The captains took it over. Everyone walked out together.":n>.4?"A useful talk. The room feels a bit better.":n>-1.5?"Not much came of it.":"It turned into an argument. The mood is worse."}});Ji("finish",i=>function(t,e){i.call(this,t,e),t.b=V1(e),this.car&&(this.human(t.h)||this.human(t.a))&&this.carGame(t)});Ji("mkGame",i=>function(t){let e=i.call(this,t);for(let[n,s]of[[0,t.h],[1,t.a]])this.human(s)&&this.car&&(e.mod[n]+=(this.capPow()-.6)*.3);return e.fw=this.formFor?.(t.w,[t.h,t.a])||null,e});Ji("teamTalk",i=>function(t,e){let n=i.call(this,t,e);return this.car&&(n.v=at(n.v*(1+.35*this.capPow())+this.capPow()*.12,-2,2.3)),n});Ji("lockerEvents",i=>function(){if(i.call(this),!this.car)return;let t=this.T[this.me()],e=(t.caps||[]).length;e&&this.capFix()?this.msg("New captains","Your captains have all moved on, so the players voted for new ones. You can change them under Squad, then Locker room."):(t.caps||[]).length<e&&this.msg("A captain is gone","You have an open captain spot. Choose someone under Squad, then Locker room.");let n=this.capPow();if(t.streak<0)for(let s of t.pl)s.mor<66&&(s.mor=at(s.mor+n*.9,0,100));this.mentWeek()});Ji("startOff",i=>function(){i.call(this),this.closeYear()});Ji("endWeek",i=>async function(){await i.call(this),this.phase==="resign"&&await this.jobOffers()});Ji("rollYear",i=>async function(){let t=this.car?this.mnt().map(([e,n])=>[this.P.get(e),this.P.get(n),this.mentQ(this.P.get(e))]):[];await i.call(this);for(let e of this.inbox)e.a==="job"&&(e.dn=1);for(let[e,n,s]of t)n.mg=0,!(this.P.get(n.id)!==n||n.t!==this.me()||s<=0)&&this.rng.r()<.35+s*.4&&(n.o=Math.min(99,n.o+1),n.pt=Math.max(n.pt,n.o),n._a=null,this.msg(`${n.n} learned from the best`,`A year with ${e.n} has made him a better player.`,{p:n.id}))});Ji("kickoff",i=>async function(){await i.call(this),this.car&&this.car.n&&(this.T[this.me()].coach=this.car.n),this.car&&this.capFix(!this.T[this.me()].caps?.length)});Ji("upgrade",i=>async function(){await i.call(this),await this.realLoad?.();let t=await Ce(this.y);if(!this.c3&&(this.c3=1,t)){for(let e of[...this.P.values()]){let n=e.id<1e6?t.ix.get(e.id):null;n!=null&&(e.sty=t.fx&&t.fx[e.id]?Ts(t.r[10][n],t.fx[e.id]):t.r[10][n],e.tn=t.r[11][n],e._a=null)}this.T.forEach((e,n)=>{let s=t.t.indexOf(e.ab);s<0||(t.q&&(e.tac.q=t.q[s]),!this.human(n)&&t.tac[s][7]!=null&&(e.tac.ps=t.tac[s][7]))})}this.xInit()});Ji("create",i=>async function(t,e,n,s,r){return await i.call(this,t,e,n,s),this.c3=1,this.xInit(r),this});var Il=[["You run the whole team","You're the head coach and the general manager. You pick the players, set the tactics, manage the salary cap and lead the team on game day. The owner has a target for you each season, and he'll lose patience if you keep missing it."],["A week looks like this","Read your inbox. Look at the opposition report under Tactics. Choose five practice sessions. Fix your depth chart if someone is hurt. Then press Play. The red button at the top always moves you forward."],["On game day","You can watch and let your coordinators call the plays, using tactics and shouts to steer things. Or you can call every play yourself. Switch any time with the Offense and Defense buttons above the play list."],["Calling plays","Pick a play and you go to the line, where you can see how the defense is set up. If it looks wrong for your play, change it. That's an audible. If a close call goes against you, you can throw the challenge flag."],["Building a team","You have 53 active players and 16 on the practice squad, and they all have to fit under the salary cap. After the season you re-sign your own players, bid for free agents and draft rookies."],["When you're stuck","Tap the question mark at the top for help on any screen, what the football terms mean and what every position does."]],Ll=[["tac:opp","Read the opposition report","See how your next opponent plays."],["tac:week","Set your practice week","Choose five sessions."],["squad:dep","Check your depth chart","Make sure the right players start."],["squad:room","Meet your captains","They hold the team together."],["play","Play your first game",""]],q1={Spread:"Three receivers, a tight end and a back, with the quarterback standing back in shotgun.",Trips:"Three receivers bunched to one side.",Empty:"Nobody in the backfield. Five players go out for the pass.",Singleback:"One back behind the quarterback and two tight ends.","I-Form":"A fullback in front of the running back. Built to run.","Goal line":"Extra blockers for the last yard or two."},Dl=[["The week","<p>Everything runs one week at a time.</p><p><b>Home</b> has your next game and inbox. Messages marked \u201CNeeds a reply\u201D wait for you, though most can be ignored.</p><p><b>Continue</b> or <b>Play</b> at the top moves you on. When your game is over, the rest of the league plays.</p><p>After the last game of the season you go through contracts, free agency, the draft, training camp, preseason and cut-down day.</p>"],["Match screen","<p><b>Calls</b> is where you or your coordinators choose plays. <b>Tactics</b> changes how your coordinators think. <b>Shouts</b> lift or hurt your team for about 14 plays.</p><p><b>Highlights</b> sets how much you watch. Dynamic shows the big moments in 3D and the rest from above.</p><p><b>Timeouts and the clock:</b> when you call the offense yourself, the last two minutes of each half are yours to manage. You'll see buttons to call timeout, spike the ball or take a knee.</p><p><b>Challenges:</b> you get two a game, and a third if you win both. Lose one and it costs a timeout. In the last two minutes of a half the booth reviews close calls for you.</p>"],["Reading a defense","<p><b>In the box</b> means defenders close to the line. Six or fewer is good for running. Eight or more is good for throwing.</p><p><b>One deep safety</b> usually means Cover 1 or Cover 3. The seams and sidelines can open up.</p><p><b>Two deep safeties</b> usually means Cover 2 or Cover 4. Deep throws are hard, so run or throw short.</p><p><b>Showing blitz</b> means extra rushers may come. Get the ball out fast.</p>"],["Formations",Object.keys(un).map(i=>`<p><b>${i}.</b> ${q1[i]||""}</p>`).join("")],["Defenses","<p><b>4-3, 3-4, Nickel, Dime.</b> The first number is linemen, the second is linebackers. Nickel has five defensive backs and Dime has six, for when they're likely to throw.</p><p><b>Cover 0.</b> No deep help. Everyone else blitzes or plays man.</p><p><b>Cover 1.</b> Man coverage with one deep safety.</p><p><b>Cover 2.</b> Two deep safeties and five men underneath.</p><p><b>Cover 3.</b> Three deep zones. Solid against long throws.</p><p><b>Cover 4.</b> Four deep. Gives up short throws.</p><p><b>2-Man.</b> Man coverage with two safeties behind it.</p><p><b>Tampa 2.</b> Cover 2 with a linebacker dropping down the middle.</p>"],["Positions","<p><b>QB</b> quarterback. <b>RB</b> running back. <b>FB</b> fullback. <b>WR</b> wide receiver. <b>TE</b> tight end.</p><p><b>OT, OG, C</b> tackles, guards and center: the offensive line.</p><p><b>EDGE</b> rushes the passer from outside. <b>DT</b> defensive tackle, inside. <b>LB</b> linebacker. <b>CB</b> cornerback. <b>S</b> safety.</p><p><b>K</b> kicker. <b>P</b> punter.</p>"],["Contracts and the cap","<p>Every team can spend the same amount, called the <b>salary cap</b>.</p><p><b>Guaranteed</b> money is spread over the deal. Release a player early and what's left counts against you as <b>dead money</b>.</p><p><b>Restructure</b> saves cap space now and moves it to later years.</p><p>The <b>franchise tag</b> keeps one player for a year at a high price.</p>"],["Locker room","<p><b>Morale</b> follows results, playing time, contracts and what you say.</p><p><b>Captains</b> make team talks work better and steady the team when you're losing. Pick strong leaders who are happy.</p><p><b>Mentors</b> are older players who teach a younger one at the same position. A professional veteran helps. A careless one does harm.</p>"],["Your career","<p>Your <b>reputation</b> goes up when you beat expectations and win in the playoffs. Better teams want a better reputation.</p><p>When a team needs a coach after the season, it may come to you. You can also be let go if the owner loses faith or your contract runs out.</p>"]],bs=[];try{bs.push(...JSON.parse(localStorage.sm_err||"[]"))}catch{}var gp=i=>{bs.push(new Date().toISOString().slice(5,16)+" "+String(i).slice(0,220)),bs.length>12&&bs.shift();try{localStorage.sm_err=JSON.stringify(bs)}catch{}};addEventListener("error",i=>gp(i.message+" "+(i.filename||"").split("/").pop()+":"+i.lineno+":"+i.colno));addEventListener("unhandledrejection",i=>gp(i.reason?.message||i.reason));async function yp(i,t,e,n){let s=[],r=(c,l,h)=>{s.push([c,l,h]),i(s)},a=navigator.userAgent,o=a.match(/OS (\d+[_\d]*) like Mac/);r("Phone",o?"iOS "+o[1].replace(/_/g,"."):/Android ([\d.]+)/.test(a)?"Android "+RegExp.$1:"Computer",1),r("Screen",`${innerWidth} by ${innerHeight}, ${devicePixelRatio}x`,1),r("Opened from",matchMedia("(display-mode: standalone)").matches||navigator.standalone?"Home Screen":"Browser",1);try{let c=performance.now();await n(),r("Saving",`Works, ${Math.round(performance.now()-c)} ms`,1)}catch(c){r("Saving","Failed: "+c.message,0)}try{let c=await navigator.storage?.estimate?.();c&&r("Storage",`${(c.usage/1048576).toFixed(1)} MB used of ${Math.round(c.quota/1048576)} MB`,1)}catch{}r("Works offline",navigator.serviceWorker?.controller?"Yes":"Not yet. Open it once more",!!navigator.serviceWorker?.controller);try{let c=await t();r("3D match",`${c} frames a second${c>=40?"":c>=24?". Playable":". Slow"}`,c>=24)}catch(c){r("3D match","Failed: "+c.message,0)}return r("Sound",e(),1),r("Errors",bs.length?bs.length+" recorded":"None",!bs.length),s}var co=()=>bs;var k=null,aa=null,gt={tab:"home",sub:{},sel:null},jt=()=>k.hum[0],ie=()=>k.T[jt()],Ae=i=>i>=.995?`$${i.toFixed(1)}M`:`$${Math.round(i*1e3)}K`,xp=i=>i>=85?"good":i>=72?"":i>=62?"mid":"bad",fr=i=>i.rec[0]+"-"+i.rec[1]+(i.rec[2]?"-"+i.rec[2]:""),X1={home:"M3 11 12 4l9 7v9h-6v-6H9v6H3z",squad:"M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9c0-4 3-7 7-7s7 3 7 7zM17 11a3 3 0 1 0 0-6zm1 2c3 0 5 3 5 7h-5z",tac:"M4 4l5 5M9 4 4 9M17 17a3 3 0 1 0 .1 0M7 20c0-7 9-4 9-13m0 0-3 3m3-3 3 3",rec:"M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm5-2 6 6",lg:"M7 4h10v5a5 5 0 0 1-10 0zM7 6H3c0 4 2 5 4 5m10-5h4c0 4-2 5-4 5m-5 3v4m-4 2h8"},Y1=[["home","Home"],["squad","Squad"],["tac","Tactics"],["rec","Recruit"],["lg","League"]],Nl={squad:[["pl","Players"],["dep","Depth chart"],["ros","Roster"],["cap","Cap"],["room","Locker room"],["trn","Training"],["staff","Staff"]],tac:[["plan","Game plan"],["week","Practice"],["plays","Playbook"],["opp","Opposition"],["roles","Roles"],["reps","Reports"]],rec:[["draft","Draft"],["fa","Free agents"],["wv","Waivers"],["trade","Trades"],["short","Shortlist"]],lg:[["tab","Standings"],["me","My career"],["sch","Schedule"],["ld","Leaders"],["hub","Team stats"],["news","News"],["coach","Coaches"],["recs","Records"],["hof","Hall of Fame"],["hist","History"]]},Vd=()=>({reg:`Week ${k.wk}, ${k.y}`,po:`${k.y} ${["","Wild card","Divisional","Conference title","Championship"][k.round]}`,resign:`${k.y} offseason: contracts`,fa:`${k.y} free agency, round ${k.faR}`,predraft:`${k.y} draft preparation`,draft:`${k.y} draft`,camp:`${k.y} training camp`,pre:`${k.y} preseason, week ${(k.pn||0)+1}`,cuts:`${k.y} cut-down day`})[k.phase],nn={y:2026,ab:"KC",hist:"real",n:(()=>{try{return localStorage.sm_n||""}catch{return""}})()},Gs=(i,t)=>{try{if(t===void 0)return localStorage[i];localStorage[i]=t}catch{}};async function oa(){document.documentElement.style.setProperty("--c1","#1c5a35"),document.documentElement.style.setProperty("--c2","#fff");let i=await ep().catch(()=>[]),t=await Ce(nn.y);t.t.includes(nn.ab)||(nn.ab="KC"),Zt("#app").innerHTML=`<div class="start"><div><h1>Sunday Manager</h1><p style="font-size:18px">Pick a season from 1999 to 2026. Real rosters, real schedules and the real draft classes still to come.</p>
 ${i.length?`<div class="card"><h2 style="margin-bottom:4px">Your saves</h2>${i.map(e=>`<div class="li"><button class="g" data-a="load:${e.k}"><b>${ut(e.team)}</b><br><span class="dim sm">${ut(e.ph)}. ${ut(e.rec)}. ${Math.round(e.z/1024)} KB</span></button><button class="b s" data-a="export:${e.k}">Export</button><button class="x" aria-label="Delete save" data-a="delsave:${e.k}">\xD7</button></div>`).join("")}</div>`:""}
 <div class="card"><h2 style="margin-bottom:10px">New game</h2><label class="sm" for="nm">Your name</label><input id="nm" type="text" maxlength="28" autocomplete="off" value="${ut(nn.n)}" data-n="1" placeholder="Coach" style="margin-bottom:12px"><label class="sm" for="yr">Season</label><select id="yr" data-c="year" style="margin-bottom:12px">${[...me.years].reverse().map(e=>`<option ${e===nn.y?"selected":""}>${e}</option>`).join("")}</select><p class="sm" style="margin-bottom:5px">Team</p><div class="tg">${[...t.t].sort().map(e=>`<button data-a="team:${e}" class="${e===nn.ab?"on":""}" style="background:${di[e][2]};color:${Zr(di[e][2])}">${Vl(e,nn.y)}</button>`).join("")}</div><p style="margin:10px 0 14px"><b>${ut(Ks(nn.ab,nn.y).join(" "))}</b></p><p class="sm" style="margin-bottom:5px">How careers unfold</p><div class="ch"><button data-a="hist:real" class="${nn.hist==="real"?"on":""}">Like real life</button><button data-a="hist:open" class="${nn.hist==="open"?"on":""}">Anything can happen</button></div><p class="dim sm" style="margin:9px 0 14px">${nn.hist==="real"?"Up to 2026, trades, signings, drafts, coaches and careers follow real history, and teams come to you with the deals that really happened. Games you don't play in end with their real scores and stats, unless your moves changed the teams. After that, the league runs itself.":"Real players and draft classes, but every team makes its own decisions from day one."}</p><button class="b w" data-a="newgame">Start in ${nn.y}</button></div><button class="b s" data-a="import" style="color:#141414;background:#fff">Import a save</button> <button class="b s" data-a="help" style="color:#141414;background:#fff">How to play</button></div></div>`}var Ud=Promise.resolve(),qe=()=>{if(!k)return;let i=k.save(),t=aa,e={team:k.name(jt(),1),ph:Vd(),rec:fr(ie()),at:Date.now()};return Ud=Ud.then(()=>bd(t,e,i)).catch(()=>Wt("Couldn't save. Your phone may be out of storage.")),Ud};function lo(){let i=di[ie().ab],t=document.documentElement.style;t.setProperty("--c1",i[2]),t.setProperty("--c2",i[3]),t.setProperty("--on",Zr(i[2])),gt.tab="home",Zt("#app").innerHTML='<header id="h"></header><main id="mn"><div class="in" id="in"></div></main><nav id="nv"></nav>',Bt()}function Bt(i){if(!k)return;let t=Zt("#mn")?.scrollTop,e=(k.phase==="reg"||k.phase==="po")&&k.game(jt()),n=gt.sub[gt.tab]||Nl[gt.tab]&&Nl[gt.tab][0][0],s=k.phase==="pre"&&k.preGame(),r=k.fired?"Choose a new job":e||s?"Play":k.phase==="reg"||k.phase==="po"?"Continue":k.phase==="draft"?k.dp>=k.dl.length?"Finish":"Draft":"Continue";Zt("#h").innerHTML=`<div class="hd"><div><h1>${ut(k.name(jt()))}</h1><small>${ut(fr(ie()))}. ${ut(Vd())}</small></div><button class="hq" aria-label="Help" data-a="help">?</button><button class="b" data-a="go">${r}</button></div>${Nl[gt.tab]?`<div class="sub">${Nl[gt.tab].map(([c,l])=>`<button data-a="sub:${c}" class="${c===n?"on":""}">${l}</button>`).join("")}</div>`:""}`;let a=k.inbox.filter(c=>c.act&&!c.dn).length;Zt("#nv").innerHTML=Y1.map(([c,l])=>`<button data-a="tab:${c}" class="${gt.tab===c?"on":""}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${X1[c]}"/></svg>${l}${c==="home"&&a?` (${a})`:""}</button>`).join(""),Zt("#in").innerHTML=(Hs[n||gt.tab]||rp(k,j1)[n]||Hs.home)(),Zt("#mn").scrollTop=i?t:0;let o=Zt(".sub .on");if(o){let c=o.parentElement;c.scrollLeft=o.offsetLeft-c.clientWidth/2+o.offsetWidth/2}}var j1={U:gt,chips:(...i)=>$s(...i),pline:(...i)=>Ze(...i),m$:Ae};lp(()=>Bt(1));var uo=i=>{let t=di[k.T[i].ab];return`<div class="crest" style="background:${t[2]};color:${Zr(t[2])};border-color:${t[3]}">${k.ab(i)}</div>`},po=i=>{let[t,e]=k.est(i);return t===e?`<span class="ov ${xp(t)}">${t}</span>`:`<span class="ov ${xp((t+e)/2)}" style="font-size:13px">${t}-${e}</span>`},Ze=(i,t="",e="p")=>`<button class="li" data-a="${e}:${i.id}"><span class="pos">${i.pos}</span><span class="g"><b>${ut(i.n)}</b>${i.inj?` <span class="bad sm">Out ${i.inj}w</span>`:""}<br><span class="dim sm">${t}</span></span>${po(i)}</button>`,ii=i=>i>=80?["Delighted","good"]:i>=62?["Happy","good"]:i>=45?["Fine",""]:i>=30?["Unsettled","mid"]:["Unhappy","bad"],$s=(i,t,e)=>`<div class="ch hs">${t.map(n=>`<button data-a="${i}:${n}" class="${n===e?"on":""}">${n||"All"}</button>`).join("")}</div>`,Hs={home(){let i=jt(),t=ie(),e="",n=(k.phase==="reg"||k.phase==="po")&&k.game(i);if(k.fired&&(e+=`<div class="card"><h2>You've been dismissed</h2><p>The owner has lost patience. Choose a new team to carry on.</p><button class="b" data-a="go">See openings</button></div>`),n){let r=n.h===i?n.a:n.h,a=k.T[r];e+=`<div class="card"><div class="vs"><div>${uo(n.a)}<div class="big">${ut(k.name(n.a))}</div><span class="dim sm">${fr(k.T[n.a])}</span></div><div class="dim">${n.sb?"vs":"at"}</div><div>${uo(n.h)}<div class="big">${ut(k.name(n.h))}</div><span class="dim sm">${fr(k.T[n.h])}</span></div></div><p class="dim sm" style="text-align:center;margin:12px 0">They run ${ut(a.tac.os)} on offense and ${ut(a.tac.ds)} on defense.</p><div class="row"><button class="b" style="flex:1" data-a="play">Go to match</button><button class="b s" data-a="quick">Instant result</button></div><button class="b s w" style="margin-top:9px" data-a="rep">Opposition report</button></div>`}else if(k.phase==="pre"&&k.preGame()){let r=k.preGame();e+=`<div class="card"><p class="dim sm" style="text-align:center">Preseason</p><div class="vs"><div>${uo(r.a)}<div class="big">${ut(k.name(r.a))}</div></div><div class="dim">at</div><div>${uo(r.h)}<div class="big">${ut(k.name(r.h))}</div></div></div><p class="dim sm" style="margin:12px 0">Starters play early, then your backups take over. Young players who get snaps can improve.</p><div class="row"><button class="b" style="flex:1" data-a="play">Go to match</button><button class="b s" data-a="quick">Instant result</button></div><button class="b s w" style="margin-top:9px" data-a="skipre">Skip the preseason</button></div>`}else["reg","po"].includes(k.phase)||(e+=`<div class="card"><h2>${ut(Vd())}</h2><p>${{resign:"Re-sign players whose contracts are ending, restructure deals to free up cap space, or release anyone you no longer need.",fa:"Make offers under Recruit. Players choose at the end of the round.",predraft:"Finish scouting, trade picks and shortlist the players you want.",draft:"The draft is under way.",camp:`You can keep up to 90 players through the preseason. You have ${t.pl.length}.`,cuts:`Get to 53 active players and 16 on the practice squad under Squad, then Roster. You have ${k.act(i).length} active and ${k.psq(i).length} on the squad.`}[k.phase]}</p>${k.phase==="resign"?Hs.exp():""}</div>`);let s=(r,a)=>`<div style="flex:1"><div class="row sp sm"><span>${r}</span><b>${Math.round(a)}</b></div><div class="bar"><i style="width:${a}%"></i></div></div>`;return e+=`<div class="card"><div class="row" style="gap:18px">${s("Owner",t.own)}${s("Team spirit",t.mor)}${s("Fans",t.fan)}</div><p class="dim sm" style="margin:10px 0 0">The owner wants you to ${ut(k.goalT)}.</p></div>`,e+='<h2 style="margin:18px 0 4px">Inbox</h2>'+k.inbox.slice(0,25).map(r=>`<button class="li" data-a="msg:${r.id}"><span class="g"><b>${ut(r.t)}</b>${r.act&&!r.dn?' <span class="mid sm">Needs a reply</span>':""}<br><span class="dim sm">${ut(r.b)}</span></span></button>`).join(""),e+(k.hm()?`<div class="card" style="margin-top:18px"><button class="li" data-a="form"><span class="g"><b>Real form</b><br><span class="dim sm">Players in your games lean toward how they really played that week.</span></span><b class="${Ol()?"good":"dim"}">${Ol()?"On":"Off"}</b></button></div>`:"")+`<div class="row" style="margin-top:18px"><button class="b s" data-a="menu">Main menu</button><button class="b s" data-a="export:${aa}">Export save</button></div>`},exp(){let i=ie().pl.filter(t=>t.c.y<=1).sort((t,e)=>e.o-t.o);return i.length?i.slice(0,30).map(t=>Ze(t,`Age ${t.ag}. Wants about ${Ae(k.demand(t,jt()).apy)}`)).join(""):'<p class="dim">Everyone is under contract.</p>'},pl(){let i=gt.f||"",t=ie().pl.filter(e=>!i||e.pos===i).sort((e,n)=>i?n.o-e.o:_n.indexOf(e.pos)-_n.indexOf(n.pos)||n.o-e.o);return $s("f",["",..._n],i)+`<p class="dim sm">${ie().pl.length} players. ${k.act(jt()).length} active, ${k.psq(jt()).length} on the practice squad.</p>`+t.map(e=>Ze(e,`${e.ps?"Practice squad. ":e.ir?"Injured reserve. ":""}${e.ag} years old. ${e.lr?`Last match ${e.lr.toFixed(1)}. `:""}<span class="${ii(e.mor)[1]}">${ii(e.mor)[0]}</span>`)).join("")},dep(){let i={QB:1,RB:1,FB:1,WR:3,TE:1,OT:2,OG:2,C:1,EDGE:2,DT:2,LB:3,CB:3,S:2,K:1,P:1};return'<p class="dim sm">Tap the arrow to move a player up. Linemen and backs rotate as they tire.</p>'+_n.map(t=>{let e=vi(ie(),t);return e.length?`<div class="card"><h3>${ha[t]}</h3>${e.map((n,s)=>`<div class="li"><span class="pos">${s<i[t]?"Starter":"#"+(s+1)}</span><button class="g" data-a="p:${n.id}"><b>${ut(n.n)}</b>${n.inj?` <span class="bad sm">Out ${n.inj}w</span>`:""}</button>${po(n)}${s?`<button class="x" aria-label="Move ${ut(n.n)} up" data-a="up:${n.id}">\u2191</button>`:'<span class="x"></span>'}</div>`).join("")}</div>`:""}).join("")+'<button class="b s" data-a="autodep">Reset to best available</button>'},cap(){let i=jt(),t=ie(),e=k.capUsed(i),n=[...t.pl].sort((a,o)=>Ie(o)-Ie(a)),s={};for(let a of t.pl)s[a.pos]=(s[a.pos]||0)+Ie(a);let r=Math.max(...Object.values(s));return`<div class="card"><h2 class="${k.room(i)<0?"bad":""}">${k.room(i)<0?Ae(-k.room(i))+" over the cap":Ae(k.room(i))+" in cap space"}</h2><p class="dim sm">Cap ${Ae(k.cap)}. Committed ${Ae(e)}, including ${Ae(t.dead)} for players no longer here.</p>${Object.entries(s).sort((a,o)=>o[1]-a[1]).map(([a,o])=>`<div class="row sm" style="margin:5px 0"><span style="width:44px">${a}</span><div class="bar" style="flex:1"><i style="width:${o/r*100}%"></i></div><span style="width:62px;text-align:right">${Ae(o)}</span></div>`).join("")}</div>`+n.map(a=>Ze(a,`${Ae(Ie(a))} this year. ${a.c.y} year${a.c.y>1?"s":""} left`)).join("")},room(){let i=k.leaders(),t=ie(),e=[...t.pl].filter(n=>n.mor<45).sort((n,s)=>n.mor-s.mor);return`<div class="card"><h2>Team spirit: ${ii(t.mor)[0].toLowerCase()}</h2><p class="dim sm">Results, playing time, contracts, promises and what you say all move morale. Leaders pull others with them.</p></div><div class="cols"><div class="card"><h3>Leaders</h3>${i.slice(0,5).map(n=>Ze(n,`${_r(n)}. <span class="${ii(n.mor)[1]}">${ii(n.mor)[0]}</span>`)).join("")}</div><div class="card"><h3>Unhappy players</h3>${e.length?e.slice(0,12).map(n=>Ze(n,`${_r(n)}. <span class="${ii(n.mor)[1]}">${ii(n.mor)[0]}</span>${n.prom?". You made him a promise":""}`)).join(""):'<p class="dim">Nobody right now.</p>'}</div></div>`},trn(){let i=ie().trn||"Balanced";return'<h2 style="margin-bottom:8px">Weekly focus</h2>'+[["Balanced","A bit of everything."],["Match preparation","A small lift in the next match."],["Player development","Players improve more over the offseason."],["Recovery","Injured players can come back sooner."]].map(([t,e])=>`<button class="li" data-a="trn:${t}"><span class="g"><b>${t}</b><br><span class="dim sm">${e}</span></span>${i===t?'<b class="good">Selected</b>':""}</button>`).join("")+rv()+'<h2 style="margin:20px 0 4px">Rising players</h2>'+ie().pl.filter(t=>t.pt-t.o>=5&&t.ag<27).sort((t,e)=>e.pt-t.pt).slice(0,12).map(t=>Ze(t,`${t.ag} years old. Could reach the ${Math.floor(t.pt/5)*5}s`.replace(/(\d5)s/,"mid-$1s").replace(/mid-(\d)5s/,"mid-$10s"))).join("")},plan(){let i=ie().tac,t=(n,s,r,a)=>`<label for="s${n}"><b>${s}</b></label><input id="s${n}" type="range" min="0" max="100" value="${i[n]}" data-t="${n}"><div class="row sp dim sm" style="margin:-4px 0 12px"><span>${r}</span><span>${a}</span></div>`,e={"West Coast":"Short, timed throws to backs and receivers.",Spread:"Three receivers and space everywhere.","Air Raid":"Throw on almost every down.",Vertical:"Attack deep and make them cover the whole field.","Power run":"Two backs, pulling guards and play action.","Wide zone":"Stretch runs that set up boots.","4-3 Zone":"Four rushers and seven men watching the ball.","4-3 Man":"Match up and trust your corners.","3-4 Pressure":"Five on the line and frequent blitzes.","3-4 Zone":"Disguise who rushes and who drops.","Tampa 2":"Two deep safeties and a linebacker down the middle.","Nickel base":"Five defensive backs on most downs."};return`<div class="cols"><div class="card"><h2 style="margin-bottom:9px">Offense</h2><div class="ch">${Object.keys(fn).map(n=>`<button data-a="os:${n}" class="${i.os===n?"on":""}">${n}</button>`).join("")}</div><p class="dim sm" style="margin:10px 0 14px">${e[i.os]}</p>${t("ps","Run or pass","Run","Pass")}${t("dp","Passing depth","Short","Deep")}${t("gun","Formation","Under center","Shotgun")}${t("tp","Tempo","Milk the clock","Hurry up")}${t("ag","Fourth downs","Kick","Go for it")}</div><div class="card"><h2 style="margin-bottom:9px">Defense</h2><div class="ch">${Object.keys(zn).map(n=>`<button data-a="ds:${n}" class="${i.ds===n?"on":""}">${n}</button>`).join("")}</div><p class="dim sm" style="margin:10px 0 14px">${e[i.ds]}</p>${t("man","Coverage","Zone","Man")}${t("bl","Blitz","Rarely","Often")}${t("pr","Corners","Off","Press")}</div></div>`},opp(){let i=(k.phase==="reg"||k.phase==="po")&&k.game(jt());return i?sv(i.h===jt()?i.a:i.h):`<p class="dim">Your next opponent's report appears here before each match.</p>`},staff(){let i=k.staff,t=k.payroll(),e=k.budget();return`<div class="card"><h2>Coaching staff</h2><p class="dim sm" style="margin:4px 0 10px">Wages ${Ae(t)} of a ${Ae(e)} budget. The owner sets the budget, and it grows with his trust and your fans. It doesn't count against the salary cap.</p>${Object.keys(js).map(n=>`<div class="li"><span class="g"><b>${ut(i[n].n)}</b><br><span class="dim sm">${js[n][0]}. ${js[n][1]}</span></span><span class="sm">${Ae(k.wage(i[n]))}</span><span class="ov ${i[n].r>=15?"good":i[n].r<8?"bad":""}">${i[n].r}</span></div>`).join("")}</div><h2 style="margin:18px 0 4px">Available</h2>${k.pool.map((n,s)=>[n,s]).sort((n,s)=>n[0].k<s[0].k?-1:n[0].k>s[0].k?1:s[0].r-n[0].r).map(([n,s])=>`<div class="li"><span class="g"><b>${ut(n.n)}</b><br><span class="dim sm">${js[n.k][0]}, ${n.ag}. ${Ae(k.wage(n))}</span></span><span class="ov ${n.r>i[n.k].r?"good":""}">${n.r}</span><button class="b s" data-a="hire:${s}">Hire</button></div>`).join("")}`},hub(){let i=k.ranks();if(!ie().ts)return'<p class="dim">Team stats appear once games have been played.</p>';let t=gt.hb||"pts",e=gt.hz||0,n={pts:["Points",1],yd:["Yards",0],ypp:["Yards per play",1],py:["Passing yards",0],ry:["Rushing yards",0],td3:["Third down %",0],to:["Turnovers",1],sk:["Sacks",1]},s=i[jt()],r=a=>a+({1:"st",2:"nd",3:"rd"}[a%10*(a%100<11||a%100>13)]||"th");return`<div class="card"><h2 style="margin-bottom:6px">Your team</h2><table><tr><th>Per game</th><th>Offense</th><th>Rank</th><th>Defense</th><th>Rank</th></tr>${Object.keys(n).map(a=>`<tr><td>${n[a][0]}</td>${[0,1].map(o=>`<td>${s[o][a][0].toFixed(n[a][1])}</td><td class="${s[o][a][1]<=8?"good":s[o][a][1]>k.T.length-8?"bad":""}">${r(s[o][a][1])}</td>`).join("")}</tr>`).join("")}</table></div>${$s("hz",["Offense","Defense"],e?"Defense":"Offense")}${$s("hb",Object.values(n).map(a=>a[0]),n[t][0])}<div class="card"><table><tr><th>Team</th><th>${n[t][0]}</th></tr>${k.T.map((a,o)=>o).filter(a=>i[a][e][t]).sort((a,o)=>i[a][e][t][1]-i[o][e][t][1]).map(a=>`<tr class="${a===jt()?"me":""}"><td>${i[a][e][t][1]}. <button data-a="tm:${a}">${ut(k.name(a))}</button></td><td>${i[a][e][t][0].toFixed(n[t][1])}</td></tr>`).join("")}</table></div>`},roles(){let i={QB:1,RB:2,WR:3,TE:2,OT:2,OG:2,C:1,EDGE:2,DT:2,LB:3,CB:3,S:2};return'<p class="dim sm">A role changes what a player does on the field. Fit shows how well his attributes suit it.</p>'+Object.keys(i).map(t=>vi(ie(),t).slice(0,i[t]).map(e=>{let n=ie().tac.roles[e.id]??0;return`<div class="li"><span class="pos">${t}</span><button class="g" data-a="p:${e.id}"><b>${ut(e.n)}</b></button><select data-c="role:${e.id}" aria-label="Role for ${ut(e.n)}" style="width:56%">${Li[t].map((s,r)=>`<option value="${r}" ${r===n?"selected":""}>${s[0]}, fit ${Math.round(Xd(e,r))}</option>`).join("")}</select></div>`}).join("")).join("")},draft(){if(k.phase==="draft")return ov();let i=gt.df||"",t=k.cls.filter(e=>!i||e.pos===i).slice(0,gt.dn||60);return`<div class="card"><h2>${k.y+(["predraft","fa"].includes(k.phase)?0:1)} draft class</h2><p class="dim sm">Ratings are ranges until your scouts know a player. Shortlisted players get most of their time.</p><label class="sm" for="foc">Scouts focus on</label><select id="foc" data-c="focus">${[["","Everyone"],["QB","Quarterbacks"],["RB,FB","Running backs"],["WR,TE","Receivers"],["OT,OG,C","Offensive line"],["EDGE,DT","Pass rushers and tackles"],["LB","Linebackers"],["CB,S","Defensive backs"]].map(([e,n])=>`<option value="${e}" ${k.focus===e?"selected":""}>${n}</option>`).join("")}</select></div>`+$s("df",["",..._n],i)+t.map(Bl).join("")+(k.cls.length>t.length?'<button class="b s w" data-a="more">Show more</button>':"")+`<h2 style="margin:20px 0 6px">Your picks</h2><p>${k.picks.filter(e=>e.h===jt()).sort((e,n)=>e.y-n.y||e.r-n.r).map(e=>ut(k.kn(e))).join("<br>")||"None."}</p>`},fa(){let i=gt.ff||"",t=k.FA.filter(e=>!i||e.pos===i).slice(0,70);return`<p>${Ae(k.room(jt()))} in cap space.</p>`+$s("ff",["",..._n],i)+(t.map(e=>Ze(e,`${e.ag} years old. About ${Ae(k.demand(e,jt()).apy)}${e.bids?`. <span class="good">You offered ${Ae(e.bids.apy)}</span>`:""}`)).join("")||'<p class="dim">Nobody available here.</p>')},trade(){let i=gt.tr||(gt.tr={w:null,a:[],b:[],ka:[],kb:[]}),e=`<label class="sm" for="tw">Trade with</label><select id="tw" data-c="tw" style="margin-bottom:12px"><option value="">Choose a team</option>${k.T.map((h,d)=>d).filter(h=>h!==jt()).sort((h,d)=>k.name(h,1).localeCompare(k.name(d,1))).map(h=>`<option value="${h}" ${i.w===h?"selected":""}>${ut(k.name(h,1))}</option>`).join("")}</select>`;if(i.w==null)return e+'<p class="dim">Pick a team, or open any player from another team and choose Trade for him.</p>';let n=h=>h.map(d=>k.P.get(d)).filter(Boolean),s=(h,d)=>k.picks.filter(u=>u.h===d&&h.includes(mo(u))),r={p:n(i.a),k:s(i.ka,jt())},a={p:n(i.b),k:s(i.kb,i.w)},o=k.trade(jt(),i.w,r,a,1),c=(h,d,u,f)=>`<div class="card"><h3>${h}</h3>${d.p.map(m=>`<div class="li"><span class="pos">${m.pos}</span><span class="g"><b>${ut(m.n)}</b><br><span class="dim sm">${m.ag} years old. ${Ae(Ie(m))} for ${m.c.y}y</span></span>${po(m)}<button class="x" aria-label="Remove" data-a="trm:${f}:${m.id}">\xD7</button></div>`).join("")}${d.k.map(m=>`<div class="li"><span class="g"><b>${ut(k.kn(m))}</b></span><button class="x" aria-label="Remove" data-a="trk:${f}:${mo(m)}">\xD7</button></div>`).join("")}<button class="b s w" data-a="tadd:${f}" style="margin-top:8px">Add</button></div>`,l=at(o.r*50,0,100);return e+`<div class="cols">${c("You send",r,jt(),"a")}${c(`${ut(k.name(i.w))} send`,a,i.w,"b")}</div><div class="card"><div class="row sp"><b>${!r.p.length&&!r.k.length&&!a.p.length&&!a.k.length?"Build an offer":o.r>=1?"They would accept this":o.r>.85?"Close. Add a little more":o.r>.6?"They want more":"Not interested"}</b></div><div class="bar" style="margin:9px 0 12px"><i style="width:${l}%"></i></div>${o.why?`<p class="bad sm">${ut(o.why)}</p>`:""}<button class="b w" data-a="tgo" ${o.r<1||o.why?"disabled":""}>Make the trade</button></div>`},short(){let i=k.short.map(t=>k.cls.find(e=>e.id===t)||k.P.get(t)).filter(Boolean);return i.length?i.map(t=>k.cls.includes(t)?Bl(t):Ze(t,t.t>=0?ut(k.name(t.t)):"Free agent")).join(""):'<p class="dim">Shortlist players from their profile. Your scouts will focus on them.</p>'},tab(){let i=vo(k.y);return`<div class="cols">${Object.keys(i).map(t=>`<div class="card"><h3>${t}</h3><table><tr><th>Team</th><th>W</th><th>L</th><th>T</th><th>PF</th><th>PA</th>${k.realRec(0)?"<th>Real</th>":""}</tr>${k.standings(t).map(e=>{let n=k.T[e].rec;return`<tr class="${e===jt()?"me":""}"><td><button data-a="tm:${e}">${ut(k.name(e))}</button></td>${n.map(s=>`<td>${s}</td>`).join("")}${k.realRec(0)?`<td class="dim nw">${(k.realRec(e)||[]).filter((s,r)=>r<2||s).join("-")}</td>`:""}</tr>`}).join("")}</table></div>`).join("")}</div>${k.realRec(0)?`<p class="dim sm">Real is how each team actually finished in ${k.y}.</p>`:""}`},sch(){let i=gt.sw||"My team",t=Math.max(...k.sch.map(r=>r.w)),e=gt.wk||Math.min(k.wk,t),n=r=>`<button class="li" ${r.hs==null?"disabled":`data-a="bx:${r.w}:${r.a}:${r.h}"`}><span class="pos">${r.po?"Playoff":"Wk "+r.w}</span><span class="g">${ut(k.name(r.a))} ${r.sb?"vs":"at"} ${ut(k.name(r.h))}</span><b class="nw">${r.hs==null?"":`${r.as}-${r.hs}${r.ot?" OT":""}`}</b></button>`,s=$s("sw",["My team","Every game"],i);return i==="My team"?s+k.sch.filter(r=>r.a===jt()||r.h===jt()).map(n).join(""):s+`<div class="row sp" style="margin-bottom:8px"><button class="b s" data-a="wk:${Math.max(1,e-1)}">Earlier</button><b>Week ${e}</b><button class="b s" data-a="wk:${Math.min(t,e+1)}">Later</button></div>`+k.sch.filter(r=>r.w===e).map(n).join("")},ld(){let i=k.T.flatMap(t=>t.pl).filter(t=>t.ss);return i.length?`<div class="cols">${[["Passing yards","py"],["Passing touchdowns","ptd"],["Rushing yards","ry"],["Receiving yards","rey"],["Tackles","tk"],["Sacks","sck"],["Interceptions","int"],["Field goals","fgm"]].map(([t,e])=>`<div class="card"><h3>${t}</h3>${i.filter(n=>n.ss[z[e]]>0).sort((n,s)=>s.ss[z[e]]-n.ss[z[e]]).slice(0,8).map(n=>`<button class="li" style="min-height:44px" data-a="p:${n.id}"><span class="pos">${k.ab(n.t)}</span><span class="g ${n.t===jt()?"good":""}"><b>${ut(n.n)}</b></span><b>${+n.ss[z[e]].toFixed(1)}</b></button>`).join("")}</div>`).join("")}</div>`:'<p class="dim">Leaders appear once games have been played.</p>'},news(){return k.news.length?k.news.slice(0,90).map(i=>`<div class="lg"><span class="dim sm">${i[0]}, ${i[3]&&i[3]!=="reg"&&i[3]!=="po"?"offseason":"week "+i[1]}</span><br>${ut(i[2])}</div>`).join(""):'<p class="dim">Signings, trades and firings around the league show up here.</p>'},hist(){let i=k.aw||[];return`<div class="card"><h3>Champions</h3>${k.champs.length?k.champs.slice().reverse().map(t=>`<div class="lg">${t[0]}: <b>${ut(Ks(t[1],t[0]).join(" "))}</b> beat ${ut(Ks(t[2],t[0])[1])} ${t[3]}-${t[4]}</div>`).join(""):'<p class="dim">No season finished yet.</p>'}</div>${i.length?`<div class="card"><h3>Latest awards</h3>${i.map(t=>`<div class="lg">${ut(t[0])}: <b>${ut(k.P.get(t[1])?.n||"")}</b></div>`).join("")}</div>`:""}<div class="card"><h3>Your seasons</h3>${ie().hist.length?ie().hist.slice().reverse().map(t=>`<div class="lg">${t[0]}: ${t[1]}-${t[2]}${t[3]?"-"+t[3]:""}${t[4]?`. ${ut(t[4])}`:""}</div>`).join(""):'<p class="dim">Your first season is still being written.</p>'}</div>${(k.tl||[]).length?`<div class="card"><h3>Timeline</h3>${k.tl.slice(-60).reverse().map(t=>`<div class="lg">${t[0]}: ${ut(t[1])}</div>`).join("")}</div>`:""}`}},K1=i=>{let t=tn(i);return(i.pos==="RB"||i.pos==="FB"?t[5]:t[4])??t[1]??0},zd={dbl:["Double their top receiver","A safety helps on whoever gets the most throws."],shadow:["Shadow with your best corner","He follows their top receiver all over the field."],spy:["Spy the quarterback","A linebacker stays with him instead of dropping back."]},Ol=()=>k.rfm!==0,Z1=i=>{if(!k.hm()||!Ol())return"";let t=k.game(jt()),e=t&&k.formFor(t.w,[t.h,t.a]);if(!e)return"";let n=(c,l)=>(c.a+c.t*(c.a||c.u!==1?.35:.2)+(c.u-1)*4)*Math.pow((l?.o||70)/82,2),s=[...e].map(([c,l])=>[k.P.get(c),n(l,k.P.get(c))]).filter(c=>c[0]&&c[0].o>=68&&!c[0].inj&&["QB","RB","WR","TE","EDGE","DT","LB","CB","S"].includes(c[0].pos)),r=(c,l)=>s.filter(h=>h[0].t===c&&(l>0?h[1]>3.5:h[1]<-3)).sort((h,d)=>(d[1]-h[1])*l).slice(0,3),a=(c,l)=>{let h=r(c,1),d=r(c,-1);return h.length||d.length?`<h3 style="margin:10px 0 2px">${l}</h3>`+h.map(([u])=>Ze(u,'<span class="good">Looks sharp this week</span>')).join("")+d.map(([u])=>Ze(u,'<span class="bad">Looks off this week</span>')).join(""):""},o=a(i,ut(k.name(i)))+a(jt(),"Your team");return o?`<div class="card"><h2>Form</h2><p class="dim sm" style="margin:3px 0 0">From practice and film. It's a lean, not a promise.</p>${o}</div>`:""},$d=(i,t,e=1)=>`<button class="b ${e?"s":""}" data-a="${i}">${t}</button>`;Hs.me=()=>{let i=k.car,t=ie(),e=i.s.slice().reverse(),n=i.w+i.l+i.t;return`<div class="card"><h2>${ut(i.n||"Your career")}</h2><p class="dim sm" style="margin:3px 0 10px">Coach of the ${ut(k.name(jt(),1))}. ${i.yr} year${i.yr===1?"":"s"} left on your contract.</p><div class="row sp sm"><span>Reputation</span><b>${k.repName()}</b></div><div class="bar"><i style="width:${i.rep}%"></i></div><div class="at" style="margin-top:12px"><div><span>Record</span><b>${i.w}-${i.l}${i.t?"-"+i.t:""}</b></div><div><span>Win rate</span><b>${n?Math.round((i.w+i.t/2)/n*100)+"%":"-"}</b></div><div><span>Playoffs</span><b>${i.pw}-${i.pl}</b></div><div><span>Titles</span><b>${i.ti}</b></div><div><span>Coach of the Year</span><b>${i.coy}</b></div><div><span>Teams</span><b>${new Set([...i.s.map(s=>s.ab),t.ab]).size}</b></div></div></div><div class="card"><h3>Season by season</h3>${e.length?`<table><tr><th>Season</th><th>Team</th><th>Record</th><th>Result</th></tr>${e.map(s=>`<tr><td>${s.y}</td><td>${ut(Ks(s.ab,s.y)[1])}</td><td>${s.w}-${s.l}${s.t?"-"+s.t:""}</td><td>${s.r||"Missed out"}</td></tr>`).join("")}</table>`:'<p class="dim">Your first season is still being written.</p>'}</div>${k.coy?`<p class="dim sm">Coach of the Year ${k.coy[0]}: ${ut(k.coy[1])}, ${ut(Ks(k.coy[2],k.coy[0])[1])}.</p>`:""}`};var J1=Hs.room;Hs.room=()=>{let i=k.caps(),t=k.capPow(),e=k.mnt(),n=s=>{let r=k.led(s);return r>=16?"Born leader":r>=12?"Good leader":r>=8?"Quiet leader":"Not a leader"};return`<div class="card"><h2>Captains</h2><p class="dim sm" style="margin:3px 0 6px">${t>.45?"They hold this team together. Your talks carry further and losing streaks hurt less.":t>.1?"A decent group. They help a little.":t>-.15?"They aren't making much difference.":"They're pulling the team down. Choose better leaders or cheer them up."}</p>${i.map(s=>Ze(s,`${n(s)}. <span class="${ii(s.mor)[1]}">${ii(s.mor)[0]}</span>`)).join("")||"<p>Nobody yet.</p>"}<div class="row wrap" style="margin-top:10px">${$d("capl","Change captains")}${$d("meet","Call a team meeting")}</div></div><div class="card"><h2>Mentors</h2><p class="dim sm" style="margin:3px 0 6px">Pair up to five young players with a veteran at the same position. Professional veterans teach good habits. Careless ones teach bad ones.</p>${e.map(([s,r])=>{let a=k.P.get(s),o=k.P.get(r),c=k.mentQ(a);return`<div class="li"><span class="pos">${o.pos}</span><span class="g"><b>${ut(o.n)}</b><br><span class="dim sm">learning from ${ut(a.n)}. <span class="${c>.25?"good":c<0?"bad":""}">${c>.6?"A great teacher":c>.25?"A good influence":c>=0?"Some use":"A bad influence"}</span></span></span><button class="x" aria-label="End pairing" data-a="mx:${r}">\xD7</button></div>`}).join("")}${e.length<5?$d("mny","Add a pairing"):""}</div>`+J1()};function Q1(i,t,e){let n=k.sch.find(p=>p.w===+i&&p.a===+t&&p.h===+e);if(!n||n.hs==null)return;let s=p=>ut(k.name(p)),r=vn(`${s(n.a)} ${n.as}, ${s(n.h)} ${n.hs}`,`<span class="dim">${n.po?n.sb?"Championship":"Playoffs":"Week "+n.w}, ${k.y}${n.ot?", overtime":""}</span>`);if(!n.b)return an(r+'<p style="margin-top:14px">This game was played before box scores were added, so only the result was kept.</p>');let[a,o,c]=n.b,l=c.map(p=>p.map(x=>[x[0],Od(x)])),h=p=>p.reduce((x,_)=>x+_,0),d="";if(a&&h(a[0])+h(a[1])===n.hs+n.as){let p=Math.max(a[0].length,a[1].length);d+=`<table style="margin:12px 0"><tr><th></th>${Array.from({length:p},(x,_)=>`<th>${_<4?_+1:"OT"}</th>`).join("")}<th>T</th></tr>${[[1,n.a,n.as],[0,n.h,n.hs]].map(([x,_,T])=>`<tr class="${_===jt()?"me":""}"><td>${s(_)}</td>${Array.from({length:p},(A,w)=>`<td>${a[x][w]||0}</td>`).join("")}<td><b>${T}</b></td></tr>`).join("")}</table>`}let u=p=>`${Math.floor(p/60)}:${String(Math.round(p%60)).padStart(2,"0")}`,f=(p,x)=>`<div class="cmp"><b>${x(o[1])}</b><span class="dim">${p}</span><b>${x(o[0])}</b></div>`;d+=`<div class="card" style="margin-top:12px"><div class="cmp"><b>${k.ab(n.a)}</b><span></span><b>${k.ab(n.h)}</b></div>${f("Total yards",p=>p[1])}${f("Passing",p=>p[2])}${f("Rushing",p=>p[3])}${f("First downs",p=>p[4])}${f("Third downs",p=>p[7]+"/"+p[8])}${f("Turnovers",p=>p[5])}${f("Sacks allowed",p=>p[6])}${f(o[0][9]+o[1][9]>40?"Penalty yards":"Penalties",p=>p[9])}${o[0][10]?f("Possession",p=>u(p[10])):""}</div>`;let m=n.mv&&Bd(k,n.mv);m&&(d+=`<p>Player of the game: <b>${ut(m)}</b>.</p>`);let b=[["Passing","pa",9,[["Cmp","pc"],["Att","pa"],["Yds","py"],["TD","ptd"],["Int","pi"],["Sck","sk"]],"py"],["Rushing","ra",6,[["Att","ra"],["Yds","ry"],["TD","rtd"]],"ry"],["Receiving","rc",9,[["Rec","rc"],["Tgt","tg"],["Yds","rey"],["TD","retd"]],"rey"],["Defense","tk",9,[["Tkl","tk"],["Sck","sck"],["Int","int"],["PD","pd"],["FF","ff"]],"tk"],["Kicking","fga",2,[["FG","fgm"],["Att","fga"],["XP","xpm"]],"fgm"]],g=p=>p[z.tk]+p[z.sck]*2.5+p[z.int]*4+p[z.pd]+p[z.ff]*2;for(let[p,x]of[[1,n.a],[0,n.h]]){d+=`<h2 style="margin:18px 0 6px">${s(x)}</h2>`;for(let[_,T,A,w,y]of b){let v=l[p].filter(I=>T==="tk"?g(I[1])>0:T==="fga"?I[1][z.fga]+I[1][z.xpa]>0:T==="rc"?I[1][z.tg]+I[1][z.rc]>0:I[1][z[T]]>0).sort((I,S)=>T==="tk"?g(S[1])-g(I[1]):S[1][z[y]]-I[1][z[y]]).slice(0,A);v.length&&(d+=`<div class="card"><h3>${_}</h3><table><tr><th></th>${w.map(I=>`<th>${I[0]}</th>`).join("")}</tr>${v.map(([I,S])=>`<tr><td><button data-a="p:${I}">${ut(Bd(k,I))}</button></td>${w.map(P=>`<td>${Math.round(S[z[P[1]]]*2)/2}</td>`).join("")}</tr>`).join("")}</table></div>`)}}an(r+d)}var pr={QB:[["Cmp","pc"],["Att","pa"],["Yds","py"],["TD","ptd"],["Int","pi"],["Rush","ry"]],RB:[["Att","ra"],["Yds","ry"],["TD","rtd"],["Rec","rc"],["Yds","rey"]],WR:[["Rec","rc"],["Tgt","tg"],["Yds","rey"],["TD","retd"]],K:[["FG","fgm"],["Att","fga"],["XP","xpm"]],D:[["Tkl","tk"],["Sck","sck"],["Int","int"],["PD","pd"]]};pr.FB=pr.RB;pr.TE=pr.WR;for(let i of["EDGE","DT","LB","CB","S"])pr[i]=pr.D;function tv(i){let t=pr[i.pos];if(!t)return"";let e=[];for(let n of k.sch)if(n.b)for(let s of[0,1]){let r=n.b[2][s].find(a=>a[0]===i.id);if(r){let a=s?n.as:n.hs,o=s?n.hs:n.as;e.push([n,s?n.h:n.a,s,a,o,Od(r)])}}return e.length?`<div class="card sc"><h3>Game by game</h3><table><tr><th>Week</th><th style="text-align:left">Result</th>${t.map(n=>`<th>${n[0]}</th>`).join("")}</tr>${e.reverse().map(([n,s,r,a,o,c])=>`<tr><td>${n.po?"P":n.w}</td><td class="nw" style="text-align:left"><button data-a="bx:${n.w}:${n.a}:${n.h}">${a>o?"W":a<o?"L":"T"} ${a}-${o} ${r&&!n.sb?"at ":""}${k.ab(s)}</button></td>${t.map(l=>`<td>${Math.round(c[z[l[1]]]*2)/2}</td>`).join("")}</tr>`).join("")}</table></div>`:""}function vp(i){let t=Il[i];an(`<div class="stp"><p class="dim sm">${i+1} of ${Il.length}</p><h1>${t[0]}</h1><p>${t[1]}</p><div class="row" style="margin-top:20px">${i<Il.length-1?`<button class="b" style="flex:1" data-a="step:${i+1}">Next</button><button class="b s" data-a="step:end">Skip</button>`:'<button class="b w" data-a="step:end">Start coaching</button>'}</div></div>`)}var ev=()=>{let i=Gs("sm_ck");if(i==="x"||!k)return"";let t=(i||"").split(",");return Ll.every(e=>t.includes(e[0]))?(Gs("sm_ck","x"),""):`<div class="card"><div class="row sp"><h2>Getting started</h2><button class="x" aria-label="Hide" data-a="ckx">\xD7</button></div>${Ll.map(e=>`<button class="li" data-a="ck:${e[0]}"><span class="ckb ${t.includes(e[0])?"on":""}" aria-hidden="true">${t.includes(e[0])?"\u2713":""}</span><span class="g"><b>${e[1]}</b>${e[2]?`<br><span class="dim sm">${e[2]}</span>`:""}</span></button>`).join("")}</div>`},Fl=i=>{let t=Gs("sm_ck")||"";t==="x"||t.split(",").includes(i)||Ll.some(e=>e[0]===i)&&Gs("sm_ck",t?t+","+i:i)},nv=Hs.home;Hs.home=()=>ev()+nv();var iv=()=>{let i=ie().tac.opp||{};return Object.keys(zd).map(t=>`<button class="li" data-a="ot:${t}"><span class="g"><b>${zd[t][0]}</b><br><span class="dim sm">${zd[t][1]}</span></span><b class="${i[t]?"good":"dim"}">${i[t]?"On":"Off"}</b></button>`).join("")};function sv(i){let t=k.report(i),e=k.T[i],n=ie().tac.opp||{},s=(a,o,c)=>`<div style="flex:1"><div class="row sp sm"><span>${a}</span><span>${o}</span></div><div class="bar"><i style="width:${c}%"></i></div></div>`,r=t.qb&&tn(t.qb);return`<div class="card"><h2>${ut(k.name(i,1))}</h2><p class="dim sm">${fr(e)}. ${ut(e.tac.os)} offense, ${ut(e.tac.ds)} defense.</p>${s("Run","Pass",e.tac.ps)}<div style="height:8px"></div>${s("Short","Deep",e.tac.dp)}<div style="height:8px"></div>${s("Zone","Man",e.tac.man)}</div><div class="card"><h3>What your analysts say</h3>${t.tip.map(([a,o])=>`<p>${ut(o)}${a?` <button class="acc" style="font-weight:700;color:var(--acc);min-height:32px" data-a="ot:${a}">${n[a]?"On. Turn off":"Turn on"}</button>`:""}</p>`).join("")}</div><div class="card"><h3>Defensive instructions</h3>${iv()}</div>${Z1(i)}<div class="card"><h3>Players to watch</h3>${t.qb?Ze(t.qb,`Scrambles on ${Math.round(r[0]/10)}% of dropbacks`):""}${t.rb?Ze(t.rb,`${Math.round(tn(t.rb)[4]??tn(t.rb)[0])}% of the carries`):""}${t.rc?Ze(t.rc,`${Math.round(K1(t.rc))}% of the throws`):""}${t.rs?Ze(t.rs,"Their best pass rusher"):""}</div><div class="card"><h3>Unit ranks</h3><table>${t.U.map(a=>`<tr><td>${a[0]}</td><td class="${a[1]<=8?"bad":a[1]>k.T.length-8?"good":""}">${a[1]} of ${k.T.length}</td></tr>`).join("")}</table></div>`}var rv=()=>`<h2 style="margin:20px 0 4px">Individual training</h2><p class="dim sm">Up to 8 players. Younger and more professional players gain faster. Set it from a player's profile.</p>${ie().pl.filter(t=>t.tf).map(t=>Ze(t,`${xo[t.tf]}${t.gr&&t.gr[t.tf]?`, up ${(t.gr[t.tf]/5).toFixed(1)} so far`:", just started"}`)).join("")||"<p>Nobody yet.</p>"}`,_p=[["pa","Att"],["pc","Cmp"],["py","Yds"],["ptd","TD"],["pi","Int"],["ra","Rush"],["ry","Yds"],["rtd","TD"],["rc","Rec"],["rey","Yds"],["retd","TD"],["tks","Tkl"],["tka",""],["sck","Sack"],["int","Int"],["pd","PD"],["fgm","FG"],["fga","Att"]];function av(i){let t=k.real(i);if(!t||!t.length)return"";let e={QB:[0,1,2,3,4,5,6],RB:[5,6,7,8,9,10],FB:[5,6,8,9],WR:[8,9,10],TE:[8,9,10],K:[16,17],EDGE:[11,13,14,15],DT:[11,13,14,15],LB:[11,13,14,15],CB:[11,13,14,15],S:[11,13,14,15]}[i.pos];if(!e)return"";let n=i.ss,s=a=>{if(!n)return 0;if(a===11)return n[z.tk];let o=_p[a][0];return n[z[o]]||0},r=a=>{let o=t[a]||0;return a===13?o/2:a===11?o+(t[12]||0)/2:o};return`<div class="card sc"><h3>His real ${k.y}</h3><table><tr><th></th>${e.map(a=>`<th>${_p[a][1]}</th>`).join("")}</tr><tr><td>Real</td>${e.map(a=>`<td>${Math.round(r(a)*2)/2}</td>`).join("")}</tr><tr><td>Your league</td>${e.map(a=>`<td>${Math.round(s(a)*2)/2}</td>`).join("")}</tr></table></div>`}var bp=i=>{let t=tn(i);return i.pos==="QB"?`Scrambles on ${Math.round(t[0]/10)}% of dropbacks and has about ${((t[1]||0)/10).toFixed(1)} designed runs a game. ${t[2]>6?"Throws deep often.":t[2]<-6?"Keeps it short.":"Mixes his throws."}`:i.pos==="RB"?`Takes ${Math.round(t[4]??t[0])}% of the carries and ${Math.round(t[5]??t[1]??0)}% of the throws.`:i.pos==="WR"||i.pos==="TE"?`Gets ${Math.round(t[4]??t[1]??0)}% of the throws. ${t[2]>7?"Runs deep routes.":t[2]<-7?"Works underneath.":"Works at every depth."}`:""},mo=i=>`${i.y}-${i.r}-${i.o}`,Bl=i=>{let[t,e]=k.est(i,"pt");return`<button class="li" data-a="p:${i.id}"><span class="pos">${i.br}<br>${i.pos}</span><span class="g"><b>${ut(i.n)}</b>${k.short.includes(i.id)?' <span class="good sm">Shortlisted</span>':""}<br><span class="dim sm">${k.col(i)?ut(k.col(i))+". ":""}Ceiling ${t===e?t:t+"-"+e}</span></span>${po(i)}</button>`};function ov(){let i=k.dl[k.dp],t=k.onClock(),e=gt.df||"",n=`<div class="card">${i?`<h2>Pick ${k.dp+1}, round ${i.r}</h2><p>${t?"You're on the clock.":`${ut(k.name(i.h,1))} are picking.`}</p><div class="row wrap">${t?'<button class="b s" data-a="dauto">Pick for me</button>':'<button class="b" data-a="dnext">Next pick</button><button class="b s" data-a="dsim">To my pick</button>'}</div>`:'<h2>The draft is over</h2><p>Undrafted players are now free agents.</p><button class="b" data-a="go">Go to camp</button>'}</div>`,s=k.dl.map((r,a)=>[r,a]).filter(([r,a])=>a>=k.dp&&k.human(r.h)).slice(0,8);return n+=`<p class="dim sm">Your picks: ${s.map(([r,a])=>a+1).join(", ")||"none left"}</p>`,i&&(n+=$s("df",["",..._n],e)+k.cls.filter(r=>!e||r.pos===e).slice(0,40).map(r=>t?`<div class="row" style="gap:6px"><div style="flex:1">${Bl(r)}</div><button class="b" data-a="dpick:${r.id}">Draft</button></div>`:Bl(r)).join("")),n+='<h2 style="margin:18px 0 4px">Picks so far</h2>'+k.dn.slice().reverse().slice(0,60).map(r=>{let a=k.P.get(r[3]);return a?`<button class="li" data-a="p:${a.id}"><span class="pos">${r[0]}</span><span class="g ${k.human(r[2])?"good":""}"><b>${ut(a.n)}</b><br><span class="dim sm">${ut(k.name(r[2]))}, ${a.pos}</span></span></button>`:""}).join(""),n}var an=i=>{Zt("#sheet>div").innerHTML=i,Zt("#sheet>div").scrollTop=0,Zt("#sheet").classList.add("on")},en=()=>{hp(),Zt("#sheet").classList.remove("on")},vn=(i,t="")=>`<div class="row sp"><div><h1>${i}</h1>${t}</div><button class="x" aria-label="Close" data-a="shut">\xD7</button></div>`,Ge=i=>k.P.get(+i)||k.cls.find(t=>t.id===+i);function ho(i){let t=Ge(i);if(!t)return;gt.sel=t.id;let e=dn(t),n=k.kno(t),s=t.t===jt(),r=k.cls.includes(t),a=b=>(n>=97,e[b]/5),o=n>=97?0:(1-n/100)*3.4,c=b=>{let g=at(Math.round(e[b]/5),1,20),p=g,x=g>=16?"good":g>=12?"":g>=8?"mid":"bad";if(o>.6){let _=((t.id*31+b.charCodeAt(0)*7+b.charCodeAt(2))%7/7-.5)*o*1.2,T=at(Math.round(g+_-o/2),1,20),A=at(Math.round(g+_+o/2),1,20);p=T===A?T:T+"-"+A}return`<div><span>${xo[b]}</span><b class="${x}">${p}</b></div>`},l=[...ns[t.pos],"spd","acc","str","agi","sta"],[h,d]=k.est(t,"pt"),u=vn(ut(t.n),`<span class="dim">${ha[t.pos]}${t.t>=0?", "+ut(k.name(t.t)):r?", draft prospect":", free agent"}${t.no&&t.t>=0?", #"+t.no:""}</span>`);u+=`<div class="row" style="margin:12px 0;gap:20px"><div>${po(t).replace('class="ov','style="font-size:30px" class="ov')}<br><span class="dim sm">Rating</span></div><div class="sm">${t.ag} years old, ${Math.floor(t.h/12)}'${t.h%12}", ${t.w} lb<br>${k.col(t)?ut(k.col(t))+"<br>":""}${t.dy?t.pkN||t.pk&&!r?`Drafted ${t.dy}, pick ${t.pkN||t.pk}`:r?`Ranked ${t.br} in the class`:`Undrafted, ${t.dy}`:""}</div></div>`,u+=`<p class="sm">${Wn[t.pos][t.ar%Wn[t.pos].length][0]}. ${t.ag<27||r?`Ceiling ${h===d?h:h+"-"+d}. `:""}${s?`${_r(t)}, <span class="${ii(t.mor)[1]}">${ii(t.mor)[0].toLowerCase()}</span>.`:`Scouted ${Math.round(n)}%.`}</p>${bp(t)&&!r?`<p class="sm">${bp(t)}</p>`:""}<div class="card"><h3>Attributes</h3><div class="at">${l.map(c).join("")}</div></div>`;let f=[];if(s?f.push(["neg","Offer contract"],...k.phase==="resign"&&t.c.y<=1&&ie().tg!==k.y?[["tag","Franchise tag"]]:[],...t.ps?[["psu","Promote"]]:[],["talkto","Talk"],["tr","Train"],["shop","Trade him"],["restr","Restructure"],["cut","Release"]):r?f.push(["sl",k.short.includes(t.id)?"Remove from shortlist":"Shortlist"]):t.t>=0?f.push(["tfor","Trade for him"],["sl",k.short.includes(t.id)?"Remove from shortlist":"Shortlist"]):f.push(t.wv?["clm",k.clm.includes(t.id)?"Cancel claim":"Claim off waivers"]:["neg",k.phase==="fa"?"Make an offer":"Sign"],["sl",k.short.includes(t.id)?"Remove from shortlist":"Shortlist"]),u+=`<div class="row wrap" style="margin-bottom:12px">${f.map(([b,g],p)=>`<button class="b ${p?"s":""}" data-a="${b}:${t.id}">${g}</button>`).join("")}</div>`,t.c){let b=k.cutCost(t);u+=`<div class="card"><h3>Contract</h3><p>${Ae(Ie(t))} against the cap this year, ${t.c.y} year${t.c.y>1?"s":""} left.</p>${s?`<p class="dim sm" style="margin:0">Releasing him leaves ${Ae(b.dead)} in dead money and ${b.save>=0?"saves "+Ae(b.save):"costs an extra "+Ae(-b.save)} this year.</p>`:""}</div>`}u+=av(t)+tv(t),t.hon&&(u+=`<div class="card"><h3>Honors</h3>${t.hon.map(b=>`${b[0]} ${ut(b[1])}`).join("<br>")}</div>`);let m=[...t.cs||[]];if(t.ss){let b=t.ss,g=p=>Math.round(b[z[p]]*2)/2;m.push([k.y,g("pa"),g("pc"),g("py"),g("ptd"),g("pi"),g("ra"),g("ry"),g("rtd"),g("rc"),g("rey"),g("retd"),g("tk"),0,g("sck")*2,g("int"),g("pd"),g("fgm"),g("fga")])}if(m.length){let b={QB:[["Cmp",2],["Att",1],["Yds",3],["TD",4],["Int",5],["Rush",7]],RB:[["Att",6],["Yds",7],["TD",8],["Rec",9],["Yds",10]],WR:[["Rec",9],["Yds",10],["TD",11]],K:[["FG",17],["Att",18]],D:[["Tkl",12],["Sack",14],["Int",15],["PD",16]]},g=b[t.pos]||(t.pos==="TE"?b.WR:t.pos==="FB"?b.RB:["EDGE","DT","LB","CB","S"].includes(t.pos)?b.D:null);g&&(u+=`<div class="card sc"><h3>Career</h3><table><tr><th>Season</th>${g.map(p=>`<th>${p[0]}</th>`).join("")}</tr>${m.slice().reverse().map(p=>`<tr><td>${p[0]}</td>${g.map(x=>{let _=p[x[1]]||0;return x[1]===14&&(_/=2),x[1]===12&&(_+=p[13]||0),`<td>${Math.round(_*10)/10}</td>`}).join("")}</tr>`).join("")}</table></div>`)}an(u)}function cv(i){let t=Ge(i),e=k.demand(t,jt()),n=gt.of&&gt.of.id===t.id?gt.of:gt.of={id:t.id,apy:+e.apy.toFixed(2),yr:e.yr,gt:40},s=k.cap>150?.1:.05,r=+Pn(k).toFixed(2);an(vn("Contract offer",`<span class="dim">${ut(t.n)}, ${t.pos}, ${t.ag} years old</span>`)+`<p style="margin-top:12px">His agent is asking for about <b>${Ae(e.apy)}</b> a year for ${e.yr} year${e.yr>1?"s":""}. You have ${Ae(k.room(jt())+(t.t===jt()?Ie(t):0))} to work with.</p><div class="card"><label for="oa"><b>Per year</b> <span id="oav">${Ae(n.apy)}</span></label><input id="oa" type="range" min="${r}" max="${Math.max(e.apy*1.8,r*3).toFixed(2)}" step="${s/2}" value="${n.apy}" data-o="apy"><label for="oy"><b>Years</b> <span id="oyv">${n.yr}</span></label><input id="oy" type="range" min="1" max="6" value="${n.yr}" data-o="yr"><label for="og"><b>Guaranteed</b> <span id="ogv">${n.gt}%</span></label><input id="og" type="range" min="0" max="90" step="5" value="${n.gt}" data-o="gt"><p class="dim sm" style="margin:6px 0 0">Guarantees win players over, but leave dead money if you move on early.</p></div><p id="ot" role="status"></p><button class="b w" data-a="oput:${t.id}">Send offer</button>`)}function Mp(i,t){let e=Ge(i);an(vn("Talk to "+ut(e.n),`<span class="dim">${_r(e)}, ${ii(e.mor)[0].toLowerCase()}</span>`)+(t?`<p style="margin-top:12px">${{contract:"\u201CI want to know my future is here. Can we get a deal done?\u201D",play:"\u201CI should be on the field more. What do I have to do?\u201D",losing:"\u201CI came here to win. Where is this going?\u201D",holdout:"\u201CI've outplayed this deal. I'll be back when it's fixed.\u201D"}[t]}</p>`:'<p style="margin-top:12px" class="dim">You can have one conversation with a player each week.</p>')+(t?[...t!=="losing"?[["promise",t==="contract"||t==="holdout"?"I'll get you a new deal. Come back to work.":"You'll play more. I promise."]]:[],["explain","Let me explain how I see it."],["firm","That's not up for discussion."]]:[["praise","You've been playing well."],["push","I need more from you."],["explain","I want you to know where you stand."]]).map(([n,s])=>`<button class="li" data-a="say:${e.id}:${t||""}:${n}"><span class="g"><b>\u201C${s}\u201D</b></span></button>`).join(""))}function wp(i){let t=i.at||0,e=i.qs[t];if(!e){i.dn=1,en(),Bt(1);return}an(vn("Press conference",`<span class="dim">Question ${t+1} of ${i.qs.length}</span>`)+`<h2 style="margin:18px 0 8px">\u201C${ut(e.q)}\u201D</h2>`+e.a.map((n,s)=>`<button class="li" data-a="ans:${i.id}:${s}"><span class="g"><b>${ut(n[0])}</b></span></button>`).join(""))}function lv(i){let t=gt.tr,e=i==="a"?jt():t.w,n=i==="a"?t.a:t.b,s=i==="a"?t.ka:t.kb;an(vn(i==="a"?"Offer from your team":"Ask for")+`<h3 style="margin:12px 0 2px">Draft picks</h3>${k.picks.filter(r=>r.h===e&&!s.includes(mo(r))).sort((r,a)=>r.y-a.y||r.r-a.r).map(r=>`<button class="li" style="min-height:44px" data-a="tk:${i}:${mo(r)}"><span class="g"><b>${ut(k.kn(r))}</b></span></button>`).join("")}<h3 style="margin:16px 0 2px">Players</h3>${[...k.T[e].pl].filter(r=>!n.includes(r.id)).sort((r,a)=>a.o-r.o).map(r=>Ze(r,`${r.ag} years old. ${Ae(Ie(r))} for ${r.c.y}y`,"tp:"+i)).join("")}`)}function hv(i){let t=k.T[i];an(vn(ut(k.name(i,1)),`<span class="dim">${fr(t)}. ${ut(t.coach||"")}</span>`)+`<p style="margin-top:10px">${ut(t.tac.os)} offense, ${ut(t.tac.ds)} defense. ${Ae(k.room(i))} in cap space.</p>`+[...t.pl].sort((e,n)=>_n.indexOf(e.pos)-_n.indexOf(n.pos)||n.o-e.o).map(e=>Ze(e,`${e.ag} years old`)).join(""))}var fo=0,Hd=async(i,t)=>{if(!fo){fo=1,an(`<h2>${i}</h2><div class="bar" style="margin:14px 0 8px"><i id="pb" style="width:4%"></i></div>`),await new Promise(e=>setTimeout(e,30));try{await t(e=>{let n=Zt("#pb");n&&(n.style.width=e*100+"%")})}catch(e){console.error(e),Wt("Something went wrong: "+e.message)}fo=0,en(),Bt()}},Gd=()=>(Fl("play"),Hd("Playing the other games",async i=>{await k.simOthers(i),await k.endWeek(),await qe(),k.phase==="resign"&&k.champ===jt()&&gt.pty!==k.y&&(gt.pty=k.y,setTimeout(()=>kd(k,()=>Bt()),50))})),ur={tab(i){gt.tab=i,Bt()},sub(i){gt.sub[gt.tab]=i,Fl(gt.tab+":"+i),Bt()},f(i){gt.f=i,Bt()},df(i){gt.df=i,gt.dn=60,Bt(1)},ff(i){gt.ff=i,Bt()},sw(i){gt.sw=i,Bt()},wk(i){gt.wk=+i,Bt(1)},more(){gt.dn=(gt.dn||60)+80,Bt(1)},p(i){ho(i)},shut:en,tm(i){hv(+i)},team(i){nn.ab=i,oa()},hist(i){nn.hist=i,oa()},async newgame(){let i=Zt("[data-a=newgame]");i.disabled=1,i.textContent="Setting up the league",await new Promise(t=>setTimeout(t,30)),k=await new hi().create(nn.y,nn.ab,nn.hist,Math.floor(Math.random()*4e9),nn.n),Gs("sm_n",nn.n),aa="s"+Date.now(),await qe(),lo(),Gs("sm_g")||vp(0)},async load(i){let t=await wl(i);if(!t)return Wt("That save could not be opened.");k=hi.load(t),aa=i,await Ce(k.y),await k.upgrade(),lo()},async delsave(i){if(gt.dl!==i)return gt.dl=i,Wt("Tap \xD7 again to delete this save for good.");await Md(i),oa()},async export(i){k&&i===aa&&await qe();let t=await wl(i),e=await vd(t),n=document.createElement("a"),s=new File([e],`sunday-manager-${Date.now()}.save`,{type:"application/octet-stream"});if(navigator.canShare?.({files:[s]})&&/iP|Android/.test(navigator.userAgent)){try{await navigator.share({files:[s]})}catch{}return}n.href=URL.createObjectURL(e),n.download=s.name,n.click()},import(){let i=document.createElement("input");i.type="file",i.onchange=async()=>{try{let t=await _d(i.files[0]),e=hi.load(t);await Ce(e.y),await e.upgrade(),k=e,aa="s"+Date.now(),await qe(),lo()}catch{Wt("That file isn't a Sunday Manager save.")}},i.click()},async menu(){await qe(),k=null,oa()},go(){if(k.fired)return uv();if(k.phase==="reg"||k.phase==="po")return k.game(jt())?ur.play():Gd();if(k.phase==="draft"&&k.dp<k.dl.length)return gt.tab="rec",gt.sub.rec="draft",Bt();if(k.phase==="pre"&&k.preGame())return ur.play();if(k.phase==="camp"&&ie().pl.length>90)return Wt(`Release ${ie().pl.length-90} more. The camp limit is 90.`);if(k.phase==="cuts"){let t=k.rosterOK();if(t)return gt.tab="squad",gt.sub.squad="ros",Bt(),Wt(t);if(k.room(jt())<0)return Wt("You're over the salary cap. Release or restructure players first.")}let i=k.phase;Hd(i==="cuts"?"Starting the season":"Moving on",async()=>{await k.advanceOff(),k.phase==="draft"||k.phase==="fa"||k.phase==="predraft"?(gt.tab="rec",gt.sub.rec=k.phase==="fa"?"fa":"draft"):gt.tab="home",await qe()})},play(){let i=k.preGame&&k.preGame();if(i){let s=k.mkPre(i);return Cl(k,i,s,(r,a)=>{k.preFinish(a,r),qe(),Bt()})}let t=k.game(jt());if(!t)return;let e=k.rosterOK();if(e)return gt.tab="squad",gt.sub.squad="ros",Bt(),Wt(e);k.room(jt())<-.01&&k.phase==="reg"&&k.wk;let n=k.mkGame(t);Cl(k,t,n,(s,r)=>{k.finish(r,s),Gd()})},skipre(){Hd("Playing the preseason",async()=>{await k.advanceOff(),await qe()})},quick(){let i=k.preGame&&k.preGame();if(i){let s=k.mkPre(i).run();return k.preFinish(i,s),Wt(`${k.ab(i.a)} ${s.sc[1]}, ${k.ab(i.h)} ${s.sc[0]}`),qe(),Bt()}let t=k.rosterOK();if(t)return gt.tab="squad",gt.sub.squad="ros",Bt(),Wt(t);let e=k.game(jt()),n=k.mkGame(e).run();k.finish(e,n),Wt(`${k.ab(e.a)} ${n.sc[1]}, ${k.ab(e.h)} ${n.sc[0]}`),Gd()},form(){k.rfm=Ol()?0:1,Bt(1),qe()},bx(i,t,e){Q1(i,t,e)},step(i){if(i==="end")return Gs("sm_g","1"),en();vp(+i)},ck(i,t){if(i==="play")return ur.go();Fl(i+":"+t),gt.tab=i,gt.sub[i]=t,Bt()},ckx(){Gs("sm_ck","x"),Bt(1)},help(i){if(i==null)return an(vn("Help")+'<button class="li" data-a="step:0" style="margin-top:10px"><span class="g"><b>Quick tour</b><br><span class="dim sm">The basics in six short pages</span></span></button>'+Dl.map((t,e)=>`<button class="li" data-a="help:${e}"><span class="g"><b>${t[0]}</b></span></button>`).join("")+'<button class="li" data-a="phone"><span class="g"><b>Phone check</b><br><span class="dim sm">Tests saving, 3D speed and sound, and lists any errors</span></span></button>');an(vn(Dl[+i][0])+`<div style="margin-top:12px">${Dl[+i][1]}</div><button class="b s" data-a="help">All topics</button>`)},async phone(){let i=(n,s)=>an(vn("Phone check")+`<div style="margin-top:10px">${n.map(r=>`<div class="li"><span class="g"><b>${r[0]}</b></span><span class="${r[2]?"":"bad"}" style="text-align:right">${ut(r[1])}</span></div>`).join("")}</div>${s?`${co().length?`<div class="card sm" style="margin-top:12px">${co().map(ut).join("<br>")}</div>`:""}<button class="b w" style="margin-top:12px" data-a="pcopy">Copy the report</button>`:'<p class="dim" style="margin-top:12px">Testing. This takes a few seconds.</p><canvas id="tst" style="width:100%;height:190px;display:block;border-radius:10px"></canvas>'}`),t=null,e=await yp(n=>i(n),async()=>{t=Zt("#tst");let n=m=>({k:m,n:di[m][1],c1:di[m][2],c2:di[m][3]}),s=new lr(t);s.setup({home:n("KC"),away:n("SF"),wx:"Clear",night:1,y:2026});let r=new Int16Array(44),a=new Int16Array(44),o=new Uint8Array(22).fill(1);for(let m=0;m<22;m++)r[m*2]=(m<11?44:56)*100,a[m*2]=(m<11?46:54)*100,r[m*2+1]=a[m*2+1]=(8+m%11*3.7)*100;let c=[],l=[];for(let m=0;m<40;m++)c.push([m%2?a:r,o]),l.push([50,26,1,-1]);s.load({T:c,B:l,players:[]},{dir:1,offHome:!0,los:50,fd:60});let h=0,d=0,u=0,f=await new Promise(m=>{let b=g=>{d||(d=u=g);let p=(g-u)/1e3;u=g,s.frame((g-d)/1e3%3.8,p),h++,g-d<2600?requestAnimationFrame(b):m(Math.round((h-1)/((g-d)/1e3)))};requestAnimationFrame(b)});return s.dispose(),f},()=>ee.state==="running"?"On":ee.state==="suspended"?"Ready. Starts with a match":"Starts with a match. Check the silent switch",async()=>{await bd("_t",{team:"",ph:"",rec:"",at:0},"{}");let n=await wl("_t");if(await Md("_t"),n!=="{}")throw Error("The test save came back wrong")});gt.pr=e,i(e,1)},async pcopy(){let i=gt.pr.map(t=>t[0]+": "+t[1]).join(`
`)+(co().length?`
`+co().join(`
`):"");try{await navigator.clipboard.writeText(i),Wt("Copied. Paste it to me in the chat.")}catch{Wt("Couldn't copy. Take a screenshot instead.")}},capl(){let i=[...ie().pl].filter(t=>!t.ps).sort((t,e)=>k.led(e)-k.led(t)||e.o-t.o).slice(0,24);an(vn("Captains",'<span class="dim">Up to four. Taking it away upsets a player.</span>')+i.map(t=>{let e=k.led(t),n=(ie().caps||[]).includes(t.id);return`<button class="li" data-a="cap:${t.id}"><span class="pos">${t.pos}</span><span class="g"><b>${ut(t.n)}</b><br><span class="dim sm">${e>=16?"Born leader":e>=12?"Good leader":e>=8?"Quiet leader":"Not a leader"}. ${ii(t.mor)[0]}</span></span>${n?'<b class="good">Captain</b>':""}</button>`}).join(""))},cap(i){Wt(k.setCap(+i)),ur.capl(),Bt(1),qe()},meet(){Wt(k.meet()),Bt(1),qe()},mny(){let i=new Set(k.mnt().map(e=>e[1])),t=ie().pl.filter(e=>e.ag<=24&&!i.has(e.id)&&ie().pl.some(n=>k.mentOK(n,e))).sort((e,n)=>n.pt-e.pt);an(vn("Who needs a mentor?")+(t.map(e=>Ze(e,`${e.ag} years old`,"mnv")).join("")||'<p style="margin-top:12px">Nobody fits. You need a player aged 24 or under and a veteran at his position.</p>'))},mnv(i){let t=Ge(i),e=ie().pl.filter(n=>k.mentOK(n,t)).sort((n,s)=>k.mentQ(s)-k.mentQ(n));gt.my=t.id,an(vn("Who should teach him?",`<span class="dim">${ut(t.n)}</span>`)+e.map(n=>{let s=k.mentQ(n);return Ze(n,`${n.ag} years old. ${_r(n)}. <span class="${s>.25?"good":s<0?"bad":""}">${s>.6?"A great teacher":s>.25?"A good influence":s>=0?"Some use":"A bad influence"}</span>`,"mnd")}).join(""))},mnd(i){(ie().mnt??=[]).push([+i,gt.my]),en(),Wt("They'll start working together this week."),Bt(1),qe()},mx(i){ie().mnt=ie().mnt.filter(t=>t[1]!==+i),Bt(1),qe()},msg(i){let t=k.inbox.find(e=>e.id===+i);if(t){if(t.act&&!t.dn){if(t.a==="press")return wp(t);if(t.a==="job"){if(k.phase!=="resign")return t.dn=1,Bt(1);let e=k.T[t.k];return an(vn(ut(k.name(t.k,1)))+`<p style="margin-top:12px">${ut(t.b)}</p><p>${ut(e.tac.os)} offense, ${ut(e.tac.ds)} defense. ${Ae(k.room(t.k))} in cap space.</p><h3 style="margin:12px 0 2px">Their best players</h3>${[...e.pl].sort((n,s)=>s.o-n.o).slice(0,6).map(n=>Ze(n,`${n.ag} years old`)).join("")}<div class="row" style="margin-top:14px"><button class="b" style="flex:1" data-a="jtake:${t.id}">Take the job</button><button class="b s" data-a="nodeal:${t.id}">Stay where you are</button></div>`)}if(t.a==="talk")return!Ge(t.p)||Ge(t.p).t!==jt()?(t.dn=1,Bt(1)):(gt.mt=t,Mp(t.p,t.why));if(t.a==="hoff")return dv(t);if(t.a==="trade")return t.dn=1,Ge(t.p)?.t===jt()?(gt.tr={w:t.from,a:[t.p],b:[],ka:[],kb:t.k.map(n=>n.join("-"))},gt.tab="rec",gt.sub.rec="trade",Bt()):Wt("That offer is no longer available.")}t.p&&Ge(t.p)&&ho(t.p)}},ans(i,t){let e=k.inbox.find(s=>s.id===+i),n=e.qs[e.at||0];k.answer(n,n.a[+t][1]),e.at=(e.at||0)+1,wp(e)},talkto(i){if(Ge(i).tk===k.y*100+k.wk)return Wt("You already spoke this week.");Mp(i)},say(i,t,e){let n=Ge(i),s=k.talk(n,t,e);gt.mt&&(gt.mt.dn=1,gt.mt=null),en(),Wt(s),Bt(1)},up(i){let t=Ge(i),e=ie(),n=vi(e,t.pos).map(r=>r.id),s=n.indexOf(t.id);[n[s-1],n[s]]=[n[s],n[s-1]],e.tac.depth[t.pos]=n,Bt(1)},autodep(){ie().tac.depth={},Bt(1)},trn(i){ie().trn=i,Bt(1)},os(i){let t=ie().tac;t.os=i,t.ps=fn[i].ps,t.dp=fn[i].dp,t.gun=fn[i].f.Spread>1?70:35,Bt(1)},ds(i){let t=ie().tac;t.ds=i,t.man=zn[i].man,t.bl=zn[i].bl||24,Bt(1)},rep(){Fl("tac:opp"),gt.tab="tac",gt.sub.tac="opp",Bt()},ot(i){let t=ie().tac;t.opp={...t.opp||{}},t.opp[i]=!t.opp[i],Bt(1)},hb(i){let t={Points:"pts",Yards:"yd","Yards per play":"ypp","Passing yards":"py","Rushing yards":"ry","Third down %":"td3",Turnovers:"to",Sacks:"sk"};gt.hb=t[i],Bt(1)},hz(i){gt.hz=i==="Defense"?1:0,Bt(1)},hire(i){let t=k.pool[+i];if(!k.hire(+i))return Wt("That's over your wage budget.");Wt(`${t.n} joins your staff.`),Bt(1),qe()},tr(i){let t=Ge(i);an(vn("Train "+ut(t.n),'<span class="dim">Pick one thing to work on</span>')+[...ns[t.pos],"str","agi","sta"].map(e=>`<button class="li" data-a="trs:${t.id}:${e}"><span class="g"><b>${xo[e]}</b></span><span class="sm">${at(Math.round(dn(t)[e]/5),1,20)}</span>${t.tf===e?'<b class="good">Now</b>':""}</button>`).join("")+(t.tf?`<button class="b s w" style="margin-top:12px" data-a="trs:${t.id}:">Stop training</button>`:""))},trs(i,t){let e=Ge(i);if(t&&!e.tf&&ie().pl.filter(n=>n.tf).length>=8)return Wt("You already have 8 players on individual plans.");e.tf=t||null,ho(i),Bt(1)},pd(i,t){op(k,i,t)},pf(i){gt.pf=i,Bt(1)},rk(i){gt.rk=Object.keys(ei).find(t=>ei[t]===i),Bt(1)},rm(i){gt.rm=i,Bt(1)},rpt(i){let t=k.reps.find(e=>e.id===+i);t&&an(vn(`${t.sc.join("-")} ${t.o===jt()?"":"against the "+ut(k.name(t.o))}`,`<span class="dim">Week ${t.w}, ${t.y}</span>`)+ap(k,t))},fv(i){let t=ie().tac;t.fav={...t.fav||{}},t.fav[i]?delete t.fav[i]:t.fav[i]=1,Bt(1)},sc(i){i=+i;let t=ie().tac;if(t.script=t.script||[],t.script.includes(i))t.script=t.script.filter(e=>e!==i);else{if(t.script.length>=12)return Wt("The script holds 12 plays.");t.script.push(i)}Bt(1)},clm(i){i=+i,k.clm=k.clm.includes(i)?k.clm.filter(t=>t!==i):[...k.clm,i],en(),Bt(1)},psu(i){let t=Ge(i);if(k.act(jt()).length>=53)return Wt("Your active roster is full. Move someone off it first.");t.ps=0,t.po=0,en(),Bt(1)},psd(i){let t=Ge(i);if(k.psq(jt()).length>=16)return Wt("Your practice squad is full.");t.ps=1,Bt(1)},irn(i){let t=Ge(i);t.ir=1,Bt(1)},iro(i){let t=Ge(i);if(k.act(jt()).length>=53)return Wt("Your active roster is full.");t.ir=0,Bt(1)},autoros(){let i=ie().pl.length-69;if(i>0&&gt.ar!==k.phase+k.wk)return gt.ar=k.phase+k.wk,Wt(`This releases your ${i} weakest extra player${i>1?"s":""}. Tap again to go ahead.`);let t=k.squad(jt());Wt(k.rosterOK()||(t.length?`Roster set. Released ${t.length}.`:"Your roster is set.")),Bt(1)},tag(i){let t=Ge(i);if(gt.tgc!==t.id)return gt.tgc=t.id,Wt(`One year at ${Ae(k.tagPay(t))}. Tap again to use the tag.`);let e=k.tag(t);gt.tgc=0,Wt(e||`${t.n} is tagged for next season.`),en(),Bt(1),qe()},deal(i){let t=k.inbox.find(n=>n.id===+i),e=k.takeDeal(t);if(e)return Wt(e);t.dn=1,en(),Wt("Trade completed."),Bt(1),qe()},nodeal(i){k.inbox.find(t=>t.id===+i).dn=1,en(),Bt(1)},sl(i){i=+i,k.short=k.short.includes(i)?k.short.filter(t=>t!==i):[...k.short,i],ho(i),Bt(1)},neg(i){if(Ge(i).cold)return Wt("His agent isn't taking calls right now.");gt.of=null,cv(i)},oput(i){let t=Ge(i),e={apy:+gt.of.apy,yr:+gt.of.yr,gt:+gt.of.gt};if(k.phase==="fa"&&t.t<0)return e.apy>k.room(jt())?Zt("#ot").textContent="You don't have the cap space for that.":(t.bids=e,en(),Wt("Offer sent. He decides at the end of the round."),Bt(1));if(t.t<0&&k.phase==="reg"&&k.act(jt()).length>=53&&k.psq(jt()).length>=16)return Zt("#ot").textContent="Your roster is full. Release someone first.";let n=k.offer(t,jt(),e);if(n.ok){let s=t.t;k.sign(t,jt(),e),s<0&&k.phase==="reg"&&k.act(jt()).length>53&&(t.ps=1),en(),Wt(`${t.n} signs for ${e.yr} year${e.yr>1?"s":""}.`),Bt(1),qe()}else Zt("#ot").textContent=n.txt,n.end&&setTimeout(en,1200)},cut(i){let t=Ge(i);if(gt.ct!==t.id)return gt.ct=t.id,Wt("Tap Release again to confirm.");k.cut(t),gt.ct=0,en(),Wt(`${t.n} has been released.`),Bt(1)},restr(i){let t=Ge(i);if(t.c.y<2)return Wt("He needs at least two years left to restructure.");let e=k.restructure(t);if(!e)return Wt("There's no salary left to convert.");Wt(`Saved ${Ae(e)} this year. It moves to later years.`),ho(i),Bt(1)},shop(i){gt.tr={w:gt.tr?.w??null,a:[+i],b:[],ka:[],kb:[]},en(),gt.tab="rec",gt.sub.rec="trade",Bt()},tfor(i){let t=Ge(i);gt.tr={w:t.t,a:[],b:[+i],ka:[],kb:[]},en(),gt.tab="rec",gt.sub.rec="trade",Bt()},tadd(i){lv(i)},tp(i,t){(i==="a"?gt.tr.a:gt.tr.b).push(+t),en(),Bt(1)},tk(i,t){(i==="a"?gt.tr.ka:gt.tr.kb).push(t),en(),Bt(1)},trm(i,t){let e=i==="a"?"a":"b";gt.tr[e]=gt.tr[e].filter(n=>n!==+t),Bt(1)},trk(i,t){let e=i==="a"?"ka":"kb";gt.tr[e]=gt.tr[e].filter(n=>n!==t),Bt(1)},tgo(){let i=gt.tr,t=(n,s,r)=>({p:n.map(Ge).filter(Boolean),k:k.picks.filter(a=>a.h===r&&s.includes(mo(a)))}),e=k.trade(jt(),i.w,t(i.a,i.ka,jt()),t(i.b,i.kb,i.w));e.ok?(Wt("Trade completed."),gt.tr=null,qe()):Wt(e.why),Bt()},dnext(){k.autoPick(),Bt(1)},dsim(){for(;k.dp<k.dl.length&&!k.onClock();)k.autoPick();qe(),Bt()},dauto(){k.autoPick(),Bt()},dpick(i){let t=k.cls.find(e=>e.id===+i);t&&k.onClock()&&(k.draftPick(t),Wt(`You drafted ${t.n}.`),qe(),Bt())},async job(i){await k.takeJob(+i),en(),qe(),lo()},async jtake(i){let t=k.inbox.find(e=>e.id===+i);if(gt.jt!==t.id)return gt.jt=t.id,Wt(`You'd leave the ${k.name(jt())} for good. Tap again to accept.`);await k.takeJob(t.k),en(),qe(),lo()}};function dv(i){let t=s=>s.map(Ge).filter(Boolean),e=s=>s.map(([r,a,o])=>k.picks.find(c=>c.y===r&&c.r===a&&c.o===o)).filter(Boolean),n=(s,r)=>`<div class="card"><h3>${s}</h3>${t(r[0]).map(a=>Ze(a,`${a.ag} years old. ${Ae(Ie(a))} for ${a.c.y}y`)).join("")}${e(r[1]).map(a=>`<div class="li" style="min-height:44px"><span class="g"><b>${ut(k.kn(a))}</b></span></div>`).join("")}</div>`;an(vn(ut(i.t))+`<p style="margin-top:10px">${ut(i.b)}</p>`+n("You send",i.ga)+n("You get",i.gb)+`<div class="row"><button class="b" style="flex:1" data-a="deal:${i.id}">Make the trade</button><button class="b s" data-a="nodeal:${i.id}">Turn it down</button></div>`)}async function uv(){let i=await k.jobList();an(vn("Teams that would have you")+i.map(t=>`<button class="li" data-a="job:${t}">${uo(t).replace("margin:0 auto 6px","margin:0")}<span class="g"><b>${ut(k.name(t,1))}</b><br><span class="dim sm">${fr(k.T[t])}</span></span></button>`).join(""))}document.addEventListener("click",i=>{if(i.target.id==="sheet"&&!fo)return en();let t=i.target.closest("[data-a]");if(!t||t.disabled)return;let[e,...n]=t.dataset.a.split(":");ur[e]&&Promise.resolve(ur[e](...n)).catch(s=>{console.error(s),Wt("Something went wrong: "+s.message)})});document.addEventListener("change",i=>{let t=i.target.dataset?.c;if(!t)return;let e=i.target.value,[n,s]=t.split(":");if(n==="prep"){ie().plan[+s]=e;return}if(n==="feat"){ie().tac.feat=e?+e:null;return}n==="year"?(nn.y=+e,oa()):n==="focus"?k.focus=e:n==="tw"?(gt.tr={w:e===""?null:+e,a:gt.tr?.a||[],b:[],ka:gt.tr?.ka||[],kb:[]},Bt(1)):n==="role"&&(ie().tac.roles[s]=+e)});document.addEventListener("input",i=>{let t=i.target.dataset||{};t.n&&(nn.n=i.target.value),t.t&&k&&(ie().tac[t.t]=+i.target.value),t.o&&gt.of&&(gt.of[t.o]=+i.target.value,Zt("#oav").textContent=Ae(gt.of.apy),Zt("#oyv").textContent=gt.of.yr,Zt("#ogv").textContent=gt.of.gt+"%")});document.addEventListener("visibilitychange",()=>{document.hidden&&k&&!Zt("#m").classList.contains("on")&&!fo&&qe()});(async()=>{try{let i=await(await fetch("eras.bin")).arrayBuffer();await eu(i,async t=>new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text()),await oa(),navigator.storage?.persist?.()}catch(i){console.error(i),Zt("#app").innerHTML=`<div class="start"><div><h1>Sunday Manager</h1><p>The game data didn't load. Check your connection and open the page again. iOS 16.4 or later is needed.</p></div></div>`}"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&navigator.serviceWorker.register("sw.js")})();location.hash==="#test"&&(window.__sm={get W(){return k},A:ur,M:Id,U:gt,draw:Bt,S:z});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
