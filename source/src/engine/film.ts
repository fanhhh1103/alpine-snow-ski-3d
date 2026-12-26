import * as T from 'three'
import finish from './finish.frag?raw'
import bloom from './shaders/bloom.frag?raw'
import upsample from './shaders/upsample.frag?raw'
import {mark} from './gpu'
import reach from './shaders/depth.glsl?raw'

const vertexShader='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0,1);}'
const grade=`
  varying vec2 v;
  uniform sampler2D hdr,glow,depth,mist,rays;
  uniform float ev,weight,farLog,rayPower,airOn;
  uniform vec2 texel;
  ${reach}
  vec3 aces(vec3 c){
    return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
  }
  float contact(float z) {
    float occ=0.;
    for(int i=0;i<4;i++) {
      vec2 r=vec2(cos(float(i)*2.4),sin(float(i)*2.4))*texel*(2.+float(i)*2.8);
      float a=reach(depth,v+r),b=reach(depth,v-r);
      float gap=(2.*z-a-b)*8.;
      occ+=smoothstep(.003,.051,gap)*(1.-smoothstep(.09,.31,gap));
    }
    return 1.-.116*occ;
  }
  // Joint bilateral upsample. Log depth makes the threshold a distance ratio.
  vec4 veil(float z){
    vec2 r=vec2(textureSize(mist,0)),p=v*r-.5,f=fract(p),b=(floor(p)+.5)/r,px=1./r;
    vec4 sum=vec4(0.);float total=0.;
    for(int i=0;i<4;i++){
      vec2 o=vec2(float(i%2),float(i/2)),q=b+o*px;
      vec2 w2=mix(1.-f,f,o);
      float w=(w2.x*w2.y+.004)/(.0025+abs(reach(depth,q)-z));
      sum+=texture2D(mist,q)*w;total+=w;
    }
    return sum/total;
  }
  void main(){
    float z=reach(depth,v);
    vec3 c=texture2D(hdr,v).rgb;
    if(z<.39)c*=contact(z);
    if(airOn>.5){
      vec4 a=veil(z);
      c=c*(1.-a.a)+a.rgb;
      float metres=exp2(z*farLog)-1.;
      vec3 beam=texture2D(rays,v).rgb;
      c+=rayPower*beam*vec3(.165,.090,.038)*(1.-exp(-metres*.022));
    }
    c+=texture2D(glow,v).rgb*vec3(.113,.087,.061);
    c*=exp2(ev)*.89*(1.-.58*dot(v-.5,v-.5));
    c=aces(c);
    c=mix(vec3(dot(c,vec3(.299,.587,.114))),c,.912);
    c+=vec3(.001,.002,.004)*exp(-c*15.);
    gl_FragColor=vec4(weight*pow(max(c,vec3(0.)),vec3(1./2.2)),1.);
  }
`
// B99 linear HDR and Kawase glare, without the pool's planar reflection and
// underwater scattering passes. The actual sky ray marcher runs before this.
export function film(renderer:T.WebGLRenderer) {
  const type=renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType
  const hdr=new T.WebGLRenderTarget(1,1,{type,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)})
  const make=()=>new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
  const graded=make()
  const backdrop=new T.WebGLRenderTarget(1,1,{type,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)})
  // Cache radiance AND depth for a stationary eye. Characters, flame,
  // particles and steam still depth-test against the actual scene every frame.
  const restore=new T.ShaderMaterial({vertexShader,uniforms:{
    radiance:{value:backdrop.texture},surfaceDepth:{value:backdrop.depthTexture}
  },depthWrite:true,depthTest:true,depthFunc:T.AlwaysDepth,fragmentShader:`
    varying vec2 v; uniform sampler2D radiance,surfaceDepth;
    void main(){
      gl_FragColor=texture2D(radiance,v);
      gl_FragDepth=texture2D(surfaceDepth,v).x;
    }
  `})
  let lastKey=''
  const cache={reused:false,staticCalls:0,staticTris:0}
  const pyramid=Array.from({length:5},()=>({down:make(),up:make()}))
  const uniforms={
    hdr:{value:hdr.texture},depth:{value:hdr.depthTexture},graded:{value:graded.texture},ev:{value:0},
    rush:{value:0},weight:{value:1},aa:{value:1},time:{value:0},grain:{value:0},texel:{value:new T.Vector2()},
    mist:{value:null as T.Texture|null},rays:{value:null as T.Texture|null},rayPower:{value:0},airOn:{value:0},farLog:{value:1},
    source:{value:hdr.texture},threshold:{value:0},localGlow:{value:hdr.texture},glow:{value:hdr.texture}
  }
  const pass=(fragmentShader:string)=>new T.ShaderMaterial({
    uniforms,vertexShader,fragmentShader,depthWrite:false,depthTest:false
  })
  const mapColour=pass(grade),display=pass(finish),reduce=pass(bloom),expand=pass(upsample)
  const plane=new T.Mesh(new T.PlaneGeometry(2,2),mapColour)
  plane.frustumCulled=false
  const lens=new T.Camera()
  renderer.info.autoReset=false
  function size(w:number,h:number) {
    hdr.setSize(w,h); graded.setSize(w,h); lastKey=''
    uniforms.texel.value.set(1/w,1/h)
    pyramid.forEach(({down,up},i)=>{
      const k=4<<i
      down.setSize(Math.ceil(w/k),Math.ceil(h/k))
      if(i<pyramid.length-1)up.setSize(Math.ceil(w/k),Math.ceil(h/k))
    })
  }
  function draw(mat:T.ShaderMaterial,target:T.WebGLRenderTarget|null) {
    renderer.setRenderTarget(target)
    plane.material=mat
    renderer.render(plane,lens)
  }
  function glare() {
    uniforms.source.value=hdr.texture
    for(let i=0;i<pyramid.length;i++){
      uniforms.threshold.value=i===0?1.39:0
      draw(reduce,pyramid[i].down)
      uniforms.source.value=pyramid[i].down.texture
    }
    for(let i=pyramid.length-2;i>=0;i--){
      uniforms.localGlow.value=pyramid[i].down.texture
      draw(expand,pyramid[i].up)
      uniforms.source.value=pyramid[i].up.texture
    }
    uniforms.glow.value=uniforms.source.value
  }
  const stillGrid=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]]
  const centre=[[0,0]]
  mapColour.transparent=true
  const gl=renderer.getContext()
  function render(scene:T.Scene,camera:T.Camera,still:boolean,shadows:boolean,key:string,air?:(hdr:T.WebGLRenderTarget)=>void) {
    const mask=camera.layers.mask
    cache.reused=!!key&&lastKey===key
    if(key&&!cache.reused) {
      backdrop.setSize(hdr.width,hdr.height)
      renderer.shadowMap.autoUpdate=shadows
      renderer.setRenderTarget(backdrop)
      camera.layers.set(0)
      renderer.render(scene,camera)
      camera.layers.mask=mask
      cache.staticCalls=renderer.info.render.calls
      cache.staticTris=renderer.info.render.triangles
    }
    lastKey=key
    const samples=still&&uniforms.aa.value?stillGrid:centre
    const e=camera.projectionMatrix.elements,x=e[8],y=e[9]
    uniforms.weight.value=1/samples.length
    mapColour.blending=samples.length>1?T.AdditiveBlending:T.NoBlending
    try {
      for(const [i,[u,v]] of samples.entries()) {
        e[8]=x+u/(8*hdr.width)
        e[9]=y+v/(8*hdr.height)
        renderer.shadowMap.autoUpdate=i===0&&shadows
        renderer.autoClear=true
        if(key) {
          draw(restore,hdr)
          renderer.shadowMap.autoUpdate=false
          renderer.autoClear=false
          camera.layers.set(1)
        }else renderer.setRenderTarget(hdr)
        mark(gl,'scene')
        renderer.render(scene,camera)
        renderer.autoClear=true
        camera.layers.mask=mask
        // Eight still samples share one march; it is already band-limited.
        uniforms.airOn.value=+!!air
        if(air&&i===0)air(hdr)
        mark(gl,'glare')
        if(i===0)glare()
        mark(gl,'grade')
        renderer.autoClear=i===0
        draw(mapColour,graded)
      }
    } finally {
      camera.layers.mask=mask
      renderer.autoClear=true
      renderer.shadowMap.autoUpdate=true
      e[8]=x;e[9]=y
    }
    mark(gl,'finish')
    draw(display,null)
    mark(gl,'')
  }
  return {uniforms,size,render,cache,canReuse:(key:string)=>!!key&&lastKey===key}
}
