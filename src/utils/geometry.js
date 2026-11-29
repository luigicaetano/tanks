export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const wrapAngle=a=>Math.atan2(Math.sin(a),Math.cos(a));
export function segmentRectHit(x1,y1,x2,y2,r){const dx=x2-x1,dy=y2-y1;let t0=0,t1=1;for(const [p,q] of [[-dx,x1-r.x],[dx,r.x+r.w-x1],[-dy,y1-r.y],[dy,r.y+r.h-y1]]){if(!p){if(q<0)return null;continue}const t=q/p;if(p<0){if(t>t1)return null;t0=Math.max(t0,t)}else{if(t<t0)return null;t1=Math.min(t1,t)}}if(t0<0||t0>1)return null;const hx=x1+dx*t0,hy=y1+dy*t0;const eps=1e-5;return {t:t0,nx:Math.abs(hx-r.x)<eps?-1:Math.abs(hx-(r.x+r.w))<eps?1:0,ny:Math.abs(hy-r.y)<eps?-1:Math.abs(hy-(r.y+r.h))<eps?1:0};}
export function circleRect(x,y,rad,r){const px=clamp(x,r.x,r.x+r.w),py=clamp(y,r.y,r.y+r.h),dx=x-px,dy=y-py;return dx*dx+dy*dy<rad*rad;}
