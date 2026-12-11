g=require('fs'),[i]=g.globSync('/input/*'),
g.writeFileSync('/output'+i.slice(6,-2)+'out',(''+g.readFileSync(i)).replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
