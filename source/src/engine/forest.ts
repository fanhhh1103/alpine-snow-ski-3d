import * as T from 'three'
import {center,forest,lane,rng,surface} from './slope'
import {beyondLodge} from './snow'
import aerial from './shaders/aerial.glsl?raw'
import type {alpine} from './alpine'
import type {Materials} from './gi/assets'

// Near fir trees carry real crowns: whorls of curved, alpha-tested boughs
// with individual tip droop, lean, snow-light normals and a tapered trunk.
function boughs() {
  const rand=rng(64981)
  const pos:number[]=[],uv:number[]=[],normals:number[]=[],colors:number[]=[],index:number[]=[]
  for(let j=0;j<17;j++){
    const y=.098+j*.054
    const n=Math.round(9-j*.235)
    for(let i=0;i<n;i++){
      const a=2*Math.PI*i/n+j*2.38+rand()*.21
      const r=(.258*(1-j/18)**.72+.017)*(.78+rand()*.39)
      const y0=y+(rand()-.5)*.066, bend=rand()*.39
      const start=pos.length/3
      for(let k=0;k<4;k++)for(let l=0;l<=1;l++){
        const u=k/3, t=a+bend*(u-.22)+l*.167
        const span=r*(u-.047)
        const lift=(l-.656)*r*.64+.039*u-.017*u*u
        pos.push(Math.cos(t)*span,y0+lift,Math.sin(t)*span)
        uv.push(u,l)
        const normal=new T.Vector3(Math.cos(a)*(.35+u*.38),.73+l*.41,Math.sin(a)*(.35+u*.38)).normalize()
        normals.push(...normal.toArray())
        const lum=.58+.21*l+.36*u+.097*rand()
        colors.push(lum*.93,lum*.968,lum)
      }
      for(let k=0;k<3;k++){
        const o=start+k*2
        index.push(o,o+1,o+3,o,o+3,o+2)
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setIndex(index)
  return g
}
function canopy(map:T.Texture,near:boolean,env:ReturnType<typeof alpine>){
  const m=new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:near?.38:.41,vertexColors:near})
  m.shadowSide=T.DoubleSide
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,env.aerial)
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+aerial)
    s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      normal*=faceDirection;
      vec3 localUp=mat3(viewMatrix)*vec3(0.,1.,0.);
      vec3 solar=mat3(viewMatrix)*vec3(-.47,.105,-.877);
      float cap=smoothstep(.087,.56,diffuseColor.g);
      normal=normalize(normal+localUp*(.54+cap*.32));
    `).replace('#include <opaque_fragment>',`
      float sideLight=pow(max(0.,dot(-normalize(vViewPosition),solar)),4.);
      float fringe=smoothstep(.34,.87,cap)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
      outgoingLight+=cap*(.022+sideLight*.23)*vec3(1.,.62,.29);
      outgoingLight+=fringe*(.23+sideLight*.47)*vec3(.89,.492,.185);
      outgoingLight*=mix(vec3(.58,.72,.735),vec3(.98,1.,1.11),cap);
      outgoingLight=atmosphere(outgoingLight,vViewPosition);
      #include <opaque_fragment>
    `).replace('#include <fog_fragment>','')
  }
  return m
}
function rockGeometry() {
  const g=new T.IcosahedronGeometry(1,3)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const h=.081*Math.sin(7*x+z*3)*Math.sin(8*z-2.8*y)+.071*Math.sin(x*3+8*y)
    p.setXYZ(i,x*(1+h),.79*y+.23*x+.12*z+h,z*(1+h*.58))
  }
  // Preserve continuity across the icosahedron's duplicated edge vertices.
  for(let i=0;i<p.count;i++){
    const a=new T.Vector3(p.getX(i),p.getY(i)*1.2-.21*p.getX(i),p.getZ(i)).normalize()
    g.attributes.normal.setXYZ(i,a.x,a.y,a.z)
  }
  return g
}
function rockMaterial(maps:Materials,env:ReturnType<typeof alpine>){
  const mat=new T.MeshStandardMaterial({roughness:.87})
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,env.aerial)
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+aerial).replace('#include <opaque_fragment>','outgoingLight=atmosphere(outgoingLight,vViewPosition);\n#include <opaque_fragment>').replace('#include <fog_fragment>','')
    s.uniforms.basalt={value:maps.granite};s.uniforms.powder={value:maps.powder}
    s.vertexShader='varying vec3 blockPos,blockN;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float pack=smoothstep(-.04,.62,normal.y+.14*position.x);
      transformed.y+=.118*pack;
      blockPos=position; blockN=normal;
    `)
    s.fragmentShader='uniform sampler2D basalt,powder; varying vec3 blockPos,blockN;\n'+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 w=pow(abs(normalize(blockN)),vec3(3.));
      w/=max(.001,w.x+w.y+w.z);
      vec3 stone=texture2D(basalt,blockPos.xy*.71).rgb*w.z+
        texture2D(basalt,blockPos.zy*.71).rgb*w.x+texture2D(basalt,blockPos.xz*.71).rgb*w.y;
      float cap=smoothstep(.08,.46,blockN.y+blockPos.y*.45+stone.r*.84+.14*blockPos.x);
      vec3 slush=texture2D(powder,blockPos.xz*.48).rgb;
      diffuseColor.rgb=mix(stone*.62,slush*vec3(1.32,1.43,1.55),cap);
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      normal=normalize(normal+vec3(stone.r-.1,slush.r-.6,stone.b-.1)*.71);
    `)
  }
  return mat
}
type Spec={x:number,s:number,y:number,h:number,yaw:number,lean:number,aspect:number}
export function woodlands(group:T.Group,maps:Materials,env:ReturnType<typeof alpine>) {
  const near= boughs()
  const sheet=new T.PlaneGeometry(.55,1,4,2)
  sheet.translate(0,.5,0)
  for(let i=0;i<sheet.attributes.position.count;i++){
    const p=sheet.attributes.position,x=p.getX(i)
    p.setZ(i,-.91*x*x);sheet.attributes.normal.setXYZ(i,x*2,1,.35)
  }
  const trunk=new T.CylinderGeometry(.0017,.0107,.762,8).translate(0,.342,0)
  function batch(g:T.BufferGeometry,m:T.Material,n:number,casts:boolean) {
    const mesh=new T.InstancedMesh(g,m,n)
    mesh.count=0;mesh.frustumCulled=false;mesh.castShadow=casts;mesh.receiveShadow=true
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    group.add(mesh)
    return mesh
  }
  const high=batch(near,canopy(maps['fir-bough'],true,env),160,true)
  const close=batch(trunk,new T.MeshLambertMaterial({map:maps.spruce,color:0x665649}),160,true)
  const far=batch(sheet,canopy(maps.fir,false,env),2050,false)
  const stones=batch(rockGeometry(),rockMaterial(maps,env),136,true)
  const groups=[high,close,far,stones]
  const blocks:{s:number,trees:Spec[],rocks:Spec[]}[]=[]
  const p=new T.Object3D()
  function* build(){
    for(let start=-240;start<4240;start+=80) {
      const rand=rng(72348+start*107)
      const trees:Spec[]=[],rocks:Spec[]=[]
      const density=forest(start+40)
      const count=39+Math.floor(157*density)
      function item(s:number,x:number,h:number,aspect:number){
        return {x,s,y:surface(s,x)-beyondLodge(s),h,aspect,yaw:rand()*6.28,lean:(rand()-.5)*.099}
      }
      for(let i=0;i<count;i++) {
        const s=start+80*rand()
        const side=rand()<.49?-1:1
        const x=center(s)+side*(lane(s)+1.13+rand()**1.73*114)
        const h=(1.72+rand()**1.4*9.33)*(.71+density*.54)
        const t=item(s,x,h,.69+rand()*.46)
        if(s>3090&&s<3640&&Math.abs(x-center(s))<lane(s)+43)continue
        // The village keeps its firs behind the houses.
        if(s>=3640&&s<4012&&Math.abs(x-center(s))<lane(s)+(s<3920?31:24))continue
        if(s>628&&s<1496&&Math.abs(x-center(s))<lane(s)+18)continue
        if(s>1599&&s<1824&&side<0&&Math.abs(x-center(s))<lane(s)+11)continue
        // Summit terminal, its first pylon and the open view beneath the line.
        if(s>4&&s<92&&x>13&&x<62)continue
        if(s>60&&s<350&&Math.abs(x-(33.5-.4466*(s-48)))<9)continue
        if(s>4000&&Math.abs(x+.535*(s-4000))<4+.15*(s-4000))continue
        trees.push(t)
      }
      if(start===80)for(const [s,x,h] of [[121,22.1,10.5],[129,31,10],[101,-25.2,9.5],[108,-29,12.5],[93,-34,7.5]])
        trees.push(item(s,x,h,1.123))
      if(start===0)for(const a of [-1,1]){
        if(a<0)trees.push(item(24,a*19.4,7,.86),item(33,a*23,9.6,.9));else trees.push(item(8.6,13.2,5.2,.9))
      }
      if(start===3920)trees.push(item(3981,-13.6,14.2,1.02),item(3947,-22,10,.9),item(3990,17.5,9.5,.92),item(3995,-20,11,.9))
      if(start===4000)for(const [s,x,h] of [[4015,16.1,11.7],[4026,22,14.6],[4014,-19,12.3],[4032,-34,12],[4040,9.2,9]])
        trees.push(item(s,x,h,.94))
      for(let i=0;i<12;i++){
        const s=start+80*rand()
        const side=rand()<.5?-1:1
        const x=center(s)+side*(lane(s)+1+rand()**1.44*52)
        if(s>3640&&s<4010&&Math.abs(x-center(s))<lane(s)+24||s>4&&s<92&&x>13&&x<54)continue
        rocks.push(item(s,x,.45+rand()**2*2.77,1.04+rand()*.58))
      }
      blocks.push({s:start+40,trees,rocks})
      if(start%320===0)yield (start+240)/4480
    }
  }
  function push(mesh:T.InstancedMesh) {
    if(mesh.count<mesh.instanceMatrix.count)mesh.setMatrixAt(mesh.count++,p.matrix)
  }
  let previous=-1000
  function update(s:number,entering:boolean) {
    const inside=s>3996.7||s<2.1||entering
    const bucket=Math.floor(s/4)+(inside?5000:0)+(entering?10000:0)
    if(previous===bucket)return
    previous=bucket
    for(const m of groups)m.count=0
    const distance=inside?104:320
    for(const b of blocks) {
      if(Math.abs(b.s-s)>distance+40)continue
      for(const t of b.trees) {
        const z=t.s-s,dx=t.x-center(s)
        if(entering&&z< -8)continue
        if(Math.abs(z)>distance||Math.abs(dx)>distance+15)continue
        // Trees behind the lodge never need branch cards. Keep the same
        // silhouettes as the front windows grow from pinpoints to full size.
        const detailed=!inside&&t.s<3982&&t.s>33&&z*z+dx*dx<41*41
        p.position.set(t.x,t.y-t.h*.056,-t.s)
        p.rotation.set(0,detailed?t.yaw:(z>0?0:Math.PI)+Math.sin(t.yaw)*.33,t.lean)
        p.scale.set(t.h*t.aspect,t.h,t.h*t.aspect)
        p.updateMatrix()
        if(detailed){push(high);push(close)}else push(far)
      }
      for(const t of b.rocks) {
        if((entering&&t.s<s-6)||Math.abs(t.s-s)>(inside?36:81))continue
        p.position.set(t.x,t.y-t.h*.247,-t.s)
        p.rotation.set(t.lean,t.yaw,t.lean*1.4)
        p.scale.set(t.h*t.aspect,t.h*.74,t.h*.86)
        p.updateMatrix()
        push(stones)
      }
    }
    for(const b of groups) {
      b.visible=b.count>0
      if(b.visible){b.instanceMatrix.clearUpdateRanges();b.instanceMatrix.addUpdateRange(0,b.count*16);b.instanceMatrix.needsUpdate=true}
    }
    stones.castShadow=!inside
  }
  return {build,update}
}
