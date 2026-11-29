import {TANKS,SETTINGS,W,H} from './config.js';
import {spawns,walls} from './arena.js';
import {makeTank} from './tank.js';
import {makeProjectile} from './projectile.js';
import {moveTank,advanceProjectile} from './physics.js';
export class Game{
 constructor(callback){this.callback=callback;this.workers=[];this.reset()}
 reset(){this.running=false;this.finished=false;this.time=0;this.acc=0;this.tanks=TANKS.map((t,i)=>makeTank(t,spawns[i]));this.projectiles=[];this.kills=[];this.decisions=TANKS.map(()=>({move:0,turn:0,aim:0,shoot:false}));this.aiClock=0;this.errors=[];this.seq=0;this.workers.forEach(w=>w.terminate());this.workers=[];this.makeWorkers();this.callback?.()}
 makeWorkers(){TANKS.forEach((_,i)=>{const worker=new Worker(new URL('./ai-worker.js',import.meta.url),{type:'module'});worker.onmessage=e=>{const m=e.data;if(m.type==='decision')this.decisions[i]=this.cleanDecision(m.decision,i);if(m.type==='error'){const message=`TANK 0${i+1}: ${m.message}`;this.errors.push(message);console.error('[IRONCLAD AI]',message)}this.callback?.()};worker.onerror=e=>{const message=`TANK 0${i+1}: ${e.message}`;this.errors.push(message);console.error('[IRONCLAD AI]',message)};worker.postMessage({type:'init',url:new URL(`./ai/tank${i+1}.js`,import.meta.url).href});this.workers.push(worker)})}
 cleanDecision(d,i){if(!d||typeof d!=='object')return{move:0,turn:0,aim:0,shoot:false};const finite=Number.isFinite(d.aim);return{move:Math.max(-1,Math.min(1,Math.sign(d.move||0))),turn:Math.max(-1,Math.min(1,Math.sign(d.turn||0))),aim:finite?d.aim:this.tanks[i].aim,shoot:d.shoot===true}}
 start(){if(!this.finished)this.running=true}
 pause(){this.running=false}
 snapshot(i){const self=this.tanks[i];return Object.freeze({self:Object.freeze({id:self.id,x:self.x,y:self.y,angle:self.angle,health:self.health,alive:self.alive}),enemies:this.tanks.filter(t=>t.id!==self.id).map(t=>Object.freeze({id:t.id,x:t.x,y:t.y,health:t.health,alive:t.alive})),projectiles:this.projectiles.map(p=>({x:p.x,y:p.y,vx:p.vx,vy:p.vy,owner:p.owner})),walls:walls.map(w=>({...w})),arena:{width:W,height:H},time:this.time,tankId:self.id})}
 requestAI(){for(let i=0;i<4;i++)if(this.tanks[i].alive)this.workers[i]?.postMessage({type:'decide',seq:this.seq++,state:this.snapshot(i)})}
 update(realDt,speed=1){if(!this.running)return;let dt=Math.min(realDt,.05)*speed;this.acc+=dt;const step=1/60;while(this.acc>=step&&this.running){this.tick(step);this.acc-=step}this.callback?.()}
 tick(dt){this.time+=dt;this.aiClock+=dt;if(this.aiClock>=SETTINGS.aiInterval){this.aiClock=0;this.requestAI()}for(let i=0;i<4;i++){const t=this.tanks[i],d=this.decisions[i];if(!t.alive){t.explosion=Math.max(0,t.explosion-dt);continue}t.cooldown=Math.max(0,t.cooldown-dt);t.flash=Math.max(0,t.flash-dt);t.aim=d.aim;moveTank(t,d.move,d.turn,dt,this.tanks);if(d.shoot&&t.cooldown===0){this.projectiles.push(makeProjectile(t,t.aim,SETTINGS));t.cooldown=SETTINGS.fireCooldown;t.flash=.08}}
 const old=this.projectiles.length;this.projectiles=this.projectiles.filter(p=>advanceProjectile(p,dt,this.projectiles,this.tanks,(t,p)=>this.damage(t,p)));if(old!==this.projectiles.length)this.callback?.();const alive=this.tanks.filter(t=>t.alive);if(alive.length<=1){this.finished=true;this.running=false;this.winner=alive[0]||null;this.callback?.()}}
 damage(t,p){t.health=Math.max(0,t.health-SETTINGS.damage);if(t.health===0){t.alive=false;t.explosion=1;const killer=this.tanks.find(x=>x.id===p.owner);if(killer)killer.kills++;this.kills.push({victim:t.id,killer:p.owner,time:this.time})}}
}
