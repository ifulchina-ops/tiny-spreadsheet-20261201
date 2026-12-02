import{readFileSync as rf,readdirSync as rd,mkdirSync as mk,writeFileSync as wf}from"node:fs";
const M=Math,[DIV,VAL,REF,NAM,NA,NUM,CIR]="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(" ").map(e=>({e}));
const ty=v=>v==null?0:typeof v==="object"?4:typeof v==="number"?1:typeof v==="string"?2:3,th=e=>{throw e;},chk=v=>ty(v)===4?th(v):v;
const NR=/^([+-]?)(\d+(?:\.\d*)?|\.\d+)([eE][+-]?\d+)?\s*(%)?$/,N=v=>{const t=ty(v);if(t!==2)return t===1?v:t===3?v?1:0:0;const m=NR.exec(v.trim());if(!m)th(VAL);const n=+(m[1]+m[2]+(m[3]||""));return m[4]?n/100:n;};
const T=v=>{const t=ty(v);return t===2?v:t===0?"":t===3?(v?"TRUE":"FALSE"):""+Number(v.toPrecision(15));};
const B=v=>{const t=ty(v);if(t!==2)return t===3?v:t===1?v!==0:false;const u=v.toUpperCase();return u==="TRUE"?true:u==="FALSE"?false:th(VAL);};
const dflt=t=>t===1?0:t===2?"":false,C=(a,b)=>{a=a??(b===null?0:dflt(ty(b)));b=b??dflt(ty(a));const ta=ty(a),r=ta-ty(b);if(r)return r<0?-1:1;if(ta===2){a=a.toLowerCase();b=b.toLowerCase();}if(ta<3)return a<b?-1:a>b?1:0;return a===b?0:a?1:-1;};
const BM=Date.UTC(1899,11,30),okS=s=>s>=61&&s<=2958465?s:th(NUM);
const PREC={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function parse(src){const t=[...src.matchAll(/\s*(?:"((?:[^"]|"")*)"|(\d+(?:\.\d+)?)|(\$?[A-Z]\$?[1-9]\d?\d?(?!\w)(?::\$?[A-Z]\$?[1-9]\d?\d?(?!\w))?)|([A-Za-z]\w*)|(<=|>=|<>|[-+*/^&%(),=<>]))/g)].map(([,s,n,rf,w,o])=>{if(s!=null)return["s",s.replace(/""/g,'"')];if(n!=null)return["n",+n];if(rf!=null){const[a,b]=rf.replace(/\$/g,"").split(":").map(x=>[x.charCodeAt(0)-64,+x.slice(1)]);return b?["g",M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])]:["r",a[0],a[1]];}return w!=null?["w",w]:["o",o];});let p=0;const refs=[],isOp=v=>t[p]?.[0]==="o"&&t[p][1]===v,eat=v=>isOp(v)?(p++,true):false;
function expr(min){let l=operand();while(PREC[t[p]?.[1]]>=min){const op=t[p++][1];l=["b",op,l,expr(PREC[op]+1)];}return l;}
function operand(){let neg=false;while(eat("-")?(neg=!neg,1):eat("+"));let x=prim();while(eat("%"))x=["%",x];return neg?["-",x]:x;}
function prim(){const tok=t[p++]||[],[k,v]=tok;if(k==="r"){refs.push(v+","+tok[2]);return tok;}if(k==="g"){for(let r=tok[2];r<=tok[4];r++)for(let c=tok[1];c<=tok[3];c++)refs.push(c+","+r);return tok;}if(k==="n"||k==="s")return v;if(k==="w"){const u=v.toUpperCase();if(isOp("(")){p++;const a=[];while(!isOp(")")){a.push(expr(1));if(!eat(","))break;}eat(")");return["f",u,a];}return u==="TRUE"?true:u==="FALSE"?false:["w"];}if(v==="("){const x=expr(1);eat(")");return x;}return["w"];}
return[expr(1),refs];}
function solve(text){const cells=new Map(),cg=k=>cells.get(k),order=[];
for(const[,L,R,content]of text.matchAll(/^([A-Z])([1-9]\d?\d?)\t(.*)$/gm)){const c=L.charCodeAt(0)-64,r=+R,key=c+","+r,isF=content[0]==="=";let cell;if(isF){const[ast,refs]=parse(content.slice(1));cell=[L+R,ast,0,refs];order.push([key,cell,c,r]);}else cell=[L+R,content[0]==="'"?content.slice(1):content==="TRUE"||content==="FALSE"?content==="TRUE":/^-?\d+(\.\d+)?$/.test(content)?+content:content,1];cells.set(key,cell);}
const circ=new Set(),fm=x=>cg(x)?.[2]===0;
for(const[,cell]of order){cell[3]=cell[3].filter(fm);}
for(const[k,cell]of order){const seen=new Set(),stack=[...cell[3]];while(stack.length){const x=stack.pop();if(x===k){circ.add(k);break;}if(seen.has(x))continue;seen.add(x);stack.push(...cg(x)[3]);}}
function cv(c,r){const cell=cg(c+","+r);if(!cell)return null;if(cell[2])return cell[1];let v;try{v=circ.has(c+","+r)?CIR:ev(cell[1]);}catch(e){v=ty(e)===4?e:VAL;}return cell[1]=v,cell[2]=1,v;}
const isR=n=>Array.isArray(n)&&(n[0]==="r"||n[0]==="g");
function rc(n){if(n[0]==="r")return[cv(n[1],n[2])];const[,c1,r1,c2,r2]=n,out=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)out.push(cv(c,r));return out;}
const evc=a=>chk(ev(a)),evN=a=>N(evc(a)),ia=a=>M.trunc(evN(a));
function walk(args,fr,fv){for(const a of args)if(isR(a))for(const v of rc(a))fr(v);else fv(a);}
function ev(n){if(!Array.isArray(n))return n;const k=n[0];if(k==="r")return cv(n[1],n[2]);if(k==="w"||k==="g")th(k==="w"?NAM:VAL);if(k==="%"||k==="-"){const x=evN(n[1]);return k==="%"?x/100:x===0?0:-x;}if(k==="f")return call(n);const[,op,l,r]=n;if(op==="&")return T(evc(l))+T(evc(r));if(PREC[op]===1){const c=C(evc(l),evc(r));return({"=":2,"<>":5,"<":1,">":4,"<=":3,">=":6}[op]>>(c+1)&1)>0;}const ln=evN(l),rn=evN(r),res=op==="/"?(rn===0?th(DIV):ln/rn):op==="^"?(ln===0?(rn===0?th(NUM):rn<0?th(DIV):0):M.pow(ln,rn)):{"+":ln+rn,"-":ln-rn,"*":ln*rn}[op];return isFinite(res)?(res===0?0:res):th(NUM);}
function lk(v,list,type){const vt=ty(v);let best=-1;for(const[i,c]of list.entries()){if(ty(c)!==vt)continue;const cmp=C(c,v);if(type===0){if(!cmp)return i;}else if(type>0?cmp>0:cmp<0)break;else best=i;}return best;}
function call(n){const[,name,args]=n,[a0,a1,a2,a3]=args,L=args.length,ar=(a,b=a)=>L<a||L>b?th(VAL):0;
switch(name){
case"SUM":case"AVERAGE":case"MIN":case"MAX":{const nums=[];walk(args,v=>ty(v)===1?nums.push(v):chk(v),a=>nums.push(N(evc(a))));if(name[0]==="M")return nums.length?nums.reduce((m,x)=>name[1]==="I"?M.min(m,x):M.max(m,x),nums[0]):0;const s=nums.reduce((a,b)=>a+b,0);if(!isFinite(s))th(NUM);return name[0]==="S"?(s===0?0:s):nums.length?s/nums.length:th(DIV);}
case"COUNT":{let c=0;walk(args,v=>{ty(v)===1&&c++;},a=>{try{const v=ev(a),t=ty(v);if(t===1||t===3||(t===2&&NR.test(v.trim())))c++;}catch(e){}});return c;}
case"CONCAT":{let o="";walk(args,v=>{o+=T(chk(v));},a=>{o+=T(evc(a));});return o;}
case"IF":{ar(2,3);return B(evc(a0))?ev(a1):L===3?ev(a2):false;}
case"VLOOKUP":{ar(3,4);const v=evc(a0);if(v===null)th(NA);const t=a1;if(!isR(t))th(VAL);const col=ia(a2),approx=L===4?B(evc(a3)):true,w=t[0]==="r"?1:t[3]-t[1]+1;if(col<1||col>w)th(col<1?VAL:REF);const idx=lk(v,rc(t[0]==="r"?t:["g",t[1],t[2],t[1],t[4]]),approx?1:0);return idx<0?th(NA):rc(t)[idx*w+col-1];}
case"INDEX":{ar(2,3);const t=a0;if(!isR(t))th(VAL);const h=t[0]==="r"?1:t[4]-t[2]+1,w=t[0]==="r"?1:t[3]-t[1]+1,x=ia(a1),y=L===3?ia(a2):0,sw=h===1&&w>1,row=L===3||!sw?x:1,col=L===3?y:sw?x:1;if(row<1||col<1)th(VAL);if(row>h||col>w)th(REF);return rc(t)[(row-1)*w+col-1];}
case"MATCH":{ar(2,3);const v=evc(a0);if(v===null)th(NA);const t=a1;if(!isR(t))th(VAL);const type=L===3?M.sign(ia(a2)):1;if(t[0]==="g"&&t[4]>t[2]&&t[3]>t[1])th(NA);const idx=lk(v,rc(t),type);return idx<0?th(NA):idx+1;}
case"LEFT":case"RIGHT":case"LEN":{ar(1,name.length<4?1:2);const s=T(evc(a0));if(name.length<4)return s.length;const nn=L===2?ia(a1):1;if(nn<0)th(VAL);return name[0]==="L"?s.slice(0,nn):s.slice(s.length-nn);}
case"DATE":{ar(3);const[y,m,d]=args.map(ia);if(y<1900||y>9999)th(NUM);return okS((Date.UTC(y,m-1,d)-BM)/864e5);}
case"YEAR":case"MONTH":case"DAY":{ar(1);const d=new Date(BM+okS(M.floor(evN(a0)))*864e5);return name[0]==="Y"?d.getUTCFullYear():name[0]==="M"?d.getUTCMonth()+1:d.getUTCDate();}
}
th(NAM);}
return order.length?order.map(([,cell,c,r])=>{const v=cv(c,r),t=ty(v);return cell[0]+"\t"+(t===0?"0":t===4?v.e:t===1?""+v:t===3?(v?"TRUE":"FALSE"):JSON.stringify(v));}).join("\n")+"\n":"";}
let ids=[];try{ids=rd("/input").filter(x=>x[0]==="i");}catch(e){}if(!ids.length)ids="i001 i002 i003 i004 i005 i006 i007 i008 i009 i010".split(" ");
for(const id of ids){try{const d="/output/"+id+"/";mk(d,{recursive:true});wf(d+"values.txt",solve(rf("/input/"+id+"/workbook.txt","utf8")));}catch(e){}}
