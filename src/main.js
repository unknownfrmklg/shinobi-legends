import * as THREE from 'three';
import './style.css';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bb8c4);
scene.fog = new THREE.Fog(0x9bb8c4, 32, 105);

const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.1, 180);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.querySelector('#game').prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xdcecff, 0x59634f, 2.0));
const sun = new THREE.DirectionalLight(0xffedcf, 2.4);
sun.position.set(-22, 35, 18); sun.castShadow = true;
sun.shadow.mapSize.set(2048,2048); scene.add(sun);

const mat = (color, roughness=0.9) => new THREE.MeshStandardMaterial({color, roughness});
const groundMat=mat(0x71856a), pathMat=mat(0xc5b18b), wallMat=mat(0xd8c6a7), roofMat=mat(0x394c5c), darkMat=mat(0x263744), woodMat=mat(0x76543a), leafMat=mat(0x456d50);
function box(parent,x,y,z,sx,sy,sz,material){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function cylinder(parent,x,y,z,r1,r2,h,material,segments=10){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}

const floor=new THREE.Mesh(new THREE.PlaneGeometry(180,180),groundMat);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const road=new THREE.Mesh(new THREE.PlaneGeometry(12,100),pathMat);road.rotation.x=-Math.PI/2;road.position.set(0,.015,0);scene.add(road);
const crossRoad=new THREE.Mesh(new THREE.PlaneGeometry(90,9),pathMat);crossRoad.rotation.x=-Math.PI/2;crossRoad.position.set(0,.02,2);scene.add(crossRoad);

// Village houses
function house(x,z,scale=1,accent=roofMat){
 const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scale);scene.add(g);
 box(g,0,1.5,0,5,3.0,4.2,wallMat);
 const roof=new THREE.Mesh(new THREE.ConeGeometry(3.8,1.8,4),accent);roof.position.y=3.85;roof.rotation.y=Math.PI/4;roof.castShadow=true;g.add(roof);
 box(g,0,.85,2.12,1.1,1.7,.12,woodMat);
 for(let i=-1;i<=1;i++)box(g,i*1.35,1.8,2.17,.65,.65,.13,darkMat);
 box(g,0,3.1,2.3,2.4,.25,.18,woodMat);
 return g;
}
house(-12,-12,1.15);house(13,-13,1.1);house(-17,10,.95);house(17,13,1.2);house(-30,-2,.85);house(30,1,.9);house(-9,24,1.1);house(10,27,1.15);
house(-1,-23,1.35,mat(0x596b76));

// Academy building
const academy=new THREE.Group();academy.position.set(0,0,-34);scene.add(academy);
box(academy,0,2,0,18,4,9,wallMat);box(academy,0,4.2,0,20,.5,11,roofMat);box(academy,0,1.1,4.56,2.5,2.2,.15,woodMat);
for(let x=-6;x<=6;x+=4)box(academy,x,2.5,4.62,1.5,1.3,.12,darkMat);
const sign=box(academy,0,3.5,4.75,5,.8,.2,woodMat);

// Training yard and dummies
const yard= new THREE.Mesh(new THREE.PlaneGeometry(22,18),pathMat);yard.rotation.x=-Math.PI/2;yard.position.set(0,.03,22);scene.add(yard);
for(let i=0;i<5;i++){const x=-8+i*4; cylinder(scene,x,1.15,17,.16,.22,2.3,woodMat);box(scene,x,1.8,17,.65,.7,.3,mat(0x9d7655));}

// Trees around perimeter
for(let i=0;i<42;i++){const a=i/42*Math.PI*2;const r=48+(i%3)*5;const x=Math.cos(a)*r,z=Math.sin(a)*r;cylinder(scene,x,2,z,.35,.55,4,woodMat);const crown=new THREE.Mesh(new THREE.SphereGeometry(2.5+(i%2),10,8),leafMat);crown.position.set(x,5,z);crown.castShadow=true;scene.add(crown);}

// Lanterns
for(const z of [-18,0,18,36])for(const x of [-7,7]){cylinder(scene,x,1.7,z,.09,.12,3.4,woodMat);box(scene,x,3.1,z,.65,.55,.65,mat(0xd5a45b));const light=new THREE.PointLight(0xffc66e,.35,7);light.position.set(x,3.2,z);scene.add(light);}

// Player model, deliberately simple placeholder stylized shinobi
const player=new THREE.Group();scene.add(player);
const bodyMat=mat(0x25384c), skinMat=mat(0xd6a47d), clothMat=mat(0x17232e), bandMat=mat(0xd3aa63);
const torso= new THREE.Mesh(new THREE.CapsuleGeometry(.48,.85,5,8),bodyMat);torso.position.y=1.45;torso.castShadow=true;player.add(torso);
const head=new THREE.Mesh(new THREE.SphereGeometry(.34,16,12),skinMat);head.position.y=2.35;head.castShadow=true;player.add(head);
const hood=new THREE.Mesh(new THREE.SphereGeometry(.365,16,10,0,Math.PI*2,0,Math.PI/2),clothMat);hood.position.y=2.42;player.add(hood);
const faceBand=box(player,0,2.35,.31,.58,.13,.12,bandMat);
const legL=box(player,-.23,.48,0,.28,.85,.34,clothMat),legR=box(player,.23,.48,0,.28,.85,.34,clothMat);
const armL=box(player,-.62,1.48,0,.24,.78,.27,bodyMat),armR=box(player,.62,1.48,0,.24,.78,.27,bodyMat);
player.position.set(0,0,8);

// Friendly village NPCs
function makeNpc(x,z,shirt,turn=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=turn;scene.add(g);
 const b=new THREE.Mesh(new THREE.CapsuleGeometry(.4,.75,4,8),mat(shirt));b.position.y=1.35;g.add(b);
 const h=new THREE.Mesh(new THREE.SphereGeometry(.3,12,10),skinMat);h.position.y=2.25;g.add(h);
 const labelSprite=makeLabel('VILLAGER');labelSprite.position.set(0,3.1,0);g.add(labelSprite);
 return {group:g,baseX:x,baseZ:z,phase:Math.random()*6};
}
function makeLabel(text){const c=document.createElement('canvas');c.width=256;c.height=64;const ctx=c.getContext('2d');ctx.fillStyle='rgba(12,22,31,.8)';ctx.roundRect(3,3,250,58,12);ctx.fill();ctx.font='bold 25px Arial';ctx.fillStyle='#f0d29c';ctx.textAlign='center';ctx.fillText(text,128,41);const t=new THREE.CanvasTexture(c);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true}));s.scale.set(2.5,.62,1);return s;}
const npcs=[makeNpc(-5,4,0x547c69),makeNpc(6,-5,0x7c5360),makeNpc(4,25,0x5d688e),makeNpc(-13,-1,0x92734c)];

// Camera and controls
const keys={};let yaw=0,pitch=.22,dragging=false,lastX=0,lastY=0,velocityY=0,onGround=true;
addEventListener('keydown',e=>{keys[e.code]=true;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();});
addEventListener('keyup',e=>keys[e.code]=false);
renderer.domElement.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
renderer.domElement.addEventListener('pointerup',()=>dragging=false);
renderer.domElement.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;yaw-=dx*.004;pitch=THREE.MathUtils.clamp(pitch+dy*.002,-.15,.75);});
let touchX=0,touchY=0;const stick=document.querySelector('#stick'),knob=document.querySelector('#knob');let stickId=null;
stick.addEventListener('pointerdown',e=>{stickId=e.pointerId;stick.setPointerCapture(stickId);moveStick(e);});
stick.addEventListener('pointermove',e=>{if(e.pointerId===stickId)moveStick(e);});
function moveStick(e){const r=stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const len=Math.hypot(dx,dy),max=34;if(len>max){dx=dx/len*max;dy=dy/len*max;}touchX=dx/max;touchY=dy/max;knob.style.transform=`translate(${dx}px,${dy}px)`;}
function resetStick(){stickId=null;touchX=touchY=0;knob.style.transform='translate(0,0)';}
stick.addEventListener('pointerup',resetStick);stick.addEventListener('pointercancel',resetStick);
document.querySelector('#jumpBtn').addEventListener('pointerdown',()=>{if(onGround){velocityY=7;onGround=false;}});
function setStat(id,val){document.querySelector('#'+id+'Bar').style.width=val+'%';document.querySelector('#'+id+'Text').textContent=Math.round(val)+' / 100';}
let stamina=100,chakra=100,health=100,elapsed=0;
const clockEl=document.querySelector('#hint');
function animate(){requestAnimationFrame(animate);const dt=Math.min(frameClock.getDelta(),.05);elapsed+=dt;
 const forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-touchY;
 const side=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+touchX;
 const moving=Math.abs(forward)+Math.abs(side)>.05;const running=keys.ShiftLeft||keys.ShiftRight;const speed=running&&stamina>1?8:4.5;
 const dir=new THREE.Vector3(side,0,forward);if(dir.lengthSq()>1)dir.normalize();
 const sin=Math.sin(yaw),cos=Math.cos(yaw);const dx=(dir.x*cos+dir.z*sin)*speed*dt,dz=(dir.z*cos-dir.x*sin)*speed*dt;
 player.position.x=THREE.MathUtils.clamp(player.position.x+dx,-39,39);player.position.z=THREE.MathUtils.clamp(player.position.z+dz,-42,42);
 if(moving){player.rotation.y=Math.atan2(dx,dz);stamina=Math.max(0,stamina-(running?22:5)*dt);}else stamina=Math.min(100,stamina+14*dt);
 if(keys.Space&&onGround){velocityY=7;onGround=false;}if(!onGround){player.position.y+=velocityY*dt;velocityY-=18*dt;if(player.position.y<=0){player.position.y=0;velocityY=0;onGround=true;}}
 const swing=moving?Math.sin(performance.now()*.012)*.35:0;legL.rotation.x=swing;legR.rotation.x=-swing;armL.rotation.x=-swing*.7;armR.rotation.x=swing*.7;
 const target=new THREE.Vector3(player.position.x,player.position.y+2.2,player.position.z);
 const camDist=7.5;const desired=new THREE.Vector3(target.x+Math.sin(yaw)*camDist,target.y+2.0+pitch*4,target.z+Math.cos(yaw)*camDist);
 camera.position.lerp(desired,1-Math.pow(.001,dt));camera.lookAt(target);
 npcs.forEach(n=>{n.group.position.x=n.baseX+Math.sin(elapsed*.45+n.phase)*1.1;n.group.position.z=n.baseZ+Math.cos(elapsed*.35+n.phase)*.8;n.group.rotation.y=Math.sin(elapsed*.4+n.phase)*.5;});
 setStat('health',health);setStat('chakra',chakra);setStat('stamina',stamina);
 if(moving)clockEl.textContent=running?'Running through Hoshigakure…':'Exploring Hoshigakure…';else clockEl.textContent='Walk around the village to explore.';
 renderer.render(scene,camera);
}
const frameClock=new THREE.Clock();animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
setTimeout(()=>document.querySelector('#loading').classList.add('hide'),700);
