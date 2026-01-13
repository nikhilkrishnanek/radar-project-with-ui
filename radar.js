
const canvas=document.getElementById("radarCanvas");
const ctx=canvas.getContext("2d");
const center=canvas.width/2;
let sweep=0, history=[];

function drawRadar(targets){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.strokeStyle="#00ffcc";
 for(let r=60;r<center;r+=60){
  ctx.beginPath(); ctx.arc(center,center,r,0,2*Math.PI); ctx.stroke();
 }
 ctx.strokeStyle="lime";
 ctx.beginPath();
 ctx.moveTo(center,center);
 ctx.lineTo(center+(center-10)*Math.cos(sweep),center+(center-10)*Math.sin(sweep));
 ctx.stroke();

 targets.forEach(t=>{
  let r=(t.range/150)*(center-10);
  let a=t.theta*Math.PI/180;
  ctx.fillStyle=t.threat==="HIGH"?"red":"orange";
  ctx.beginPath();
  ctx.arc(center+r*Math.cos(a),center+r*Math.sin(a),5,0,2*Math.PI);
  ctx.fill();
 });
 sweep+=0.05;
}

async function updateData(){
document.getElementById("totalDetections").innerText += 1;
document.getElementById("activeTargets").innerText = data.targets.length;
document.getElementById("highThreats").innerText =
    data.targets.filter(t => t.threat === "HIGH").length;

 const res=await fetch("/api/radar");
 const data=await res.json();
 drawRadar(data.targets);
 history.push(data.targets);
 const info=document.getElementById("info");
 info.innerHTML="";
 data.targets.forEach(t=>{
  info.innerHTML+=`<p>${t.id} | ${t.type} | ${(t.confidence*100).toFixed(1)}%</p>`;
  if(t.threat==="HIGH"){ document.getElementById("alertSound").play(); }
 });
}

function replayLast(){
 if(history.length>0){ drawRadar(history[history.length-1]); }
}

setInterval(updateData,1000);
