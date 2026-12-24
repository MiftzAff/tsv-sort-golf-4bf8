import{readdirSync as R,readFileSync as F,writeFileSync as W}from"fs";
let f=R("/input")[0],a=F("/input/"+f,"utf8").split("\n");
a.pop();
a=a.map(r=>[r.split("\t")[1].replace(/\d+/g,d=>d.replace(/^0+/,"").padStart(100,"0")),r]).sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]).map(x=>x[1]);
W("/output/"+f.replace(/\.in$/,".out"),a.join("\n")+"\n");
