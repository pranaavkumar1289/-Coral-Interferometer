export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const rand=(a,b)=>a+Math.random()*(b-a);
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const smooth=t=>t*t*(3-2*t);