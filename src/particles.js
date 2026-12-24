import {rand} from './math.js';
export function burst(s,x,y,n=20){for(let i=0;i<n;i++){const a=rand(0,Math.PI*2),v=rand(25,110);s.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rand(.3,.9),size:rand(1,4)});}}
export function tickParticles(s,dt){s.particles=s.particles.filter(p=>p.life>0);for(const p of s.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;p.vx*=.985;p.vy*=.985;}}
export function drawParticles(ctx,s){for(const p of s.particles){ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle='#8cfff0';ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;}