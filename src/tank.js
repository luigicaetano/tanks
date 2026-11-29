import {SETTINGS} from './config.js';
export function makeTank(meta,spawn){return {...meta,x:spawn.x,y:spawn.y,angle:spawn.angle,aim:spawn.angle,health:100,alive:true,kills:0,cooldown:0,moving:0,flash:0,explosion:0};}
