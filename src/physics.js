import {walls} from './arena.js';
import {circleRect,segmentRectHit,clamp} from './utils/geometry.js';
import {W,H,SETTINGS} from './config.js';
function circleTank(x,y,tank,r){return Math.hypot(x-tank.x,y-tank.y)<r+14}
export function moveTank(tank,move,turn,dt,tanks=[]){if(!tank.alive)return;tank.angle+=turn*SETTINGS.turnSpeed*dt;tank.moving=move;const nx=tank.x+Math.cos(tank.angle)*move*SETTINGS.tankSpeed*dt,ny=tank.y+Math.sin(tank.angle)*move*SETTINGS.tankSpeed*dt,r=SETTINGS.tankRadius;let x=nx,y=ny;if(walls.some(w=>circleRect(x,tank.y,r,w)))x=tank.x;if(walls.some(w=>circleRect(x,y,r,w)))y=tank.y;if(walls.some(w=>circleRect(tank.x,y,r,w)))y=tank.y;
 // Tank-to-tank collision is resolved after walls; destroyed hulls are scenery only.
 const hit=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)<32;
 if(x!==tank.x||y!==tank.y){for(const other of tanks)if(other!==tank&&other.alive&&hit({x,y},other)){x=tank.x;y=tank.y;break}}
 tank.x=clamp(x,r+18,W-r-18);tank.y=clamp(y,r+18,H-r-18);
}
export function advanceProjectile(p,dt,projectiles,tanks,onHit){const maxStep=3,dist=Math.hypot(p.vx,p.vy)*dt,n=Math.max(1,Math.ceil(dist/maxStep)),step=dt/n;for(let i=0;i<n&&p.life>0;i++){p.px=p.x;p.py=p.y;let nx=p.x+p.vx*step,ny=p.y+p.vy*step;const r=SETTINGS.projectileRadius;let hit=null;for(const wall of walls){const h=segmentRectHit(p.x,p.y,nx,ny,{x:wall.x-r,y:wall.y-r,w:wall.w+2*r,h:wall.h+2*r});if(h&&(!hit||h.t<hit.t))hit=h}if(hit){if(p.bounces>=SETTINGS.maxBounces){p.life=0;break}if(hit.nx)p.vx=-p.vx;if(hit.ny)p.vy=-p.vy;p.bounces++;p.x+=p.vx*step*(1-hit.t)+hit.nx*.02;p.y+=p.vy*step*(1-hit.t)+hit.ny*.02}else{p.x=nx;p.y=ny}
 for(const t of tanks){if(t.alive&&t.id!==p.owner&&circleTank(p.x,p.y,t,r)){onHit(t,p);p.life=0;break}}
 }p.life-=dt;return p.life>0}
