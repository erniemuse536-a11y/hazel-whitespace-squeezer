const fs=require('fs');
const b=fs.readFileSync(process.argv[2]);
// Single in-place pass: a pending space is emitted only before the next non-space byte on the same line.
let w=0,pending=false,lineStart=true;
for(let i=0;i<b.length;i++){
  const c=b[i];
  if(c===10){pending=false;lineStart=true;b[w++]=10;continue;}
  if(c===32||c===9){if(!lineStart)pending=true;continue;}
  if(pending){b[w++]=32;pending=false;}
  lineStart=false;b[w++]=c;
}
process.stdout.write(b.subarray(0,w));
