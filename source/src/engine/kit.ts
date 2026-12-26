import * as T from 'three'
import type {GLTF} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {clamp,grade,bankGrade,rng,surface,type Skier} from './slope'
import {SPACING} from './grooves'
import {railLift,rails} from './course'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import aerial from './shaders/aerial.glsl?raw'
import heaven from './shaders/heaven.glsl?raw'
import {lampCode,lampUniforms} from './lamps'
import type {Env} from './resort/mason'
import {probeCode,type Materials,type volumeUniforms} from './gi/assets'

// Printed topsheet, drawn once. The rider reads it from the tail, so the top of
// the canvas is the tip of the ski.
function topsheet(){
  const w=256,h=2560,c=document.createElement('canvas');c.width=w;c.height=h
  const g=c.getContext('2d')!,random=rng(4181)
  const sky=g.createLinearGradient(0,0,0,h)
  for(const [k,v] of [[0,'#ff8a3a'],[.09,'#f4603a'],[.18,'#8d3763'],[.29,'#24376f'],[.46,'#0c2147'],[1,'#071326']] as const)sky.addColorStop(k,v)
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  g.fillStyle='#ffe0a2';g.beginPath();g.arc(w*.60,h*.115,30,0,7);g.fill()
  // Three ridge lines, near ones darker, each with its own snow side.
  for(const [base,rise,rock,snow] of [[.205,150,'#5b4274','#c9a7c4'],[.245,190,'#2c3a6b','#dfe6f5'],[.30,170,'#10244a','#f5f8ff']] as const){
    let x=-30
    while(x<w+30){
      const s=60+random()*64,top=h*base-rise*(.5+.5*random()),foot=h*base+150,px=x+s*.5
      g.fillStyle=rock;g.beginPath();g.moveTo(x-34,foot);g.lineTo(px,top);g.lineTo(x+s+34,foot);g.fill()
      g.fillStyle=snow;g.beginPath();g.moveTo(px,top)
      for(let i=1;i<=6;i++)g.lineTo(px+i*(7+random()*3),top+i*17)
      for(let i=6;i>=1;i--)g.lineTo(px+i*(random()*5-1),top+i*(15+random()*4))
      g.fill();x+=s*.72
    }
  }
  const fade=g.createLinearGradient(0,h*.29,0,h*.40);fade.addColorStop(0,'#0c214700');fade.addColorStop(1,'#0c2147')
  g.fillStyle=fade;g.fillRect(0,h*.29,w,h*.11);g.fillStyle='#0c2147';g.fillRect(0,h*.40,w,h*.02)
  // Speed stripes run the length of the forebody.
  for(const [x,a,b,ww,col] of [[34,.36,.93,7,'#ff6a2c'],[48,.41,.88,2.5,'#ffc37a'],[w-36,.39,.90,3,'#3fb7e6']] as const){g.fillStyle=col;g.fillRect(x,h*a,ww,h*(b-a))}
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f6f8ff'
  g.font='900 118px "Songti SC","Noto Serif SC",serif';g.fillText('雪',w/2+4,h*.455);g.fillText('境',w/2+4,h*.507)
  g.font='700 34px "Avenir Next","Helvetica Neue",sans-serif';g.fillStyle='#ff9a5a';g.fillText('4000 M',w/2+4,h*.549)
  g.save();g.translate(w/2+4,h*.66);g.rotate(-Math.PI/2);g.font='800 58px "Avenir Next","Helvetica Neue",sans-serif';g.fillStyle='#dfe8ff22';g.fillText('SNOWBOUND',0,0);g.restore()
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
  return t
}
/** part: 0 printed deck, 1 sidewall, 2 steel edge, 3 sintered base, 4 pole. */
function finishMaterial(maps:Materials,env:Env,print:T.Texture|null) {
  const m=new T.MeshStandardMaterial({color:0xffffff,metalness:.19,roughness:.39,side:T.DoubleSide})
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,env.aerial,lampUniforms,{kitSnow:{value:maps.powder},kitRust:{value:maps.iron},print:{value:print},anchor:env.anchor})
    s.vertexShader='attribute float part;varying float vPart;varying vec2 laminate;varying vec3 vAt,vFace;uniform vec3 anchor;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      laminate=uv;vPart=part;vAt=(modelMatrix*vec4(position,1.)).xyz+anchor;vFace=mat3(modelMatrix)*normal;`)
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      uniform sampler2D kitSnow,kitRust${print?',print':''};varying float vPart;varying vec2 laminate;varying vec3 vAt,vFace;
      ${aerial}${heaven}${lampCode}
      float kitCrust,kitGloss;`)
    s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 p=laminate;
      float edge=min(p.x,1.-p.x);
      float ice=texture2D(kitSnow,p*vec2(.44,5.1)).r,grains=texture2D(kitSnow,p*vec2(1.72,21.)).b;
      float scratches=texture2D(kitRust,p*vec2(.83,3.77)).r;
      float hair=1.-smoothstep(.0,.10,abs(fract(p.x*7.+p.y*3.1+.4*sin(p.y*41.))-.5))*1.;
      vec3 paint;kitGloss=1.;
      ${print?`
      // 2/2 twill: each tow passes over two and under two, one step per row.
      vec2 tow=vec2(p.x*46.,p.y*600.);
      float over=step(2.,mod(floor(tow.x)+floor(tow.y),4.));
      vec2 cell=fract(tow)-.5;
      float round=over>.5?1.-3.2*cell.x*cell.x:1.-3.2*cell.y*cell.y;
      float seen=1.-smoothstep(.35,1.3,max(fwidth(tow.x),fwidth(tow.y)));
      vec3 carbon=mix(vec3(.021,.024,.030),mix(vec3(.010,.011,.014),vec3(.052,.058,.070),over)*(.45+.65*round),seen);
      vec3 art=texture2D(print,p).rgb;
      float bare=smoothstep(.070,.058,edge)+smoothstep(.355,.33,p.y);
      paint=mix(art,carbon*(1.+art*3.),clamp(bare,0.,1.));
      paint=mix(paint,vec3(.30,.32,.36),smoothstep(.030,.060,scratches)*.28);
      if(vPart>.5&&vPart<1.5){paint=vec3(.86,.20,.045)*(.8+.3*grains);kitGloss=.35;}
      if(vPart>1.5&&vPart<2.5){paint=vec3(.60,.63,.68)*(.72+scratches*5.);kitGloss=1.4;}
      if(vPart>2.5){paint=vec3(.018,.020,.026);kitGloss=.5;}
      // Powder rides on the shovel and packs in behind the bindings' wake.
      float shovel=smoothstep(.86,.99,p.y);
      kitCrust=smoothstep(.62,.80,ice*.78+grains*.30-.55*edge*(1.-shovel)+.10*shovel+.10*smoothstep(.12,.0,edge))*step(vPart,1.5);
      kitCrust*=.92;
      `:`
      paint=vec3(.030,.034,.042)*(.86+scratches*4.);
      paint=mix(paint,vec3(.82,.13,.03),smoothstep(.02,.0,abs(p.y-.62)-.05));
      paint=mix(paint,vec3(.80,.82,.86),smoothstep(.006,.0,abs(p.y-.55)-.004));
      kitCrust=smoothstep(.70,.80,ice)*smoothstep(.30,.12,p.y)*.8;`}
      diffuseColor.rgb=mix(paint,vec3(.80,.88,1.)*(.70+.5*grains),kitCrust);
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(vPart>1.5&&vPart<2.5?.24:.30+scratches*1.6,.92,kitCrust);
    `).replace('#include <metalnessmap_fragment>',`
      #include <metalnessmap_fragment>
      metalnessFactor=(vPart>1.5&&vPart<2.5?.62:.04)*(1.-kitCrust);
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      normal=normalize(normal+vec3((grains-.5)*kitCrust*.8,(ice-.5)*kitCrust*.8,(scratches-.016)*.30));
    `).replace('#include <opaque_fragment>',`
      {
        // Clear lacquer over the print: a sharp mirror of the actual sunset.
        vec3 eye=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
        vec3 n=normalize(vFace);if(dot(n,eye)<0.)n=-n;
        n=normalize(n+vec3(scratches-.016,0.,grains-.5)*.05);
        float fresnel=.045+.955*pow(1.-saturate(dot(n,eye)),5.);
        vec3 r=reflect(-eye,n);
        vec3 mirror=min(heaven(r,mountains),vec3(9.));
        float steel=vPart>1.5&&vPart<2.5?1.:0.;
        float spark=pow(saturate(dot(r,vec3(-.47,.105,-.877))),steel>.5?26.:180.);
        outgoingLight+=(1.-kitCrust)*kitGloss*(mirror*mix(fresnel,.42,steel)+vec3(5.2,2.5,.95)*spark*mix(.35,1.3,steel));
        outgoingLight+=diffuseColor.rgb*(warmLight(vAt,n)*.30+vec3(.10,.12,.17));
        outgoingLight+=kitCrust*vec3(.9,.42,.17)*pow(1.-saturate(dot(n,eye)),2.)*.35;
      }
      #include <opaque_fragment>
    `)
  }
  m.customProgramCacheKey=()=>print?'ski-deck':'ski-pole'
  return m
}
function marked(g:T.BufferGeometry,part:number){
  g.setAttribute('part',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(part),1));return g
}
function ski(side:number,material:T.Material) {
  const group=new T.Group()
  // z along the ski, rocker height, relative width.
  const key=[[-.938,.072,.10],[-.931,.058,.63],[-.911,.039,.94],[-.888,.025,1.02],[-.74,.008,1.04],[-.35,.012,.90],[0,.014,.81],[.36,.010,.86],
    [.671,.007,.98],[.88,.008,1.08],[1.032,.013,1.16],[1.15,.032,1.21],[1.24,.074,1.235],[1.296,.113,1.22],[1.326,.138,1.17],
    [1.349,.156,1.08],[1.366,.168,.93],[1.381,.177,.69],[1.392,.184,.40],[1.397,.187,.06]]
  const rows:number[][]=[]
  for(let j=0;j<key.length-1;j++){
    const a=key[j],b=key[j+1],n=Math.max(1,Math.round((b[0]-a[0])/.05))
    for(let i=0;i<n;i++){const t=i/n;rows.push(a.map((q,k)=>q+(b[k]-q)*t))}
  }
  rows.push(key[key.length-1])
  const W=.092,xyz:number[]=[],uv:number[]=[],part:number[]=[],index:number[]=[]
  // Separate strips keep the bevel, the sidewall and the steel crisp.
  const strip=(points:(u:number,w:number,thick:number)=>[number,number],n:number,kind:number)=>{
    const base=xyz.length/3
    rows.forEach(([z,y,w],j)=>{
      const thick=.030*Math.min(1,Math.min((z+.94)/.10,(1.40-z)/.13)*.55+.45)*(1-.42*Math.min(1,Math.abs(z)/1.3))
      for(let i=0;i<=n;i++){
        const [x,h]=points(i/n,W*w,thick)
        xyz.push(x,.020+y+h,-z);uv.push(.5+x/(2*W*w+1e-5),(z+.938)/2.335);part.push(kind)
        if(j&&i){const o=base+j*(n+1)+i;index.push(o-n-2,o-n-1,o-1,o-n-1,o,o-1)}
      }
    })
  }
  strip((u,w,t)=>{const x=u*2-1,b=Math.max(0,Math.abs(x)-.90)/.10;return [x*w*.965,t+.0035*(1-x*x)-.0075*b*b]},16,0)
  for(const q of [-1,1]){
    strip((u,w,t)=>[q*w*(.965+.03*u),t-.0075-(t-.0125)*u],1,1)
    strip((u,w)=>u<.5?[q*w*(.997+.02*u),.0050-.004*u]:[q*w*(1.007-.18*(u-.5)),.0030-.006*(u-.5)],2,2)
  }
  strip((u,w)=>[(1-2*u)*w*.93,0],2,3)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('part',new T.Float32BufferAttribute(part,1))
  geo.setIndex(index);geo.computeVertexNormals()
  const board=new T.Mesh(geo,material)
  board.castShadow=true;board.receiveShadow=true
  group.add(board)
  // Toe piece, plate, heel: seen from the chase camera and in the air.
  const dark=new T.MeshStandardMaterial({color:0x1b2632,roughness:.52}),trim=new T.MeshStandardMaterial({color:0xe2541f,roughness:.46}),steel=new T.MeshStandardMaterial({color:0xb9c2cc,roughness:.3,metalness:.6})
  const fit=(w:number,h:number,d:number,y:number,z:number,m:T.Material,r=.012)=>{const b=new T.Mesh(new RoundedBoxGeometry(w,h,d,2,r),m);b.position.set(0,y,z);b.castShadow=true;group.add(b)}
  fit(.128,.022,.56,.066,0,dark,.008);fit(.118,.060,.105,.104,-.205,trim,.020);fit(.092,.030,.060,.143,-.218,dark,.012)
  fit(.112,.078,.125,.112,.205,trim,.024);fit(.070,.050,.070,.166,.222,dark,.016);fit(.018,.020,.20,.090,0,steel,.006)
  group.position.x=side*SPACING
  return group
}
function pole(side:number,material:T.Material) {
  const group=new T.Group()
  const tube=new T.Mesh(marked(new T.CylinderGeometry(.0135,.0065,2.25,20),4),material)
  tube.position.y=.49
  const frost=new T.MeshStandardMaterial({color:0x20252d,roughness:.5}),snowy=new T.MeshStandardMaterial({color:0xe6eeff,roughness:.95})
  // Powder basket: a dished rubber star with snow packed between its arms.
  const basket=new T.Mesh(new T.TorusGeometry(.060,.0062,8,40),frost)
  basket.rotation.x=Math.PI/2;basket.position.y=-.51
  const hub=new T.Mesh(new T.CylinderGeometry(.016,.022,.034,16),frost);hub.position.y=-.505
  const packed=new T.Mesh(new T.SphereGeometry(.043,14,8),snowy);packed.scale.y=.22;packed.position.y=-.503
  const tip=new T.Mesh(new T.ConeGeometry(.0065,.042,10),new T.MeshStandardMaterial({color:0xc9d2dc,metalness:.7,roughness:.25}));tip.rotation.x=Math.PI;tip.position.y=-.655
  group.add(tube,basket,hub,packed,tip)
  for(let i=0;i<6;i++) {
    const arm=new T.Mesh(new T.BoxGeometry(.050,.010,.010),frost)
    arm.rotation.y=i*Math.PI/3;arm.position.set(Math.cos(i*Math.PI/3)*.037,-.51,-Math.sin(i*Math.PI/3)*.037)
    group.add(arm)
  }
  group.position.set(side*1.003,.532,-.855)
  group.rotation.set(.73,0,side*.15)
  return group
}

export function equipment(world:T.Group,gltf:GLTF,finish:T.Group,lighting:ReturnType<typeof volumeUniforms>,maps:Materials,env:Env) {
  const actor=gltf.scene
  const mixer=new T.AnimationMixer(actor)
  const clips=gltf.animations
  const idle=mixer.clipAction(T.AnimationClip.findByName(clips,'idle')!)
  const wave=mixer.clipAction(T.AnimationClip.findByName(clips,'wave')!)
  wave.play()
  const guest={value:1}
  const hand=actor.getObjectByName('RightArm'),back=actor.getObjectByName('Spine')
  const armRest=hand?.quaternion.clone(),backRest=back?.quaternion.clone()
  actor.traverse(c=>{
    if(!(c instanceof T.Mesh))return
    c.castShadow=false
    c.layers.set(1)
    const mat=c.material as T.MeshStandardMaterial
    mat.roughness=.93;mat.metalness=0
    mat.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,lighting,{uGuest:guest})
      shader.vertexShader=probeCode+'\nuniform vec3 uOrigin; varying vec3 vGI;\n'+shader.vertexShader.replace('#include <project_vertex>',`
        #include <project_vertex>
        vec3 point=(modelMatrix*vec4(transformed,1.)).xyz-uOrigin;
        vGI=irradiance(point,normalize(mat3(modelMatrix)*objectNormal));
      `)
      shader.fragmentShader='uniform float uGuest;varying vec3 vGI;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 bounceLit=diffuseColor.rgb*vGI;
        float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
        vec3 velvet=vec3(.127,.174,.246)*rim;
        vec3 snowFill=diffuseColor.rgb*vec3(.269,.273,.344);
        outgoingLight=mix(outgoingLight+snowFill,bounceLit*1.16,uGuest)+velvet;
        #include <opaque_fragment>
      `)
    }
  })
  const rig=new T.Group()
  const laminate=finishMaterial(maps,env,topsheet()),brushed=finishMaterial(maps,env,null)
  const sleds=[ski(-1,laminate),ski(1,laminate)],poles=[pole(-1,brushed),pole(1,brushed)]
  // The approved chibi stance is narrower than a human skier's. Extend
  // the heel plates inward under the rig's feet without modifying its bones.
  const mounts=new T.Group()
  const heelMaterial=new T.MeshStandardMaterial({color:0x162c47,roughness:.55})
  for(const side of [-1,1]) {
    const heel=new T.Mesh(new T.BoxGeometry(.252,.09,.275),heelMaterial)
    heel.position.set(side*.142,.096,0)
    heel.castShadow=true
    const clasp=new T.Mesh(new T.BoxGeometry(.163,.045,.066),new T.MeshStandardMaterial({color:0xe34921}))
    clasp.position.set(side*.112,.142,.101)
    mounts.add(heel,clasp)
  }
  rig.add(...sleds,...poles,mounts)
  world.add(rig)
  finish.add(actor)
  let host=true
  function update(p:Skier,third:boolean,t:number) {
    const glide=clamp(p.speed/30)
    const railPitch=p.grinding?(railLift(p.s+.3,rails[p.rail])-railLift(p.s-.3,rails[p.rail]))/.6:0
    const angle=Math.atan((grade(p.s,p.x,-Math.tan(p.yaw))+railPitch)*Math.cos(p.yaw))
    const rollOnSnow=p.grounded?Math.atan(bankGrade(p.s,p.x))*Math.cos(p.yaw):0
    const kick=Math.sin(Math.PI*p.trickPhase)
    const spin=p.trick==='spin'?Math.PI*2*p.trickPhase*(p.trickPhase*(3-2*p.trickPhase)):0
    const grab=p.trick==='grab'?kick:0
    const flying=!p.grounded
    const pitch=flying?clamp(.11+.024*p.vertical,-.22,.28):angle
    rig.position.set(p.x,p.y+.018,-p.s)
    rig.rotation.set(pitch+.13*grab,p.yaw+(third?spin+1.07*grab:Math.sin(spin)*.4+.24*grab),
      rollOnSnow-.084*p.bank+grab*.51+Math.sin(spin)*.18,'YXZ')
    rig.visible=p.s<3996.5
    for(let i=0;i<2;i++) {
      const side=i*2-1
      // Both skis roll onto the same edges; the inside ski leads the turn.
      sleds[i].rotation.set(flying?.048*side:0,-side*(flying?.102:.060)-p.bank*.055,-p.bank*.42)
      sleds[i].position.z=side*p.bank*.107-(side*p.bank>0?.075*Math.abs(p.bank):0)
      if(flying||p.grinding)sleds[i].position.y=.074*side*kick
      else {
        const px=p.x+side*SPACING*Math.cos(p.yaw),station=p.s+side*SPACING*Math.sin(p.yaw)
        const dy=surface(station,px)-p.y-side*SPACING*Math.sin(rollOnSnow)
        const tip=surface(station+1.07*Math.cos(p.yaw),px-1.07*Math.sin(p.yaw))
        sleds[i].position.y=dy+.026*Math.abs(p.bank)
        sleds[i].rotation.x=Math.max(0,Math.atan((tip-p.y-dy)/1.07)-pitch-.009)
      }
      poles[i].rotation.x=(third?-.44:.83)+.095*Math.sin(t*3.2+i*3.14)*glide+p.bank*side*.11
      poles[i].scale.y=third?.59:1
      poles[i].rotation.z=side*(third?.15:-.27)
      poles[i].position.x=side*(third?.43:1.565)
      poles[i].position.y=third?.41:.574
      poles[i].position.z=third?.19:-.731
    }
    mounts.visible=third
    const inHut=!third
    if(host!==inHut) {
      host=inHut
      ;(host?finish:rig).add(actor)
      if(host){idle.stop();wave.play()}else{wave.stop();idle.play()}
    }
    if(host) {
      actor.position.set(.044,.619,-2.829)
      actor.rotation.set(0,.134,0)
      actor.scale.setScalar(2.01)
    } else {
      actor.position.set(0,.13,0)
      actor.rotation.set(-.16-grab*.47+kick*.54,Math.PI+.29*grab,p.bank*.235+grab*.31)
      actor.scale.setScalar(1.43)
    }
    guest.value=+host
    if(hand&&armRest)hand.quaternion.copy(armRest)
    if(back&&backRest)back.quaternion.copy(backRest)
    mixer.setTime(t)
    if(!host&&p.trick){
      if(hand)hand.rotation.z-=kick*1.17
      if(back)back.rotation.x+=grab*.39
    }
    return flying?clamp(Math.atan2(p.vertical,Math.max(p.speed,1)),-.42,.28):angle
  }
  return {update,actor,rig}
}
