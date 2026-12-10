import * as T from 'three';
const pi=Math.PI, rad=(x)=>x*pi/180;
function rings(spec,sides=60){
 const pos=[],uv=[],idx=[],geometry=new T.BufferGeometry();
 for(let j=0;j<spec.length;j++){const [y,a,b]=spec[j];for(let k=0;k<=sides;k++){const t=k/ sides *pi*2,soft=1+.014*Math.cos(5*t+4*y)+.008*Math.sin(13*t-2*y);pos.push(a*Math.cos(t)*soft,y,b*Math.sin(t)*soft);uv.push(k/sides,j/(spec.length-1))}}
 for(let j=0;j<spec.length-1;j++)for(let k=0;k<sides;k++){const a=j*(sides+1)+k,b=a+sides+1;idx.push(a,b,a+1,a+1,b,b+1)}
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.setIndex(idx);geometry.computeVertexNormals();return geometry;
}
function weave(){
 const c=document.createElement('canvas');c.width=128;c.height=128;
 const ctx=c.getContext('2d'),image=ctx.createImageData(128,128);
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){const k=(y*128+x)*4,v=128+36*Math.cos(x*pi/2)*Math.sin(y*pi/2)+13*Math.cos((x+y)*pi/4);image.data.set([v,v,v,255],k)}
 ctx.putImageData(image,0,0);const tx=new T.CanvasTexture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(3,3);tx.anisotropy=4;return tx;
}
function mesh(g,m,parent){const o=new T.Mesh(g,m);parent.add(o);return o}
function seam(pts,r,m,parent){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),Math.max(12,pts.length*4),r,6,false),m,parent)}
function trim(points,parent,m){
 const g=new T.BufferGeometry(), coords=points.flat();g.setAttribute('position',new T.Float32BufferAttribute(coords,3));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();return mesh(g,m,parent);
}
function createPolo(){
 const root=new T.Group(),classic=new T.Group(),mandarin=new T.Group(),pocket=new T.Group(),chest=new T.Group(),sleeveEmb=new T.Group();root.add(classic,mandarin,pocket,chest,sleeveEmb);
 const text=weave(),fabric=new T.MeshPhysicalMaterial({name:'FABRIC',color:'#31484b',roughness:.92,metalness:0,bumpMap:text,bumpScale:.012,sheen:.35,sheenRoughness:.78,sheenColor:new T.Color('#688387'),side:T.DoubleSide});
 const rib=fabric.clone();rib.name='RIB';rib.roughness=.84;
 const thread=new T.MeshStandardMaterial({color:'#243639',roughness:.88}), inside=new T.MeshStandardMaterial({color:'#2a2826',roughness:1,side:T.DoubleSide});
 const button=new T.MeshStandardMaterial({color:'#bbab94',roughness:.62,metalness:.08}), buttonDot=new T.MeshStandardMaterial({color:'#4e3c30',roughness:.9});
 const torso=[[-1.10,.59,.305],[-1.075,.603,.33],[-1.01,.61,.34],[-.93,.608,.343],[-.78,.60,.34],[-.61,.59,.332],[-.42,.595,.332],[-.22,.614,.345],[-.01,.635,.357],[.19,.657,.369],[.38,.674,.375],[.52,.690,.363],[.64,.699,.338],[.72,.657,.313],[.78,.553,.280],[.83,.421,.23],[.87,.313,.195],[.90,.254,.167]];
 mesh(rings(torso),fabric,root);mesh(rings([[-1.097,.595,.312],[-1.088,.605,.332],[-1.055,.611,.341],[-1.024,.612,.341]]),rib,root);
 const baseDark=mesh(new T.CircleGeometry(1,64),inside,root);baseDark.rotation.x=pi/2;baseDark.scale.set(.594,.315,1);baseDark.position.y=-1.092;
 for(const s of [-1,1]){
  const sleeve=new T.Group(); root.add(sleeve);sleeve.position.set(s*.65,.465,.008);sleeve.rotation.z=s*rad(-112);
  mesh(rings([[-.23,.29,.29],[-.14,.30,.301],[0,.288,.285],[.17,.263,.264],[.34,.223,.235],[.49,.195,.218],[.54,.194,.213]],48),fabric,sleeve);
  mesh(rings([[.485,.199,.221],[.522,.197,.220],[.547,.192,.216],[.552,.185,.207]],48),rib,sleeve);
  const end=mesh(new T.CircleGeometry(1,48),inside,sleeve);end.rotation.x=-pi/2;end.scale.set(.176,.198,1);end.position.y=.539;
  const outline=[];for(let i=0;i<=48;i++){const t=i/48*pi*2;outline.push([.200*Math.cos(t),.514,.221*Math.sin(t)])}
  seam(outline,.0055,thread,sleeve);
  seam([[s*.285,.844,.18],[s*.4,.816,.202],[s*.52,.774,.208],[s*.645,.713,.194],[s*.703,.664,.105]],.006,thread,root);
  trim([[s*.225,.874,.123],[s*.107,.831,.273],[s*.282,.618,.348],[s*.365,.788,.193]],classic,rib);
  seam([[s*.225,.877,.136],[s*.107,.839,.286],[s*.282,.627,.358],[s*.365,.792,.205]],.008,rib,classic);
 }
 const collarSpec=[[.862,.253,.168],[.892,.259,.181],[.935,.256,.169],[.971,.231,.155],[.975,.217,.145]];
 mesh(rings(collarSpec),rib,classic);
 mesh(rings([[.868,.252,.170],[.906,.258,.182],[.965,.256,.184],[1.014,.248,.175],[1.025,.235,.166]],48),rib,mandarin);
 const mandarinEdge=[];for(let i=0;i<=44;i++){const a=i/44*2*pi;mandarinEdge.push([.245*Math.cos(a),1.014,.174*Math.sin(a)])}
 seam(mandarinEdge,.007,thread,mandarin);
 const pocketMaterial=rib.clone();pocketMaterial.name='POCKET';
 const outline=[[.17,.307,.377],[.377,.307,.332],[.38,.092,.331],[.285,.036,.36],[.171,.083,.385]];
 const patch=new T.BufferGeometry();patch.setAttribute('position',new T.Float32BufferAttribute(outline.flat(),3));patch.setIndex([0,1,2,0,2,3,0,3,4]);patch.computeVertexNormals();mesh(patch,pocketMaterial,pocket);
 seam(outline.concat([outline[0]]).map(([x,y,z])=>[x,y,z+.004]),.006,thread,pocket);
 const gold=new T.MeshStandardMaterial({color:'#e7bb85',roughness:.85});
 for(let i=0;i<3;i++){
  const y=.400-i*.022;seam([[.228,y,.395],[.26,y+.002,.389],[.309-i*.009,y,.38]],.005,gold,chest);
  const ty=.275-i*.019;seam([[.905,ty+.029,.259],[.950,ty+.008,.250],[.966-i*.007,ty,.241]],.005,gold,sleeveEmb);
 }
 const neck=mesh(new T.CircleGeometry(1,56),inside,root);neck.rotation.x=-pi/2;neck.scale.set(.24,.165,1);neck.position.y=.882;
 trim([[-.055,.785,.243],[.058,.785,.243],[.058,.357,.383],[-.055,.357,.383]],root,rib);
 seam([[-.049,.758,.267],[-.049,.61,.332],[-.049,.44,.367],[-.049,.352,.388]],.0045,thread,root);
 seam([[.052,.758,.267],[.052,.61,.332],[.052,.44,.367],[.052,.352,.388]],.0045,thread,root);
 for(const [y,z] of [[.675,.328],[.555,.366],[.427,.388]]){
   const b=mesh(new T.CylinderGeometry(.027,.027,.008,24),button,root);b.rotation.x=pi/2;b.position.set(0,y,z);
   for(const n of [-1,1]){const p=mesh(new T.SphereGeometry(.0038,8,6),buttonDot,root);p.position.set(n*.0065,y,z+.004)}
 }
 return {root,materials:{fabric:[fabric,rib,pocketMaterial],thread,text},parts:{classic,mandarin,pocket,chest,sleeve:sleeveEmb}};
}
async function garment(config){
 if(config.source==='procedural')return createPolo();
 if(config.source!=='glb'||typeof config.url!=='string'||!config.url.startsWith('./')||!config.url.toLowerCase().endsWith('.glb'))throw Error('Model config unsupported');
 const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');
 const gltf=await new GLTFLoader().loadAsync(config.url);
 const root=gltf.scene, fabric=[];
 root.traverse(mesh=>{if(mesh.isMesh){for(const m of Array.isArray(mesh.material)?mesh.material:[mesh.material])if(m?.name===config.materialEditable&&!fabric.includes(m))fabric.push(m)}});
 if(!fabric.length)throw Error('GLB has no editable fabric material');
 root.updateMatrixWorld(true);const box=new T.Box3().setFromObject(root), size=box.getSize(new T.Vector3()), center=box.getCenter(new T.Vector3());
 if(!Number.isFinite(size.y)||size.y<.001)throw Error('Invalid model bounds');
 const group=new T.Group();group.add(root);root.position.sub(center);group.scale.setScalar(2.06/size.y);
 return {root:group,materials:{fabric,thread:null,text:weave()}};
}
function shadow(){
 const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d');const g=ctx.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(42,27,14,.39)');g.addColorStop(.47,'rgba(45,30,16,.22)');g.addColorStop(1,'rgba(40,25,15,0)');ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
 const m=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false});const o=new T.Mesh(new T.PlaneGeometry(3,1.65),m);o.rotation.x=-pi/2;o.position.y=-1.24;return o;
}
function softwareRenderer(){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:true});
 if(!ctx)throw Error('Canvas is unavailable');
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3();
 const world=new T.Matrix4(),mv=new T.Matrix4(),vp=new T.Matrix4();
 const light=new T.Vector3(-.46,.74,.51).normalize(),fill=new T.Vector3(.73,.28,.6).normalize();
 const idCol=new Map();let w=0,h=0;
 const fiber=document.createElement('canvas');fiber.width=fiber.height=5;const fx=fiber.getContext('2d');fx.fillStyle='#e0d0ba35';fx.fillRect(0,0,2,1);fx.fillRect(2,2,2,1);fx.fillStyle='#00000048';fx.fillRect(0,1,2,1);fx.fillRect(2,3,2,1);const fibre=ctx.createPattern(fiber,'repeat');
 const rgba=(m,shade)=>{const x=m.color?.getHex(T.SRGBColorSpace)??0x808080;const i=Math.round(shade*30),key=x+':'+i;if(!idCol.has(key)){const f=i/30,k=(q)=>Math.max(0,Math.min(255,Math.round(q*f+12*(1-f))));idCol.set(key,'rgb('+k(x>>16)+','+k(x>>8&255)+','+k(x&255)+')')}return idCol.get(key)};
 return {backend:'canvas',domElement:canvas,setPixelRatio(){},setSize(width,height){const ratio=Math.min(devicePixelRatio||1,1.15,640/width);w=canvas.width=Math.round(width*ratio);h=canvas.height=Math.round(height*ratio)},dispose(){idCol.clear()},
 render(scene,camera){
  camera.updateMatrixWorld(true);scene.updateMatrixWorld(true);ctx.clearRect(0,0,w,h);if(idCol.size>900)idCol.clear();
  const drawShadow=()=>{ctx.globalCompositeOperation='destination-over';const fog=ctx.createRadialGradient(w*.51,h*.83,0,w*.51,h*.83,w*.24);fog.addColorStop(0,'#47311b65');fog.addColorStop(1,'#47311b00');ctx.save();ctx.translate(0,h*.845);ctx.scale(1,.24);ctx.translate(0,-h*.83);ctx.fillStyle=fog;ctx.fillRect(0,0,w,h*2);ctx.restore();ctx.globalCompositeOperation='source-over'};
  const faces=[],nm=new T.Matrix3(), projected=[];
  vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  scene.traverseVisible(o=>{
   if(!o.isMesh||!o.visible||o.material.transparent)return;
   const mat=Array.isArray(o.material)?o.material[0]:o.material,g=o.geometry, positions=g.getAttribute('position'), ind=g.index;
   if(!positions)return;
   mv.multiplyMatrices(camera.matrixWorldInverse,o.matrixWorld);world.multiplyMatrices(vp,o.matrixWorld);nm.getNormalMatrix(o.matrixWorld);const count=ind?ind.count:positions.count;
   projected.length=positions.count;
   for(let i=0;i<positions.count;i++){a.fromBufferAttribute(positions,i).applyMatrix4(world);projected[i]=[(a.x+1)*w/2,(1-a.y)*h/2,a.z]}
   for(let i=0;i+2<count;i+=3){
    const ia=ind?ind.getX(i):i,ib=ind?ind.getX(i+1):i+1,ic=ind?ind.getX(i+2):i+2;
    const pa=projected[ia],pb=projected[ib],pc=projected[ic];
    if((pa[2]<-1&&pb[2]<-1&&pc[2]<-1)||(pa[0]<-4&&pb[0]<-4&&pc[0]<-4)||(pa[0]>w+4&&pb[0]>w+4&&pc[0]>w+4)||(pa[1]<-4&&pb[1]<-4&&pc[1]<-4)||(pa[1]>h+4&&pb[1]>h+4&&pc[1]>h+4))continue;
    const facing=(pb[0]-pa[0])*(pc[1]-pa[1])-(pb[1]-pa[1])*(pc[0]-pa[0]);if(facing>.15&&mat.side!==T.DoubleSide)continue;if(Math.abs(facing)<.08)continue;
    a.fromBufferAttribute(positions,ia);b.fromBufferAttribute(positions,ib);c.fromBufferAttribute(positions,ic);u.subVectors(b,a);v.subVectors(c,a);n.crossVectors(u,v).applyNormalMatrix(nm);
    if(facing>0)n.negate();const gloss=0.95-(mat.roughness??0.95),ndl=Math.max(0,n.dot(light)); const shine=.57+.53*ndl+.21*Math.max(0,n.dot(fill))+gloss*.38*Math.pow(ndl,4);
    faces.push([pa,pb,pc,(pa[2]+pb[2]+pc[2])/3,rgba(mat,shine)]);
   }
  });
  faces.sort((x,y)=>y[3]-x[3]);ctx.lineWidth=.55;ctx.lineJoin='round';
  for(const [a,b,c,z,style] of faces){ctx.fillStyle=ctx.strokeStyle=style;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.closePath();ctx.fill();ctx.stroke()}
  if(canvas.dataset.fabric==='pique'&&fibre){ctx.globalCompositeOperation='source-atop';ctx.fillStyle=fibre;ctx.globalAlpha=.48;ctx.fillRect(0,0,w,h);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
  drawShadow();canvas.dataset.triangles=faces.length;
 }};
}
function getRenderer(){
 const c=document.createElement('canvas');const attributes={alpha:true,antialias:true,powerPreference:'low-power'};
 const gl=c.getContext('webgl2',attributes);
 if(!gl)return softwareRenderer();
 try{const r=new T.WebGLRenderer({...attributes,canvas:c,context:gl});r.backend='webgl';return r}catch{return softwareRenderer()}
}
export async function startViewer(holder,config,events){
 const renderer=getRenderer();
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.45));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.17;
 const canvas=renderer.domElement;canvas.dataset.backend=renderer.backend;canvas.tabIndex=0;canvas.setAttribute('aria-label','Polo tridimensional. Rodar com as setas esquerda e direita.');holder.append(canvas);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.08,30);
 scene.add(new T.HemisphereLight('#fff5ea','#8f7766',2.0));
 for(const [color,intensity,pos] of [['#ffede2',3.0,[3,4,5]],['#c2dcff',1.25,[-4,1,2]],['#fff2dc',2.6,[2,2,-5]]]){const l=new T.DirectionalLight(color,intensity);l.position.set(...pos);scene.add(l)}
 let asset;
 try{asset=await garment(config)}catch(error){renderer.dispose();canvas.remove();throw error}
 const {root,materials,parts}=asset;scene.add(root,shadow());
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let visible=true,frame=0,dead=false;
 let yaw=.23,yawGoal=yaw,pitch=.025,pitchGoal=pitch,zoom=4.85,zoomGoal=zoom,lift=0,liftGoal=0,pan=0,panGoal=0;
 const size=(width,height)=>{const w=Math.max(40,width||holder.parentElement.clientWidth||640),h=Math.max(40,height||holder.parentElement.clientHeight||370);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();canvas.dataset.renderSize=w+'x'+h};
 const frames=()=>{if(visible&&!dead&&!frame)frame=requestAnimationFrame(draw)};
 function draw(){
  frame=0;if(!visible||dead)return;
  const a=reduced.matches||renderer.backend==='canvas'?1:.19;
  yaw+=(yawGoal-yaw)*a;pitch+=(pitchGoal-pitch)*a;zoom+=(zoomGoal-zoom)*a;lift+=(liftGoal-lift)*a;pan+=(panGoal-pan)*a;
  root.rotation.set(pitch,yaw,0);camera.position.set(pan,.13+lift,zoom);camera.lookAt(pan,lift,0);
  renderer.render(scene,camera);
  canvas.dataset.yaw=Number(yaw.toFixed(3));canvas.dataset.zoom=Number(zoom.toFixed(3));canvas.dataset.rendered='true';
  if(Math.abs(yawGoal-yaw)+Math.abs(pitchGoal-pitch)+Math.abs(zoomGoal-zoom)+Math.abs(liftGoal-lift)+Math.abs(panGoal-pan)>.003)frames();
 }
 const obs=new ResizeObserver(([o])=>{if(o.contentRect.width>0&&o.contentRect.height>0){size(o.contentRect.width,o.contentRect.height);frames()}});obs.observe(holder);
 const target={front:[.23,4.30,0,0],side:[pi/2,4.35,0,0],back:[pi,4.30,0,0],collar:[.24,2.20,.70,0],weave:[.10,2.12,.00,0],pocket:[.18,2.58,.18,.21],chest:[.15,2.45,.31,.21],sleeve:[-.40,2.84,.22,.70]};
 function setView(name,animate){const [y,z,l,x]=target[name]||target.front;yawGoal=y+Math.round((yaw-y)/(2*pi))*2*pi;pitchGoal=.025;zoomGoal=z;liftGoal=l;panGoal=x;if(!animate||reduced.matches){yaw=yawGoal;pitch=pitchGoal;zoom=z;lift=l;pan=x}frames()}
 function setParts({collar,pocket,embroidery}){
  if(parts){parts.classic.visible=collar==='classic';parts.mandarin.visible=collar==='mandarin';parts.pocket.visible=pocket==='on';parts.chest.visible=embroidery==='chest';parts.sleeve.visible=embroidery==='sleeve'}
  Object.assign(canvas.dataset,{collar,pocket,embroidery});frames()
 }
 function setMaterial(color,fabric){
  for(const m of materials.fabric){m.color.set(color);if(m.name==='RIB')m.color.multiplyScalar(.82);if(m.name==='POCKET')m.color.multiplyScalar(.88);
    if(config.source==='procedural'){m.bumpMap=materials.text;m.bumpScale=fabric==='pique'?.014:.0015}
    m.roughness=fabric==='pique'?.91:.73;
  }
  materials.thread?.color.set(color).multiplyScalar(.55);
  canvas.dataset.fabric=fabric;canvas.dataset.color=color;frames();
 }
 let pointer=null,last=0,origin=null,touchTurning=false;
 canvas.addEventListener('pointerdown',e=>{if(pointer!==null||e.button!==0)return;pointer=e.pointerId;last=e.clientX;origin=[e.clientX,e.clientY];touchTurning=e.pointerType!=='touch';try{canvas.setPointerCapture(e.pointerId)}catch{}});
 canvas.addEventListener('pointermove',e=>{if(e.pointerId!==pointer)return;if(!touchTurning){if(Math.abs(e.clientX-origin[0])<7||Math.abs(e.clientX-origin[0])<Math.abs(e.clientY-origin[1]))return;touchTurning=true;}
 const delta=e.clientX-last;last=e.clientX;if(!delta)return;yawGoal+=delta*.011;zoomGoal=4.3;liftGoal=0;panGoal=0;events.rotation();frames()});
 const up=e=>{if(e.pointerId===pointer){pointer=null;origin=null;touchTurning=false}};
 canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);canvas.addEventListener('lostpointercapture',up);
 canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();yawGoal+=(e.key==='ArrowLeft'?-.24:.24);zoomGoal=4.3;liftGoal=0;panGoal=0;events.rotation();frames()});
 function dispose(){
  if(dead)return;dead=true;obs.disconnect();if(frame)cancelAnimationFrame(frame);
  const geometrias=new Set(), materiais=new Set(), texturas=new Set([materials.text]);
  scene.traverse(o=>{if(o.isMesh){geometrias.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){materiais.add(m);for(const val of Object.values(m))if(val?.isTexture)texturas.add(val)}}});
  for(const t of texturas)t.dispose();for(const m of materiais)m.dispose();for(const g of geometrias)g.dispose();
  renderer.dispose();canvas.remove();
 }
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!dead){dispose();events.contextLost()}},{once:true});
 size(holder.clientWidth,holder.clientHeight);setView('front',false);
 return {backend:renderer.backend,setView,setMaterial,setParts,dispose,visible(v){visible=v;if(v){size(holder.clientWidth,holder.clientHeight);frames()}else if(frame){cancelAnimationFrame(frame);frame=0}}};
}
