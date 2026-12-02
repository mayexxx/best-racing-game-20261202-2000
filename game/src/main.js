// The screenshot mode freezes a deterministically simulated race frame.
import {createWorld,start,step} from './world.js';
import {render} from './render.js';
import {inputFor} from './input.js';
import {stage} from './shots.js';
import {audio} from './audio.js';
const canvas=document.querySelector('#game'),ctx=canvas.getContext('2d'),status=document.querySelector('#status'),params=new URLSearchParams(location.search),seed=Number(params.get('seed'))||1,shot=params.get('shot');let world=shot?stage(seed,shot):createWorld(seed),sound=audio(),last=0;function action(key){sound.init();if(key==='m'){sound.mute();return}if((key==='enter'||key==='click')&&world.screen==='title'){start(world);return}if((key==='p'||key==='escape')&&(world.screen==='play'||world.screen==='pause')){world.screen=world.screen==='play'?'pause':'play';return}if(key==='r'||key==='click'&&world.screen==='finish'){world=createWorld(seed);start(world)}if(key==='t'&&(world.screen==='finish'||world.screen==='pause'))world=createWorld(seed)}const read=inputFor(canvas,action);function frame(t){let dt=Math.min(.05,(t-last)/1000||0);last=t;if(!shot)step(world,dt,read());sound.update(world);render(ctx,world);status.textContent=`${world.screen}, checkpoint ${Math.min(3,world.checkpoint+1)}, speed ${Math.round(world.speed)} kilometres per hour`;requestAnimationFrame(frame)}requestAnimationFrame(frame);
