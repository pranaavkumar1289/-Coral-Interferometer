import {clamp} from './math.js';
export function rippleEnergy(nodes,phase){const gap=Math.abs(nodes[0]-nodes[1]);const mismatch=gap===1?0:gap===0?24:gap===2?48:72;return clamp(Math.round(mismatch+Math.abs(Math.sin(phase))*7),0,100);}
export function isCancelled(nodes,phase){return Math.abs(nodes[0]-nodes[1])===1&&Math.abs(Math.sin(phase))<.72;}
export function shiftNode(s,step){const i=s.selected;s.splitters[i]=clamp(s.splitters[i]+step,0,3);s.moves=Math.max(0,s.moves-1);}