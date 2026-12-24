import {LEVELS} from './config.js';
export function createState(level=0){return {level,splitters:level===0?[0,2]:[0,3],selected:0,moves:LEVELS[level].moves,energy:100,alert:0,time:0,particles:[],status:'playing'};}
export function restartState(s){Object.assign(s,createState(s.level));}
export function advanceState(s){Object.assign(s,createState(1));}