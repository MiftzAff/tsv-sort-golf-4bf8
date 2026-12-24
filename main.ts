import{readdirSync as R,readFileSync as F,writeFileSync as W}from"fs";
let f=R("/input")[0],r=F("/input/"+f,"utf8").split("\n");
if(r.at(-1)=="")r.pop();
let D=c=>c>="0"&&c<="9",k=s=>s.split("\t")[1]??"";
let cmp=(a,b)=>{let i=0,j=0;while(i<a.length&&j<b.length){let x=a[i],y=b[j];
if(D(x)&&D(y)){let p=i,q=j;while(i<a.length&&D(a[i]))i++;while(j<b.length&&D(b[j]))j++;
let u=a.slice(p,i).replace(/^0+/,""),v=b.slice(q,j).replace(/^0+/,"");
if(u.length!=v.length)return u.length-v.length;if(u!=v)return u<v?-1:1;}
else{if(x!=y)return x<y?-1:1;i++;j++;}}
return(i<a.length)-(j<b.length)};
r=r.map(s=>[k(s),s]).sort((a,b)=>cmp(a[0],b[0])).map(x=>x[1]);
W("/output/"+f.replace(/\.in$/,".out"),r.join("\n")+(r.length?"\n":""));
