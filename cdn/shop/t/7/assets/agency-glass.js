const LIBRARY=document.querySelector('meta[name="agency-three"]')?.content,STILL=window.agencyMotion.matches;let library=null;const three=()=>library??=import(LIBRARY);function studio(THREE,renderer,blur=.03){const room=new THREE.Scene,panel=(color,strength,w,h,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(color).multiplyScalar(strength),side:THREE.DoubleSide}));m.position.set(x,y,z),m.lookAt(0,0,0),room.add(m)};room.add(new THREE.Mesh(new THREE.SphereGeometry(30,16,16),new THREE.MeshBasicMaterial({color:395018,side:THREE.BackSide}))),panel("#ffffff",9,9,5,0,9,2),panel("#5f97ff",6,5,9,-10,1,3),panel("#b995ff",6,5,9,10,-1,2),panel("#dff3ff",4,8,2,0,-8,6),panel("#ffffff",3,3,3,3,3,10);const pmrem=new THREE.PMREMGenerator(renderer),texture=pmrem.fromScene(room,blur).texture;return pmrem.dispose(),texture}const skins=new Map;let kit=null,ticking=0,lost=!1;const mouse={x:-9999,y:-9999},BUTTONS=".button:not(.button-unstyled):not(.skip-to-content-link), .button-secondary:not(.button-unstyled):not(.skip-to-content-link)";async function outfit(){if(kit)return kit;const THREE=await three(),canvas=document.createElement("canvas");canvas.addEventListener("webglcontextlost",event=>{event.stopImmediatePropagation(),lost=!0,kit=null,cancelAnimationFrame(ticking),ticking=0;for(const skin of skins.values())skin.canvas.remove();skins.clear(),delete document.documentElement.dataset.glass},{once:!0});const renderer=new THREE.WebGLRenderer({canvas,antialias:!0,alpha:!0,premultipliedAlpha:!0});renderer.setPixelRatio(1),renderer.setClearColor(0,0),renderer.toneMapping=THREE.ACESFilmicToneMapping,renderer.toneMappingExposure=1.15;const scene=new THREE.Scene;scene.environment=studio(THREE,renderer,.16);const camera=new THREE.OrthographicCamera(-1,1,.5,-.5,.1,10);camera.position.z=4;const material=new THREE.MeshPhysicalMaterial({color:0,roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.14,iridescence:1,iridescenceIOR:1.55,iridescenceThicknessRange:[180,520],envMapIntensity:1.5,transparent:!0}),face={uAspect:{value:3}};material.onBeforeCompile=shader=>{shader.uniforms.uAspect=face.uAspect,shader.fragmentShader=shader.fragmentShader.replace("void main() {",`uniform float uAspect;
void main() {`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
         float lit = clamp(max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b)), 0.0, 1.0);
         vec2 spot = (-vViewPosition.xy - vec2(0.0, -0.06)) / vec2(0.74 * uAspect, 0.62);
         lit *= smoothstep(0.58, 1.0, length(spot));
         gl_FragColor = vec4(gl_FragColor.rgb / max(lit, 0.0001), lit);`)};const mesh=new THREE.Mesh(new THREE.BufferGeometry,material);mesh.renderOrder=1,scene.add(mesh);const liquid=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uAspect:{value:3},uPointer:{value:new THREE.Vector2},uHeat:{value:0},uPress:{value:1},uTime:{value:0},uFill:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform float uAspect, uHeat, uPress, uTime, uFill; uniform vec2 uPointer; varying vec2 vUv;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p){
          vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        // What is seen through the pill: a slow cold cloud and a few stars.
        vec3 beyond(vec2 p){
          float cloud = noise(p * 1.3 + vec2(uTime * 0.05, 0.0)) * 0.6 + noise(p * 2.9 - vec2(0.0, uTime * 0.04)) * 0.4;
          vec3 c = mix(vec3(0.10, 0.20, 0.52), vec3(0.42, 0.26, 0.66), smoothstep(0.3, 0.8, cloud)) * (0.25 + cloud * 0.75);
          vec2 cell = floor(p * 9.0);
          vec2 at = fract(p * 9.0) - 0.5 - (vec2(hash(cell), hash(cell + 3.1)) - 0.5) * 0.7;
          float star = step(0.82, hash(cell + 9.7)) * smoothstep(0.09, 0.0, length(at));
          return c + vec3(star);
        }
        void main(){
          vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);

          // The pill as a solid: how far this point is from its axis gives
          // the direction its surface faces here, which is everything a
          // highlight or a bend in the light needs to know.
          float halfLength = max(uAspect - 1.0, 0.0) * 0.5;
          vec2 axis = vec2(clamp(p.x, -halfLength, halfLength), 0.0);
          vec2 lean = (p - axis) / 0.5;
          float out2 = dot(lean, lean);
          float inside = 1.0 - smoothstep(0.94, 1.0, out2);
          vec3 n = vec3(lean, sqrt(max(1.0 - out2, 0.0)));
          float edge = 1.0 - n.z;

          vec3 color = vec3(0.0);
          float alpha = 0.0;

          // Body. Light passing through a thick curved thing bends most
          // near its edge, and each color bends by a different amount.
          if (uFill > 0.0) {
            vec2 bend = lean * edge * 0.55;
            vec3 seen = vec3(beyond(p - bend * 0.9).r, beyond(p - bend).g, beyond(p - bend * 1.12).b);
            // Glass gathers light on the side away from the lamp.
            float pool = pow(max(dot(n, normalize(vec3(0.15, -0.8, 0.45))), 0.0), 3.0);
            seen += vec3(0.55, 0.68, 1.0) * pool * 0.5;
            // Clear across the face for the label, deeper toward the rim.
            float body = mix(0.34, 0.8, smoothstep(0.1, 0.95, edge));
            color = seen;
            alpha = body * uFill;
          }

          // The pool that gathers under the pointer.
          vec2 q = p + 0.07 * vec2(sin(p.y * 6.0 + uTime * 1.4), cos(p.x * 4.5 - uTime * 1.1));
          float d = length((q - uPointer) * vec2(1.0, 1.2));
          float core = exp(-d * d * 4.2);
          float halo = exp(-d * d * 0.75);
          float band = 0.5 + 0.5 * sin(d * 7.5 - uTime * 1.7);
          vec3 glow = mix(vec3(0.42, 0.62, 1.0), vec3(0.70, 0.52, 1.0), band);
          glow = mix(glow, vec3(0.86, 0.93, 1.0), core * 0.45);
          float ring = exp(-pow((d - uPress * 1.9) * 7.0, 2.0)) * (1.0 - uPress);
          float glowA = clamp((core * 0.46 + halo * 0.2) * uHeat + ring * 0.55, 0.0, 1.0);
          glow = mix(glow, vec3(1.0), ring * 0.6);
          color = mix(color, glow, glowA);
          alpha = alpha + glowA * (1.0 - alpha);

          // Surface light, which sits on top of everything: one hard
          // streak from the lamp above, a softer answer from below, and
          // the bright line glass always has round its rim.
          float streak = pow(max(dot(n, normalize(vec3(-0.12, 0.74, 0.66))), 0.0), 60.0);
          float under = pow(max(dot(n, normalize(vec3(0.2, -0.86, 0.46))), 0.0), 26.0) * 0.4;
          float rim = pow(edge, 2.6) * 0.75;
          float shine = clamp((streak + under) * mix(0.55, 1.0, uFill) + rim * mix(0.45, 1.0, uFill), 0.0, 1.0);
          color = mix(color, vec3(1.0), shine);
          alpha = alpha + shine * (1.0 - alpha);

          gl_FragColor = vec4(color, alpha * inside);
          #include <colorspace_fragment>
        }`}));liquid.position.z=-1,liquid.renderOrder=0,scene.add(liquid);const lamp=new THREE.PointLight(16777215,0,6,1.6);return scene.add(lamp),kit={THREE,renderer,scene,camera,mesh,lamp,liquid,face,shapes:new Map},kit}function pill(aspect){const key=Math.round(aspect*8)/8;let shape=kit.shapes.get(key);if(!shape){const{THREE}=kit;shape=new THREE.CapsuleGeometry(.5,Math.max(key-1,.001),12,40),shape.rotateZ(Math.PI/2),shape.scale(.985,.97,.6),kit.shapes.set(key,shape)}return shape}function paint(now){if(ticking=0,!kit)return;const{renderer,scene,camera,mesh,lamp,liquid,face}=kit,t=now/1e3;let live=0;for(const[button,skin]of skins){if(!skin.seen)continue;const box=button.getBoundingClientRect();if(box.width<8||box.height<8)continue;live+=1;const scale=Math.min(devicePixelRatio||1,2),w=Math.round(box.width*scale),h=Math.round(box.height*scale);(skin.canvas.width!==w||skin.canvas.height!==h)&&(skin.canvas.width=w,skin.canvas.height=h);const size=renderer.getSize(skin.vec??(skin.vec=new kit.THREE.Vector2));(size.x<w||size.y<h)&&renderer.setSize(Math.max(size.x,w),Math.max(size.y,h),!1);const full=renderer.getSize(skin.vec),aspect=box.width/box.height;camera.left=-aspect/2,camera.right=aspect/2,camera.updateProjectionMatrix(),mesh.geometry=pill(aspect);const px=(mouse.x-(box.left+box.width/2))/box.height,py=-(mouse.y-(box.top+box.height/2))/box.height,near=Math.max(0,1-Math.hypot(px/(aspect/2+1.2),py/1.7));skin.heat+=(near-skin.heat)*.12,scene.environmentRotation.set(Math.sin(t*.23+skin.seed)*.35-py*.25*skin.heat,t*.16+skin.seed+px*.35*skin.heat,0),lamp.position.set(px,py,1.1),lamp.intensity=skin.heat*2.4;const over=button.matches(":hover")?1:0;skin.hover+=(over-skin.hover)*(over?.14:.06),over&&(skin.at.x+=(px-skin.at.x)*.2,skin.at.y+=(py-skin.at.y)*.2),skin.press<1&&(skin.press=Math.min(1,skin.press+.028));const u=liquid.material.uniforms;u.uAspect.value=aspect,u.uPointer.value.set(skin.at.x,skin.at.y),u.uHeat.value=skin.hover,u.uPress.value=skin.press,u.uTime.value=t+skin.seed,u.uFill.value=skin.fill,liquid.scale.set(aspect,1,1),face.uAspect.value=aspect,mesh.rotation.set(-py*.3*skin.hover,px*.12*skin.hover,0),scene.environmentIntensity=1+skin.hover*.7,renderer.setViewport(0,0,w,h),renderer.setScissor(0,0,w,h),renderer.setScissorTest(!0),renderer.clear(),renderer.render(scene,camera),skin.ink.clearRect(0,0,w,h),skin.ink.drawImage(renderer.domElement,0,full.y-h,w,h,0,0,w,h)}live&&!STILL&&(ticking=requestAnimationFrame(paint))}const wake=()=>{!ticking&&kit&&(ticking=requestAnimationFrame(paint))},onscreen=new IntersectionObserver(entries=>{for(const entry of entries){const skin=skins.get(entry.target);skin&&(skin.seen=entry.isIntersecting)}wake()});function dress(button){if(lost||skins.has(button))return;const canvas=document.createElement("canvas");canvas.className="agency-glass-skin",canvas.setAttribute("aria-hidden","true"),button.prepend(canvas),skins.set(button,{canvas,ink:canvas.getContext("2d"),seen:!1,heat:0,hover:0,press:1,at:{x:0,y:0},fill:button.matches(".button-secondary, .button-custom")?0:1,seed:skins.size*1.7}),onscreen.observe(button)}async function skinButtons(){if(!LIBRARY||STILL)return;const found=document.querySelectorAll(BUTTONS);if(found.length){try{await outfit()}catch{return}for(const button of found)dress(button);document.documentElement.dataset.glass="true",new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)if(node instanceof Element){node.matches(BUTTONS)&&dress(node);for(const inner of node.querySelectorAll?.(BUTTONS)??[])dress(inner)}wake()}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("pointermove",event=>{mouse.x=event.clientX,mouse.y=event.clientY},{passive:!0}),addEventListener("pointerdown",event=>{const button=event.target instanceof Element?event.target.closest(BUTTONS):null,skin=button&&skins.get(button);if(!skin)return;const box=button.getBoundingClientRect();skin.at.x=(event.clientX-(box.left+box.width/2))/box.height,skin.at.y=-(event.clientY-(box.top+box.height/2))/box.height,skin.press=0},{passive:!0}),wake()}}
//# sourceMappingURL=/cdn/shop/t/7/assets/agency-glass.js.map?v=171338727678789500681795818889
