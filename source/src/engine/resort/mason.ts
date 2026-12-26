import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import aerial from '../shaders/aerial.glsl?raw'
import heaven from '../shaders/heaven.glsl?raw'
import {lampCode,lampUniforms} from '../lamps'
import type {alpine} from '../alpine'
import type {Materials} from '../gi/assets'

export type Env=ReturnType<typeof alpine>
export type XYZ=[number,number,number]
// One material, one draw. The kind selects texture, roughness and metal.
export const STEEL=0,TIMBER=1,STONE=2,SNOW=3,LIGHT=4,PLASTER=5,GLASS=6
type Opt={rot?:XYZ,glow?:number,r?:number,seg?:number}
const euler=new T.Euler(),quat=new T.Quaternion(),one=new T.Vector3(1,1,1),up=new T.Vector3(0,1,0)

export function craft(maps:Materials,env:Env){
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.7,metalness:0})
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,env.aerial,lampUniforms,{uTimber:{value:maps.spruce},uStoneMap:{value:maps.hearth},
      uSnowMap:{value:maps.powder},uIronMap:{value:maps.iron},anchor:env.anchor})
    s.vertexShader='attribute vec2 craft;uniform vec3 anchor;varying vec2 vCraft;varying vec3 vAt,vFace;varying vec2 vMetre;\n'+
      s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        vCraft=craft;vMetre=uv;
        #ifdef USE_INSTANCING
          vAt=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz+anchor;
          vFace=mat3(modelMatrix)*mat3(instanceMatrix)*normal;
        #else
          vAt=(modelMatrix*vec4(position,1.)).xyz+anchor;vFace=mat3(modelMatrix)*normal;
        #endif
      `)
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec2 vCraft,vMetre;varying vec3 vAt,vFace;
      uniform sampler2D uTimber,uStoneMap,uSnowMap,uIronMap;
      ${aerial}${heaven}${lampCode}
      float craftRelief,craftSnow;`)
    .replace('#include <color_fragment>',`#include <color_fragment>
      float kind=floor(vCraft.x+.5);
      craftRelief=.5;craftSnow=0.;
      vec3 facing=normalize(vFace);
      if(kind==1.){
        vec3 grain=texture2D(uTimber,vMetre*vec2(.41,.83)+vAt.zx*.013).rgb*vec3(1.19,1.99,5.4);
        float board=fract(vMetre.y*3.4+.03);
        float gap=1.-smoothstep(.0,.055,min(board,1.-board));
        craftRelief=dot(grain,vec3(.3,.6,.1));
        diffuseColor.rgb*=grain*(1.02-.56*gap)*(.88+.24*fract(sin(floor(vMetre.y*3.4)*91.7)*47.3));
      }else if(kind==2.){
        vec3 block=texture2D(uStoneMap,vMetre*.52).rgb;
        craftRelief=dot(block,vec3(1.4));
        diffuseColor.rgb*=block*3.1;
      }else if(kind==3.){
        float p=texture2D(uSnowMap,vAt.xz*.31+vAt.y*.17).r;
        craftRelief=p;
        diffuseColor.rgb*=.80+.42*(p-.5);
      }else if(kind==0.){
        float wear=texture2D(uIronMap,vMetre*.7).r;
        craftRelief=wear*3.;
        diffuseColor.rgb*=.86+wear*2.1;
      }
      // Weather settles on every ledge, whatever it is made of.
      if(kind!=4.&&kind!=3.&&kind!=6.){
        float settle=texture2D(uSnowMap,vAt.xz*.77).g;
        craftSnow=smoothstep(.62,.93,facing.y+.42*(settle-.5))*vCraft.y;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.86,.94)*(.7+.5*settle),craftSnow);
      }`)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=kind==0.?mix(.42,.95,craftSnow):kind==3.?.95:kind==6.?.12:.84;`)
    .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
      metalnessFactor=kind==0.?.28*(1.-craftSnow):0.;`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      {
        vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
        float strength=(kind==2.?.022:kind==3.?.05:.010)*(1.-smoothstep(9.,60.,length(vViewPosition)));
        vec3 a=cross(dy,normal),b=cross(normal,dx);float det=dot(dx,a);
        normal=normalize(abs(det)*normal-sign(det)*strength*(dFdx(craftRelief)*a+dFdy(craftRelief)*b));
      }`)
    .replace('#include <opaque_fragment>',`
      if(kind==4.){outgoingLight=diffuseColor.rgb*(3.6+vCraft.y);}
      else{
        vec3 worldN=normalize(facing);
        outgoingLight+=diffuseColor.rgb*warmLight(vAt,worldN)*.32;
        // Indirect light from the lit interior, authored per part.
        if(kind!=3.&&vCraft.y>1.)outgoingLight+=diffuseColor.rgb*vec3(1.9,.92,.34)*(vCraft.y-1.);
        vec3 eye=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
        float rim=pow(1.-saturate(dot(worldN,eye)),4.);
        if(kind==0.)outgoingLight+=heaven(reflect(-eye,worldN),mountains)*(.045+.42*rim)*(1.-craftSnow);
        if(kind==6.){
          vec3 mirror=heaven(reflect(-eye,worldN),mountains);
          outgoingLight=diffuseColor.rgb*vec3(1.25,.72,.36)*(vCraft.y)+min(mirror,vec3(5.))*(.10+.9*rim);
        }
        if(kind==3.||craftSnow>.2)outgoingLight+=rim*vec3(.20,.17,.19)*max(craftSnow,step(2.5,kind));
      }
      outgoingLight=atmosphere(outgoingLight,vViewPosition);
      #include <opaque_fragment>`)
    .replace('#include <fog_fragment>','')
  }
  return m
}

/** Collects parts in metres inside a movable frame and seals them once. */
export class Mason {
  private pos:number[]=[];private nor:number[]=[];private uv:number[]=[]
  private col:number[]=[];private meta:number[]=[];private index:number[]=[]
  frame=new T.Matrix4()
  constructor(readonly material:T.Material){}
  get triangles(){return this.index.length/3}
  at(x:number,y:number,z:number,yaw=0){this.frame.makeRotationY(yaw).setPosition(x,y,z);return this}
  world(x:number,y:number,z:number){return new T.Vector3(x,y,z).applyMatrix4(this.frame)}
  add(g:T.BufferGeometry,kind:number,color:number,local:T.Matrix4,glow=1,metric?:XYZ){
    const m=new T.Matrix4().multiplyMatrices(this.frame,local),n=new T.Matrix3().getNormalMatrix(m)
    const p=g.attributes.position,q=g.attributes.normal,w=g.attributes.uv
    const base=this.pos.length/3,c=new T.Color(color),a=new T.Vector3(),b=new T.Vector3()
    const long=metric?(metric[0]>=metric[1]&&metric[0]>=metric[2]?0:metric[1]>=metric[2]?1:2):0
    for(let i=0;i<p.count;i++){
      a.fromBufferAttribute(p,i);b.fromBufferAttribute(q,i)
      if(metric){
        // Texture grain follows the longest edge, seams follow the metre.
        const k=Math.abs(b.x)>.6?0:Math.abs(b.y)>.6?1:2,v=[a.x,a.y,a.z]
        const u=k===long?(k+1)%3:long,t=3-k-u
        this.uv.push(v[u],v[t])
      }else this.uv.push(w?w.getX(i):0,w?w.getY(i):0)
      a.applyMatrix4(m);b.applyMatrix3(n).normalize()
      this.pos.push(a.x,a.y,a.z);this.nor.push(b.x,b.y,b.z)
      this.col.push(c.r,c.g,c.b);this.meta.push(kind,glow)
    }
    if(g.index)for(let i=0;i<g.index.count;i++)this.index.push(base+g.index.getX(i))
    else for(let i=0;i<p.count;i++)this.index.push(base+i)
    return this
  }
  box(c:XYZ,size:XYZ,kind:number,color:number,o:Opt={}){
    const g=o.r?new RoundedBoxGeometry(...size,o.seg??1,Math.min(o.r,...size.map(v=>v*.49))):new T.BoxGeometry(...size)
    quat.setFromEuler(euler.set(...(o.rot??[0,0,0]),'YXZ'))
    return this.add(g,kind,color,new T.Matrix4().compose(new T.Vector3(...c),quat,one),o.glow??1,size)
  }
  rod(a:XYZ,b:XYZ,r:number,kind:number,color:number,o:Opt={}){
    const p=new T.Vector3(...a),d=new T.Vector3(...b).sub(p),l=d.length()
    const g=new T.CylinderGeometry(r,r,l,o.seg??8,1)
    quat.setFromUnitVectors(up,d.normalize())
    return this.add(g,kind,color,new T.Matrix4().compose(p.addScaledVector(d,l/2),quat,one),o.glow??1)
  }
  beam(a:XYZ,b:XYZ,w:number,h:number,kind:number,color:number,o:Opt={}){
    const p=new T.Vector3(...a),q=new T.Vector3(...b),l=p.distanceTo(q)
    const m=new T.Matrix4().lookAt(q,p,up)
    m.setPosition(p.add(q).multiplyScalar(.5))
    return this.add(new T.BoxGeometry(w,h,l),kind,color,m,o.glow??1,[w,h,l])
  }
  shape(g:T.BufferGeometry,c:XYZ,kind:number,color:number,o:Opt={}){
    quat.setFromEuler(euler.set(...(o.rot??[0,0,0]),'YXZ'))
    return this.add(g,kind,color,new T.Matrix4().compose(new T.Vector3(...c),quat,one),o.glow??1)
  }
  geometry(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(this.nor,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    g.setAttribute('color',new T.Float32BufferAttribute(this.col,3))
    g.setAttribute('craft',new T.Float32BufferAttribute(this.meta,2))
    g.setIndex(this.index)
    return g
  }
  seal(group:T.Object3D,cast=true){
    const mesh=new T.Mesh(this.geometry(),this.material)
    mesh.geometry.computeBoundingSphere()
    mesh.castShadow=cast;mesh.receiveShadow=true
    group.add(mesh)
    return mesh
  }
}
export const flake=(m:Mason,c:XYZ,r:number,kind:number,color:number,face:'x'|'z',glow=1)=>{
  const d=.045
  for(let i=0;i<3;i++){
    const a=i*Math.PI/3
    m.box(c,face==='z'?[r*2,.052,d]:[d,.052,r*2],kind,color,{rot:face==='z'?[0,0,a]:[a,0,0],glow})
    for(const end of [-1,1])for(const lean of [-1,1]){
      const u=end*r*.62,v=lean*r*.17,co=Math.cos(a),si=Math.sin(a)
      const px=u*co-v*si,py=u*si+v*co,t=a+lean*end*.86
      m.box(face==='z'?[c[0]+px,c[1]+py,c[2]]:[c[0],c[1]+py,c[2]-px],face==='z'?[r*.5,.042,d]:[d,.042,r*.5],kind,color,
        {rot:face==='z'?[0,0,t]:[t,0,0],glow})
    }
  }
}
/** Transparent curtain wall: mirrored ridges outside, amber room inside. */
export function glassMaterial(env:Env){
  return new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,
    uniforms:{...env.aerial,uClock:env.u.clock},
    vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vN,vEye;varying vec2 st;
      void main(){st=uv;vN=mat3(modelMatrix)*normal;vec4 w=modelMatrix*vec4(position,1.);vEye=cameraPosition-w.xyz;
        gl_Position=projectionMatrix*viewMatrix*w;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform samplerCube mountains;varying vec3 vN,vEye;varying vec2 st;
      ${heaven}
      void main(){
        #include <logdepthbuf_fragment>
        vec3 n=normalize(vN),e=normalize(vEye);if(dot(n,e)<0.)n=-n;
        float f=.055+.945*pow(1.-max(0.,dot(n,e)),4.);
        n=normalize(n+.012*vec3(sin(st.y*7.+st.x*2.),sin(st.x*9.),cos(st.x*5.+st.y*3.)));
        vec3 c=min(heaven(reflect(-e,n),mountains),vec3(6.));
        float frost=smoothstep(.55,1.,st.y)*.10+smoothstep(.82,1.,1.-st.y)*.22;
        c=c*f+vec3(.30,.19,.10)*.35+vec3(.5,.58,.72)*frost;
        gl_FragColor=vec4(c/(f+.16+frost),clamp(f+.16+frost,0.,1.));
      }`})
}
/** Cloth pinned along its upper or left edge; every fold shares one wind. */
export function clothMaterial(map:T.Texture,env:Env,upright:boolean){
  const m=new T.MeshLambertMaterial({map,side:T.DoubleSide})
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,env.aerial,{gust:env.u.clock})
    s.vertexShader='uniform float gust;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      float phase=float(gl_InstanceID)*1.7;
      #ifdef USE_INSTANCING
        phase=instanceMatrix[3].x*.31+instanceMatrix[3].z*.17;
      #endif
      float slack=${upright?'uv.x':'(1.-uv.y)'};
      float run=${upright?'uv.x*7.4+uv.y*1.7':'uv.y*6.1+uv.x*1.9'};
      float wave=sin(run-gust*9.3+phase)*.62+sin(run*1.9-gust*13.1+phase*2.)*.27+sin(run*.6-gust*4.1)*.4;
      transformed.z+=slack*wave*.27;
      transformed.y+=slack*slack*(.05*sin(gust*5.+phase)-.10);
      transformed.x-=slack*slack*.07*abs(wave);
      objectNormal=normalize(objectNormal+vec3(-slack*cos(run-gust*9.3+phase)*.9,0.,0.));
      #ifdef USE_INSTANCING
        vNormal=normalize(normalMatrix*mat3(instanceMatrix)*objectNormal);
      #else
        vNormal=normalize(normalMatrix*objectNormal);
      #endif
    `)
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+aerial)
      .replace('#include <opaque_fragment>',`
        // Dyed nylon passes a good part of the low sun.
        outgoingLight+=diffuseColor.rgb*vec3(1.15,.62,.32)*max(0.,dot(-normal,(viewMatrix*vec4(-.47,.105,-.877,0.)).xyz))*.55;
        outgoingLight=atmosphere(outgoingLight,vViewPosition);
        #include <opaque_fragment>`).replace('#include <fog_fragment>','')
  }
  return m
}
