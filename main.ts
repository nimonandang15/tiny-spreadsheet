import fs from'node:fs';
const E=v=>v?.e;
const[v0,d0,r0,n0,a0,u0,c0]='VALUE! DIV/0! REF! NAME? N/A NUM! CIRC!'.split(' ').map(t=>({e:'#'+t}));
const Q=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ew(x){
function pf(s){try{const z=[];let a=0;while(a<s.length){Q.lastIndex=a;const m=Q.exec(s);if(!m)break;a=Q.lastIndex;z.push(m);}let i=0;const S=[],R=[],O=v=>z[i]?.[5]===v,X=()=>{if(!O(')'))throw 0;i++;},Y=(n,o)=>()=>{let a=n();while(o.includes(z[i]?.[5])){const p=z[i++][5],b=a,r=n();a=[()=>B(p,b[0](),r[0]()),null];}return a;},P=()=>{const t=z[i++];if(!t)throw 0;if(t[1]!==undefined||t[2]!==undefined)return[()=>t[1]!==undefined?+t[1]:t[2].slice(1,-1),null];if(t[3]!==undefined){const[p,q]=t[3].replaceAll('$','').split(':'),a=C(p),b=q===undefined?a:C(q),r=[a[0],a[1],b[0],b[1]];if(q===undefined){S.push([a[0],a[1]]);return[()=>V(a[0],a[1]),r];}R.push(r);return[()=>v0,r];}if(t[4]!==undefined){const u=t[4].toUpperCase();if(O('(')){i++;const a=[];if(!O(')'))for(;;){a.push(W());if(!O(','))break;i++;}X();return[()=>{const f=F[u];return f?f(a):n0;},null];}return[()=>({TRUE:true,FALSE:false}[u]??n0),null];}if(t[5]==='('){const a=W();X();return a;}throw 0;},U=()=>{let a;if(O('-')||O('+')){const o=z[i++][5],b=U();a=[()=>{const v=b[0](),x=n(v);return o==='+'?v:E(x)?x:-x;},null];}else a=P();while(O('%')){i++;const b=a;a=[()=>{const x=n(b[0]());return E(x)?x:x/100;},null];}return a;},J=Y(U,['^']),D=Y(J,['*','/']),A=Y(D,['+','-']),S2=Y(A,['&']),W=Y(S2,['=','<>','<','>','<=','>=']),T=W();if(z[i])throw 0;return[T,S,R];}catch{return[[()=>v0,0],[],[]]}}
const at={},fs=[];
for(const m of x.matchAll(/([A-Z])(\d+)\t(.*)/g)){const c=[m[1]+m[2],m[1].charCodeAt(0)-64,+m[2],m[3]],f=c[3][0]==='=';c.push(f,f?pf(c[3].slice(1)):null,f?undefined:(u=>u[0]==="'"?u.slice(1):({TRUE:true,FALSE:false}[u]??(/^-?\d+(\.\d+)?$/.test(u)?+u:u)))(c[3]));at[c[2]*32+c[1]]=c;if(f)fs.push(c);}
for(const f of fs){const o=new Set();for(const a of f[5][1]){const g=at[a[1]*32+a[0]];g?.[4]&&o.add(g);}for(const r of f[5][2])for(const g of fs)if(g[1]>=r[0]&&g[1]<=r[2]&&g[2]>=r[1]&&g[2]<=r[3])o.add(g);f[7]=o;}
for(const f of fs){const s=new Set(),st=[...f[7]];while(st.length){const w=st.pop();if(w===f){f[8]=1;break;}s.has(w)||(s.add(w),st.push(...w[7]));}}
const h=x=>x-x===0?x:u0;
const V=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x[4])return x[6];if(x[8])return c0;try{return x[6]??=x[5][0][0]()??0;}catch{return x[6]=v0;}};
const n=v=>{if(typeof v==='string'){const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?+m[1]/(m[2]?100:1):v0;}return typeof v==='number'?v:E(v)?v:+v;};
const t=v=>typeof v==='string'?v:E(v)?v:v==null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const b=v=>{if(typeof v!=='string')return E(v)?v:!!v;const u=v.toUpperCase();return{TRUE:true,FALSE:false}[u]??v0;};
const k=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const o=(a,b)=>{a??=[0,'',false][k(b)];b??=[0,'',false][k(a)];const j=k(a);if(j!==k(b))return j-k(b);if(j===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:+(l>m);}const x=+a,y=+b;return x<y?-1:+(x>y);};
const A=z=>{const o=[];for(let r=z[1],c;r<=z[3];r++)for(c=z[0];c<=z[2];c++)o.push(V(c,r));return o;};
const M=a=>{const o=[];for(const x of a){const z=x[1];if(z!==null){for(const v of A(z)){if(E(v))return v;typeof v==='number'&&o.push(v);}}else{const v=n(x[0]());if(E(v))return v;o.push(v);}}return o;};
const L=(v,l,u)=>{let d=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x===null||E(x)||k(x)!==k(v))continue;const z=o(x,v);if(u===0){if(z===0)return j;}else if(u===1?z<=0:z>=0)d=j;else break;}return d;};
const w=v=>E(v)?v:v|0;
const X=a=>w(n(a[0]()));
const N=(a,f)=>{const x=M(a);return E(x)?x:f(x);};
function d(a,l){const z=t(a[0][0]());if(E(z))return z;const m=a.length===2?X(a[1]):1;if(E(m))return m;return l?z.slice(0,m):m?z.slice(-m):'';}
function p(a,j){let z=n(a[0][0]());if(E(z))return z;const D=new Date((z-25569)*864e5);return D['getUTC'+['FullYear','Month','Date'][j]]()+(j===1?1:0);}
const F={__proto__:null,
SUM:a=>N(a,x=>h(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>N(a,x=>x.length?h(x.reduce((s,v)=>s+v,0)/x.length):d0),
MIN:a=>N(a,x=>x.length?Math.min(...x):0),
MAX:a=>N(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let m=0;for(const x of a){const z=x[1];if(z!==null){for(const v of A(z))if(typeof v==='number')m++;continue;}const v=x[0]();if(typeof v==='number')m++;else if(v!==null&&!E(n(v)))m++;}return m;},
IF:a=>{const z=b(a[0][0]());if(E(z))return z;if(z)return a[1][0]();return a.length===3?a[2][0]():false;},
VLOOKUP:a=>{const v=a[0][0](),z=a[1][1];if(E(v))return v;if(v===null)return a0;if(!z)return v0;const j=X(a[2]);if(E(j))return j;const r=a.length===4?b(a[3][0]()):true;if(E(r))return r;if(j>z[2]-z[0]+1)return r0;const k=L(v,A([z[0],z[1],z[0],z[3]]),r?1:0);if(k<0)return a0;return V(z[0]+j-1,z[1]+k);},
INDEX:a=>{const z=a[0][1];if(!z)return v0;let j=X(a[1]);if(E(j))return j;const r=a.length===3?X(a[2]):1;if(E(r))return r;if(j<1|r<1)return v0;if(j>z[3]-z[1]+1|r>z[2]-z[0]+1)return r0;return V(z[0]+r-1,z[1]+j-1);},
MATCH:a=>{const v=a[0][0](),z=a[1][1];if(E(v))return v;if(v===null)return a0;if(!z)return v0;const u=a.length===3?X(a[2]):1;if(E(u))return u;const k=L(v,A(z),u);return k<0?a0:k+1;},
CONCAT:a=>{let s='';for(const x of a){const z=x[1];for(const v of z!==null?A(z):[x[0]()]){const y=t(v);if(E(y))return y;s+=y;}}return s;},
LEFT:a=>d(a,true),
RIGHT:a=>d(a,false),
LEN:a=>{const z=t(a[0][0]());return E(z)?z:z.length;},
DATE:a=>{const y=[];for(const x of a){const z=X(x);if(E(z))return z;y.push(z);}if(y[0]<1900|y[0]>9999)return u0;return Date.UTC(y[0],y[1]-1,y[2])/864e5+25569;},
YEAR:a=>p(a,0),
MONTH:a=>p(a,1),
DAY:a=>p(a,2),
};
function B(op,a,b){
if(op==='&'){const s=t(a),y=t(b);return E(s)?s:E(y)?y:s+y;}
if(op[1]||op==='='||op==='<'||op==='>'){if(E(a))return a;if(E(b))return b;const u=o(a,b);return op==='='?!u:op==='<>'?!!u:op==='<'?u<0:op==='>'?u>0:op==='<='?u<=0:u>=0;}
const x=n(a),y=n(b);if(E(x))return x;if(E(y))return y;
if(op==='/')return y===0?d0:h(x/y);
if(op==='^'){if(!x)return y===0?u0:y<0?d0:0;const p=x**y;return p!==p?u0:h(p);}
return h(op==='+'?x+y:op==='-'?x-y:x*y);
}
const y=v=>E(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
return fs.map(x=>x[0]+'\t'+y(V(x[1],x[2]))+'\n').join('');
}
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});try{fs.writeFileSync(d+'/values.txt',ew(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}catch{fs.writeFileSync(d+'/values.txt','')}}
