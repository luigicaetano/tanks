import {W,H} from './config.js';
export const walls=[
 {x:0,y:0,w:W,h:18},{x:0,y:H-18,w:W,h:18},{x:0,y:0,w:18,h:H},{x:W-18,y:0,w:18,h:H},
 // Four symmetric interrupted dividers create cross-shaped lanes and firing lines.
 {x:472,y:18,w:16,h:218},{x:472,y:424,w:16,h:198},{x:18,y:312,w:208,h:16},{x:376,y:312,w:208,h:16},{x:734,y:312,w:208,h:16},
 // Four mirrored concrete blocks with diagonal approach lanes.
 {x:172,y:126,w:78,h:18},{x:710,y:126,w:78,h:18},{x:172,y:496,w:78,h:18},{x:710,y:496,w:78,h:18},
 {x:274,y:177,w:18,h:72},{x:668,y:177,w:18,h:72},{x:274,y:391,w:18,h:72},{x:668,y:391,w:18,h:72},
 {x:363,y:80,w:64,h:18},{x:533,y:80,w:64,h:18},{x:363,y:542,w:64,h:18},{x:533,y:542,w:64,h:18},
 {x:383,y:233,w:18,h:48},{x:559,y:233,w:18,h:48},{x:383,y:359,w:18,h:48},{x:559,y:359,w:18,h:48}
];
export const spawns=[{x:88,y:88,angle:Math.PI/4},{x:872,y:88,angle:3*Math.PI/4},{x:88,y:552,angle:-Math.PI/4},{x:872,y:552,angle:-3*Math.PI/4}];
