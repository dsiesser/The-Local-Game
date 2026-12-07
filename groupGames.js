import {handicap,netAt} from './engine.js';
export const groupGameFormats=['grossSkins','netSkins','grossMedal','netMedal','wheel','blindDraw','scramble2','scramble4'];
export function wheel(round){
 const rows=round.players.map(p=>({id:p.id,name:p.name,won:0,tied:0,lost:0,points:0,played:0}));
 const matches=[];
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
 const a=round.players[i],b=round.players[j];
 if(a.hi==null||b.hi==null)continue;
 const ha=handicap(a,round),hb=handicap(b,round),low=Math.min(ha,hb);
 const m={a:a.id,b:b.id,aPoints:0,bPoints:0,played:0};
 for(const h of round.holes){
 const x=round.scores[a.id]?.[h.number],y=round.scores[b.id]?.[h.number];
 if(x==null||y==null)continue;
 const d=netAt(x,ha-low,h.stroke)-netAt(y,hb-low,h.stroke);
 const pa=d<0?1:d===0?.5:0,pb=1-pa;
 for(const [r,p] of [[rows[i],pa],[rows[j],pb]]){r.points+=p;r.played++;r[p===1?'won':p===0?'lost':'tied']++}
 m.aPoints+=pa;m.bPoints+=pb;m.played++;
 }matches.push(m);
 }
 return {rows:rows.sort((a,b)=>b.points-a.points),matches};
}
export function blindDraw(ids,size,random=Math.random){
 if(![2,3,4].includes(size)||new Set(ids).size!==ids.length||ids.length%size)throw Error('Roster must divide evenly into teams of the selected size');
 const a=[...ids];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return Array.from({length:a.length/size},(_,i)=>a.slice(i*size,(i+1)*size));
}
export function bestBall(round,ids){
 const players=ids.map(id=>round.players.find(p=>p.id===id));
 if(!players.length||players.some(p=>!p||p.hi==null))return {played:0,net:0,toPar:0};
 let played=0,net=0,toPar=0;
 for(const h of round.holes){const scores=players.map(p=>netAt(round.scores[p.id]?.[h.number],handicap(p,round),h.stroke));if(scores.some(s=>s==null))continue;const n=Math.min(...scores);played++;net+=n;toPar+=n-h.par}
 return {played,net,toPar};
}
export function scrambleHandicap(round,ids){
 const weights=ids.length===2?[.35,.15]:ids.length===4?[.25,.20,.15,.10]:null;
 if(!weights)throw Error('Choose two or four golfers');
 const players=ids.map(id=>round.players.find(p=>p.id===id));
 if(players.some(p=>!p||p.hi==null))return null;
 return Math.round(players.map(p=>handicap(p,round)).sort((a,b)=>a-b).reduce((s,h,i)=>s+h*weights[i],0));
}

// Foursome Wheel: every golfer faces only golfers on other complete teams.
export function teamWheel(round){
 const groups=[...new Set(round.players.map(p=>p.group_number))].map(group=>({
  group,players:round.players.filter(p=>p.group_number===group),points:0,
  holes:round.holes.map(h=>({hole:h.number,points:0,played:0}))
 })).filter(t=>t.group!=null&&t.players.length===4);
 const eligible=groups.flatMap(t=>t.players);
 const rows=eligible.map(p=>({...p,points:0,won:0,tied:0,lost:0}));
 const matches=[];
 for(let i=0;i<eligible.length;i++)for(let j=i+1;j<eligible.length;j++){
  const a=eligible[i],b=eligible[j];
  if(a.group_number===b.group_number||a.hi==null||b.hi==null)continue;
  const ha=handicap(a,round),hb=handicap(b,round),low=Math.min(ha,hb);
  for(const h of round.holes){
   const x=round.scores[a.id]?.[h.number],y=round.scores[b.id]?.[h.number];
   if(x==null||y==null)continue;
   const d=netAt(x,ha-low,h.stroke)-netAt(y,hb-low,h.stroke);
   const points=d<0?1:d===0?.5:0;
   matches.push({a:a.id,b:b.id,hole:h.number,aPoints:points,bPoints:1-points});
   for(const [p,pts] of [[a,points],[b,1-points]]){
    const row=rows.find(r=>r.id===p.id),team=groups.find(t=>t.group===p.group_number);
    row.points+=pts;row[pts===1?'won':pts===0?'lost':'tied']++;
    team.points+=pts;
    const hole=team.holes.find(v=>v.hole===h.number);hole.points+=pts;hole.played++;
   }
  }
 }
 return {teams:groups.map(t=>({...t,players:rows.filter(p=>p.group_number===t.group)})).sort((a,b)=>b.points-a.points),matches};
}
