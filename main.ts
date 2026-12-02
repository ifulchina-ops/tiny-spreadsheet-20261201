import{readFileSync as F,readdirSync as D,mkdirSync as K,writeFileSync as W}from"node:fs";
const EC="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(" "),NR=/^([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)(%)?$/,OPS="= <> < > <= >= & + - * / ^".split(" "),BM=Date.UTC(1899,11,30),TR="TRUE",FA="FALSE",X=Math,ok=s=>s<61||s>2958465?th(5):s;
let Z,p,S,M,ST,CR,m,a,b,x,i;
const th=i=>{throw{e:i}},ty=v=>v==null?0:Array.isArray(v)?5:"nsbo".indexOf((typeof v)[0])+1,ck=v=>{let t=ty(v);if(t==4)throw v;return t==5?th(1):v};
const N=v=>{let t=ty(v);return t==1?v:t==3?v?1:0:t==0?0:t!=2?ck(v):(m=NR.exec(v.trim()))?+m[1]/(m[2]?100:1):th(1)},T=v=>{let t=ty(v);return t==2?v:t==0?"":t==3?v?TR:FA:t==1?""+Number(v.toPrecision(15)):ck(v)},B=v=>{let t=ty(v);return t==3?v:t==1?v!=0:t==0?false:t!=2?ck(v):(v=v.toUpperCase(),v==TR?true:v==FA?false:th(1))};
const Cmp=(a,b)=>{ck(a);ck(b);a??=[0,"",false][ty(b)-1];b??=[0,"",false][ty(a)-1];let r=ty(a)-ty(b);return r?r<0?-1:1:(ty(a)==2&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:a>b?1:0)};
const OP=(i,l,r)=>i<6?("251436"[i]>>(Cmp(l,r)+1)&1)>0:i==6?T(l)+T(r):(a=N(l),b=N(r),x=i==7?a+b:i==8?a-b:i==9?a*b:i==10?b?a/b:th(0):!a?!b?th(5):b<0?th(0):0:X.pow(a,b),isFinite(x)?x||0:th(5));
const TK=s=>s.match(/"[^"]*"|\d+\.?\d*|\$?[A-Z]\$?\d+(:\$?[A-Z]\$?\d+)?|[A-Za-z]+|<=|>=|<>|\S/g);
const E=m2=>{let l=U(),i,q;while((i=OPS.indexOf(Z[p]))>=0&&(q=+"111111233445"[i])>=m2){p++;let r=E(q+1);S||(l=OP(i,l,r))}return l},U=()=>{let n=0;while(Z[p]=="-"||Z[p]=="+")Z[p++]=="-"&&(n=!n);let x=P();while(Z[p]=="%")p++,S||(x=N(x)/100);return S?0:n?-N(x)||0:x};
const P=()=>{let t=Z[p++],c=t[0];if(c>="0"&&c<="9")return+t;if(c=='"')return t.slice(1,-1);if(c=="("){let x=E(1);p++;return x}
if(c=="$"||c>="A"&&t[1]<="9"){let[a,b]=t.replace(/\$/g,"").split(":").map(x=>[x.charCodeAt(0)-64,+x.slice(1)]);if(S)return 0;if(!b)return cv(a[1]*32+a[0]);let o=[];for(let r=a[1];r<=b[1];r++)for(let c=a[0];c<=b[0];c++)o.push(cv(r*32+c));o.w=b[0]-a[0]+1;o.h=b[1]-a[1]+1;return o}
let u=t.toUpperCase();if(Z[p]=="("){p++;let A=[],q=S;S=1;if(Z[p]==")")p++;else for(;;){let s=p;E(1);A.push([s,p]);if(Z[p++]!=",")break}S=q;return q?0:FN(u,A)}return S?0:u==TR?true:u==FA?false:th(3)};
const ev=s=>{let q=p;p=s[0];let v=E(1);p=q;return v},isR=s=>s[1]-s[0]==1&&(Z[s[0]][0]=="$"||Z[s[0]][0]>="A"&&Z[s[0]][1]<="9"),dim=s=>{let v=ev(s);return ty(v)==5?[v,v.w,v.h]:[[v],1,1]},ia=s=>X.trunc(N(ev(s))),LK=(v,l,t)=>{let b=-1;for(let[i,x]of l.entries()){if(x==null||ty(x)!=ty(v))continue;let c=Cmp(x,v);if(!t){if(!c)return i}else if(t>0?c>0:c<0)break;else b=i}return b},each=(A,fr,fv)=>{for(let q of A)if(isR(q))for(let v of dim(q)[0])fr(v);else fv(q)};
const FN=(n,A)=>{let[a,b,c,d]=A,L=A.length,k=n[0]+n.length,lkA=()=>{let v=ck(ev(a));v==null&&th(4);isR(b)||th(1);return[v,...dim(b)]};
if(k=="I2")return B(ev(a))?ev(b):ev(c);
if("S3A7M3".includes(k)){let s=0,g=0,mn,add=v=>{s+=v;g++;mn=mn==null?v:n[1]=="I"?X.min(mn,v):X.max(mn,v)};each(A,v=>ty(v)==1?add(v):ck(v),q=>add(N(ev(q))));return k=="S3"?isFinite(s)?s||0:th(5):k=="A7"?g?isFinite(s)?s/g||0:th(5):th(0):g?mn:0}
if(k=="C5"){let g=0;each(A,v=>ty(v)==1&&g++,q=>{try{let v=ev(q),t=ty(v);(t==1||t==3||t==2&&NR.test(v.trim()))&&g++}catch(e){}});return g}
if(k=="C6"){let o="";each(A,v=>o+=T(v),q=>o+=T(ev(q)));return o}
if(k=="V7"){let[v,cs,w]=lkA(),col=ia(c);col<1&&th(1);col>w&&th(2);i=LK(v,cs.filter((_,j)=>j%w==0),L<4||B(ev(d))?1:0);return i<0?th(4):cs[i*w+col-1]}
if(k=="I5"){isR(a)||th(1);let[cs,w,h]=dim(a),r=ia(b),cl=L==3?ia(c):1;return r<1||cl<1?th(1):r>h||cl>w?th(2):cs[(r-1)*w+cl-1]}
if(k=="M5"&&n[1]=="A"){let[v,cs,w,h]=lkA();return h>1&&w>1?th(4):(i=LK(v,cs,L==3?X.sign(ia(c)):1))<0?th(4):i+1}
if("L4R5L3".includes(k)){let s=T(ev(a)),g=L==2?ia(b):1;return k=="L3"?s.length:g<0?th(1):k=="L4"?s.slice(0,g):s.slice(-g||s.length)}
if(k=="D4"){let[y,m2,d]=A.map(ia);return y<1900?th(5):ok((Date.UTC(y,m2-1,d)-BM)/864e5)}
if("Y4M5D3".includes(k)){let d=new Date(BM+ok(X.floor(N(ev(a))))*864e5);return d["getUTC"+(k=="Y4"?"FullYear":k=="M5"?"Month":"Date")]()+(k=="M5"?1:0)}
th(3)};
const cv=k=>{let c=M.get(k);if(!c)return null;if(c[1]==2)return c[0];if(c[1]==1){ST.slice(ST.indexOf(k)).map(x=>CR.add(x));return{e:6}}c[1]=1;ST.push(k);let z=Z,q=p,v;Z=TK(c[0]);p=0;S=0;try{v=E(1)}catch(e){v=ty(e)==4?e:{e:1}}Z=z;p=q;ST.pop();return c[0]=CR.has(k)?{e:6}:v,c[1]=2,c[0]};
const solve=txt=>{M=new Map();ST=[];CR=new Set();let Q=[];for(let ln of txt.split("\n")){if(!ln)continue;let[rf,ct]=ln.split("\t"),k=+rf.slice(1)*32+rf.charCodeAt(0)-64;M.set(k,ct[0]=="="?(Q.push([rf,k]),[ct.slice(1),0]):[ct[0]=="'"?ct.slice(1):ct==TR?true:ct==FA?false:isNaN(ct)?ct:+ct,2])}
return Q.length?Q.map(([rf,k])=>{let v=cv(k),t=ty(v);return rf+"\t"+(t==0?0:t==4?EC[v.e]:t==1?v||0:t==3?v?TR:FA:JSON.stringify(v))}).join("\n")+"\n":""};
let ids;try{ids=D("/input")}catch(e){ids=[...Array(10)].map((_,j)=>"i"+(j+1+"").padStart(3,0))}
for(let id of ids){try{let d="/output/"+id+"/";K(d,{recursive:true});W(d+"values.txt",solve(F("/input/"+id+"/workbook.txt","utf8")))}catch(e){}}
