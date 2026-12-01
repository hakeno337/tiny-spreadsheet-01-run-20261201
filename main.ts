import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const Th=e=>{throw e},f=x=>x-x==0?x:Th(U),[V,U,G,A,H,J,Z]='#VALUE! #NUM! #DIV/0! #N/A #REF! #NAME? #CIRC!'.split(' ').map(e=>({e}));
let q;
const N=v=>typeof v=='number'?v:v==null?0:v&&v.e?Th(v):typeof v=='boolean'?+v:(q=/^([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)(%?)$/.exec(v.trim()))?q[4]?+q[1]/100:+q[1]:Th(V);
const T=v=>typeof v=='string'?v:v==null?'':v&&v.e?Th(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?+v:v&&v.e?Th(v):v==null?0:typeof v=='number'?v&&1:{'TRUE':1,'FALSE':0}[v.toUpperCase()]??Th(V);
const K=v=>({number:0,string:1,boolean:2})[typeof v];
const Y=(a,b)=>{a??=[0,'',false][K(b)];b??=[0,'',false][K(a)];const x=K(a),y=K(b);if(x!=y)return x-y;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);};
const TK=/\s*(?:(\d+\.\d+|\d+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|([<>=][=>]?|[-+*/^&%(),]))/gy;
function P(s){
const t=[...s.matchAll(TK)];let i=0;if(t.length&&(t.at(-1).index+t.at(-1)[0].length)<s.trimEnd().length)Th(V);
const o=v=>t[i]&&t[i][5]==v;
const pr=()=>{
const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];
if(x[3]){const p=x[3].replace(/\$/g,'').split(':'),u=z=>[z.charCodeAt(0)-64,+z.slice(1)],a=u(p[0]);if(!p[1])return['r',a[0],a[1],a[0],a[1]];const b=u(p[1]);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}
if(x[4]){const w=x[4].toUpperCase();if(o('(')){const a=[];for(i++;!o(')');)a.push(ex(1)),o(',')&&i++;i++;return['f',w,a];}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['m',w];}
const y=ex(1);i++;return y;};
const at=()=>{let x=o('-')||o('+')?['n',t[i++][5],at()]:pr();for(;o('%');i++)x=['p',0,x];return x;};
const ex=p=>{let x=at();for(;;){const k=t[i]&&t[i][5]&&'111233445'['=<>&+-*/^'.indexOf(t[i][5][0])];if(!(k>=p))break;x=['b',t[i++][5],x,ex(+k+1)];}return x;};
return ex(1);}
function wb(text){
const C=[],L=[];
for(const[,r,s]of text.matchAll(/^(\w+)\t(.*)$/gm)){
const c=r.charCodeAt(0)-64,n=+r.slice(1),x={};
if(s[0]=='='){x.a=P(s.slice(1));L.push([c,n,r]);}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C[n*32+c]=x;}
const fs=C.filter(x=>x.a);
let o;
const ad=(c,r)=>{const x=C[r*32+c];x&&x.a&&o.add(x);};
const nm=n=>{const k=n[0];if(k=='r')ad(n[1],n[2]);else if(k=='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)ad(c,r);}else if(k=='b'){nm(n[2]);nm(n[3]);}else if(k=='f')for(const a of n[2])nm(a);else if(k=='n'||k=='p')nm(n[2]);};
for(const y of fs){o=new Set();nm(y.a);y.o=o;}
const ci=new Set();
for(const y of fs){const s=new Set(),d=x=>{for(const w of x.o)w==y?ci.add(y):s.has(w)?0:(s.add(w),d(w));};d(y);}
const gt=(c,r)=>{const x=C[r*32+c];return!x?null:!x.a?x.v:ci.has(x)?Th(Z):x.v??=ev(x.a)??0;};
const rc=n=>n[0]=='g'||n[0]=='r'?n.slice(1):0;
const co=z=>{const o=[];for(let r=z[1];r<=z[3];r++)for(let c=z[0];c<=z[2];c++)try{o.push(gt(c,r))}catch(e){o.push(e)}return o;};
const lk=(v,l,t)=>{let z=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x&&x.e||K(x)!=K(v))continue;const o=Y(x,v);if(!t&&!o)return k;if(t){if(t>0?o<=0:o>=0)z=k;else break;}}return z;};
const it=n=>Math.trunc(N(ev(n)));
const w=(n,m,f)=>(a,...r)=>a.length<n|a.length>m?Th(V):f(a,...r);
const S=(a,f)=>{const o=[];for(const n of a){const z=rc(n);if(z)for(const v of co(z))v&&v.e?Th(v):v===+v&&o.push(v);else o.push(N(ev(n)));}return f(o);};
const sd=w(1,2,(a,l)=>{const t=T(ev(a[0])),n=a[1]?it(a[1]):1;if(n<0)throw V;return l?t.slice(0,n):t.slice(-n||1e9);});
const pt=w(1,1,(a,k)=>{let n=N(ev(a[0]));if((n=Math.floor(n))<61||n>2958465)throw U;const u=new Date((n-25569)*864e5);return[u.getUTCFullYear(),u.getUTCMonth()+1,u.getUTCDate()][k];});
const FN={
SUM:a=>S(a,x=>f(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>S(a,x=>x.length?f(x.reduce((s,y)=>s+y,0)/x.length):Th(G)),
MIN:a=>S(a,x=>x.length?Math.min(...x):0),
MAX:a=>S(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const z=rc(x);if(z){for(const v of co(z))v===+v&&n++;}else{try{const v=ev(x);v===+v||K(v)==2?n++:typeof v=='string'&&(N(v),n++);}catch(e){}}}return n;},
IF:w(2,3,a=>B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false),
VLOOKUP:w(3,4,a=>{const v=ev(a[0]);if(v==null)throw A;const z=rc(a[1]);if(!z)throw V;const c=it(a[2]),p=a[3]?B(ev(a[3])):1;if(c<1)throw V;if(c>z[2]-z[0]+1)throw H;const k=lk(v,co([z[0],z[1],z[0],z[3]]),p);if(k<0)throw A;return gt(z[0]+c-1,z[1]+k);}),
INDEX:w(2,3,a=>{const z=rc(a[0]);if(!z)throw V;const r=it(a[1]);const[y,x]=a[2]?[r,it(a[2])]:z[1]==z[3]&&z[2]>z[0]?[1,r]:[r,1];if(y<1||x<1)throw V;if(y>z[3]-z[1]+1||x>z[2]-z[0]+1)throw H;return gt(z[0]+x-1,z[1]+y-1);}),
MATCH:w(2,3,a=>{const v=ev(a[0]);if(v==null)throw A;const z=rc(a[1]);if(!z)throw V;const t=a[2]?it(a[2]):1;if(z[1]!=z[3]&&z[0]!=z[2])throw A;const k=lk(v,co(z),t);if(k<0)throw A;return k+1;}),
CONCAT:a=>{let s='';for(const n of a){const z=rc(n);for(const v of z?co(z):[ev(n)])s+=T(v);}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:w(1,1,a=>T(ev(a[0])).length),
DATE:w(3,3,a=>{const p=a.map(it);if(p[0]<1900||p[0]>9999)throw U;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(!(s>=61&&s<=2958465))throw U;return s;}),
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ev=n=>{const k=n[0];if(k=='l')return n[1];if(k=='r')return gt(n[1],n[2]);if(k=='g'||k=='m')throw k=='g'?V:J;if(k=='n')return n[1]=='+'?ev(n[2]):-N(ev(n[2]))||0;if(k=='p')return N(ev(n[2]))/100;if(k=='f')return(FN[n[1]]||(()=>Th(J)))(n[2]);const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op=='&')return T(a)+T(b);
if('=<>'.includes(op[0])){const o=Y(a,b);return op=='='?!o:op=='<>'?!!o:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=N(a),y=N(b);
return op=='+'?f(x+y):op=='-'?f(x-y):op=='*'?f(x*y):op=='/'?!y?Th(G):f(x/y):!x?(y?y<0?Th(G):0:Th(U)):f(x**y);};
const fm=v=>typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
return L.map(x=>{let v;try{v=fm(gt(x[0],x[1]))}catch(e){v=e.e}return x[2]+'\t'+v+'\n';}).join('');}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
