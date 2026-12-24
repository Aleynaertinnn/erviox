varying vec2 vUv;
uniform float clock;
uniform vec2 viewport;
uniform vec2 pointer;
uniform float focus;

// Stable screen-space grain keeps the slow movement free of flicker.
float grain(vec2 pixel){
  vec3 h=fract(vec3(pixel.xyx)*vec3(.1031,.1030,.0973));
  h+=dot(h,h.yzx+33.33);
  return fract((h.x+h.y)*h.z)-.5;
}

// Fixed positions in CSS pixels keep the sky still as reflections pass.
float stars(vec2 pixel){
  vec2 cell=floor(pixel/74.);
  float seed=grain(cell+17.)+.5;
  if(seed<.31) return 0.;
  vec2 offset=vec2(grain(cell+41.),grain(cell+93.))*60.;
  vec2 d=pixel-cell*74.-37.-offset;
  float r2=dot(d,d);
  if(r2>36.) return 0.;
  float size=.38+.58*seed*seed;
  // Stagger short glints over 14–26 seconds per star.
  float period=14.+12.*seed;
  float distanceToPeak=abs(fract(clock/period+seed*137.)-.5)*period;
  float pulse=.16+.54*(1.-smoothstep(0.,1.15,distanceToPeak));
  float core=exp(-r2/(size*size));
  float halo=.08*exp(-r2*.18);
  float rays=0.;
  if(seed>.94) rays=.26*exp(-min(d.x*d.x,d.y*d.y)*4.-r2*.12);
  return (core+halo+rays)*(.12+.68*seed*seed*seed)*pulse;
}

// Fixed bevels in plate space. Only the reflected light moves.
vec3 plate(vec2 uv, float start, float width, float phase, float accent, float px, float reflection){
  float d=uv.x-start;
  float edge=abs(d);
  float face=smoothstep(-px,px,d)*(1.-smoothstep(width-px,width+px,d));
  float u=clamp(d/width,0.,1.);
  // A wrapped train of elongated reflections travels down the fixed diagonal.
  float speed=.26+.052*sin(phase*2.3);
  float time=clock*speed+phase*2.1;
  float path=uv.y+.32*d-reflection*.11;
  float wave=path*5.1-time-.26*sin(time*.81);
  float spread=3.6+1.1*cos(phase*1.7);
  float beam=exp((cos(wave)-1.)*spread);
  float tail=exp((cos(wave+.66)-1.)*2.3);
  float sheen=.77*beam+.23*tail;
  float glint=beam*beam;
  float rim=1.-smoothstep(.22*px,1.55*px,edge);
  float lip=1.-smoothstep(0.,px,abs(d-3.*px));
  float bevel=exp(-edge*135.);
  // The glass only becomes visible where the moving reflections cross it.
  float drift=sin(time*.72+phase);
  float transmission=wave+.45+u*(1.35+.42*drift);
  float veil=exp((cos(transmission)-1.)*1.85);
  float returnLight=exp((cos(path*4.3-time*.69-phase-u*.94)-1.)*3.7);
  float film=face*(1.-smoothstep(.68,1.,u));
  float graphite=film*(.145*veil*(1.-u)+.071*returnLight*u);
  // A narrow secondary reflection slips across the inside of the bevel.
  float offset=u-.17-.065*drift-.09*uv.y;
  float streak=exp(-abs(offset)*39.)*veil;
  float specular=film*((.12+.24*reflection)*glint*(1.-u)+.083*streak);
  float silver=graphite+specular+(.026+.38*sheen+.08*returnLight)*(rim+.28*lip+.21*bevel);
  float intensity=accent*(.038+1.07*sheen+.48*reflection);
  float seam=rim+.41*bevel+.10*exp(-edge*32.);
  seam+=film*(.18*exp(-u*5.5)*veil+.055*streak);
  vec3 metal=vec3(.94,.96,1.)*silver;
  vec3 copper=vec3(1.,.255,.025)*intensity*seam;
  return metal*(1.-accent*.86*max(rim,bevel))+copper;
}

void main(){
  vec2 screen=vec2(vUv.x,1.-vUv.y);
  vec2 p=(screen-.5)*vec2(clamp(viewport.x/viewport.y,.82,2.3),1.);
  vec2 normal=normalize(vec2(1.,-.72));
  vec2 tangent=vec2(-normal.y,normal.x);
  vec2 uv=vec2(dot(p,normal),dot(p,tangent));
  float px=max(fwidth(uv.x)*.72,.7/viewport.y);
  vec2 delta=screen*viewport-pointer;
  float radius=clamp(viewport.x*.16,120.,240.);
  float local=focus*(1.-smoothstep(0.,radius,length(delta)));
  float reflection=local*(.85+.55*dot(delta,tangent)/radius);
  vec3 light=vec3(0.);
  for(int i=0;i<2;i++){
    float side=float(i)*2.-1.;
    vec2 q=vec2(uv.x*side,uv.y);
    float phase=side*1.1;
    light+=plate(q,.235,.205,phase,.22,px,reflection)*.53;
    light+=plate(q,.446,.163,phase+1.65,1.,px,reflection);
    light+=plate(q,.617,.237,phase+3.1,.13,px,reflection)*.66;
    light+=plate(q,.862,.18,phase+4.4,.48,px,reflection)*.32;
  }
  float shade=smoothstep(.16,.45,length(p*vec2(1.,1.2)));
  light*=mix(.07,1.,shade)*smoothstep(0.,.15,vUv.y)*smoothstep(0.,.23,1.-vUv.y);
  float dust=grain(floor(gl_FragCoord.xy));
  float textureMask=smoothstep(.025,.095,light.g)*(1.-smoothstep(.13,.25,light.g));
  float sky=shade*smoothstep(0.,.16,min(screen.y,1.-screen.y));
  sky*=1.-smoothstep(.018,.14,light.r);
  light+=vec3(.92,.96,1.)*stars(screen*viewport)*sky;
  gl_FragColor=vec4(vec3(.031,.035,.043)+light+dust*.032*textureMask,1.);
}
