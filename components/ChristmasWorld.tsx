'use client';

import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window { THREE?: any; }
}

const THREE_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js';

export default function ChristmasWorld() {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let renderer: any;
    let frame = 0;
    let observer: ResizeObserver | undefined;
    let cleanup: (() => void) | undefined;

    const boot = () => {
      if (disposed || !host.current || !window.THREE) return;
      const T = window.THREE;
      try {
        const scene = new T.Scene();
        scene.background = new T.Color('#071522');
        scene.fog = new T.FogExp2('#071522', 0.045);
        const camera = new T.PerspectiveCamera(34, 1, 0.1, 100);
        camera.position.set(0, 2.5, 10.5);
        camera.lookAt(0, 1.25, 0);
        renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
        renderer.setSize(host.current.clientWidth, host.current.clientHeight);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = T.PCFSoftShadowMap;
        renderer.outputColorSpace = T.SRGBColorSpace;
        renderer.toneMapping = T.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;
        renderer.domElement.className = 'christmas-webgl';
        host.current.appendChild(renderer.domElement);

        scene.add(new T.HemisphereLight(0xb9dcff, 0x30170f, 2.0));
        const moon = new T.DirectionalLight(0x9bcaff, 2.6);
        moon.position.set(-5, 8, 5); moon.castShadow = true; scene.add(moon);
        const warm = new T.PointLight(0xffb65e, 34, 12); warm.position.set(2, 2.5, 3); scene.add(warm);
        const aurora = new T.PointLight(0x27d6a1, 20, 18); aurora.position.set(-4, 5, -3); scene.add(aurora);

        const world = new T.Group(); scene.add(world);
        const mat = (color: string, roughness = 0.7, metalness = 0) => new T.MeshStandardMaterial({ color, roughness, metalness });
        const green1 = mat('#0d5137'), green2 = mat('#176b47'), trunk = mat('#68402a');
        const gold = mat('#e8bd68', 0.28, 0.72), red = mat('#9f2433', 0.35, 0.15), snowMat = mat('#e6f3ff', 0.92);
        const floor = new T.Mesh(new T.CylinderGeometry(3.0, 3.18, 0.25, 64), mat('#6b492d', 0.42, 0.28));
        floor.position.y = -0.03; floor.receiveShadow = true; world.add(floor);
        const snowDisk = new T.Mesh(new T.CylinderGeometry(2.94, 2.94, 0.09, 64), snowMat);
        snowDisk.position.y = 0.13; world.add(snowDisk);

        const tree = new T.Group(); tree.position.set(-0.65, 0.2, 0.05); world.add(tree);
        const stem = new T.Mesh(new T.CylinderGeometry(0.12, 0.16, 0.55, 12), trunk); stem.position.y = 0.3; tree.add(stem);
        [[0.9,0.95,green1],[0.72,1.1,green2],[0.54,1.18,green1]].forEach(([r,h,c]: any, i) => {
          const layer = new T.Mesh(new T.ConeGeometry(r, h, 10), c); layer.position.y = 0.65 + i * 0.53; layer.castShadow = true; tree.add(layer);
        });
        const star = new T.Mesh(new T.OctahedronGeometry(0.19, 0), gold); star.position.y = 2.65; tree.add(star);
        for (let i = 0; i < 27; i++) {
          const y = 0.85 + Math.random() * 1.48;
          const radius = (2.55 - y) * 0.37;
          const a = Math.random() * Math.PI * 2;
          const ornament = new T.Mesh(new T.SphereGeometry(0.075 + Math.random() * 0.035, 12, 10), i % 3 ? gold : red);
          ornament.position.set(Math.cos(a) * radius, y, Math.sin(a) * radius); tree.add(ornament);
        }
        // A tiny warmly lit cabin gives the globe a miniature storybook village.
        const cabin = new T.Group(); cabin.position.set(1.0, 0.17, -0.35); world.add(cabin);
        const house = new T.Mesh(new T.BoxGeometry(1.12, 0.78, 0.9), mat('#765039')); house.position.y = 0.45; house.castShadow = true; cabin.add(house);
        const roof = new T.Mesh(new T.ConeGeometry(0.82, 0.72, 4), mat('#273747', 0.62)); roof.rotation.y = Math.PI / 4; roof.position.y = 1.18; roof.castShadow = true; cabin.add(roof);
        const windowMat = new T.MeshStandardMaterial({ color: '#ffd27d', emissive: '#ff9d36', emissiveIntensity: 2.4 });
        [-0.28,0.28].forEach(x => { const w = new T.Mesh(new T.BoxGeometry(0.19,0.24,0.035), windowMat); w.position.set(x,0.52,0.47); cabin.add(w); });
        const door = new T.Mesh(new T.BoxGeometry(0.2,0.43,0.04), mat('#3c211b')); door.position.set(0,0.29,0.48); cabin.add(door);
        // Snowy firs around the cabin.
        for (let i = 0; i < 5; i++) {
          const x = 1.7 + Math.sin(i * 2.1) * 0.75, z = -1.15 + Math.cos(i * 1.7) * 0.65;
          const fir = new T.Group(); fir.position.set(x,0.15,z); world.add(fir);
          const t = new T.Mesh(new T.CylinderGeometry(0.05,0.07,0.38,8),trunk); t.position.y=0.19; fir.add(t);
          [0,1,2].forEach(j => { const c = new T.Mesh(new T.ConeGeometry(0.34-j*0.075,0.72,8),green1); c.position.y=0.48+j*0.42; fir.add(c); });
          const cap = new T.Mesh(new T.SphereGeometry(0.07,8,8),snowMat); cap.position.y=1.78; fir.add(cap);
        }
        // Gift boxes.
        for (let i=0;i<4;i++) {
          const g = new T.Group(); g.position.set(-1.75 + i*0.38,0.27,1.05 + (i%2)*0.18); world.add(g);
          const size = 0.34 + (i%2)*0.09;
          const box = new T.Mesh(new T.BoxGeometry(size,size*0.78,size),i%2?red:gold); box.castShadow=true; g.add(box);
          const ribbon = new T.Mesh(new T.BoxGeometry(size*0.13,size*0.8,size*1.02),gold); g.add(ribbon);
          const ribbon2 = new T.Mesh(new T.BoxGeometry(size*1.02,size*0.8,size*0.13),gold); g.add(ribbon2);
        }
        // Glass globe, transparent shell and bright rim.
        const glass = new T.Mesh(new T.SphereGeometry(3.05, 48, 36), new T.MeshPhysicalMaterial({ color: '#b9dcf7', metalness: 0.05, roughness: 0.08, transmission: 0.88, transparent: true, opacity: 0.2, thickness: 0.22, ior: 1.25, clearcoat: 1, clearcoatRoughness: 0.05, depthWrite: false }));
        glass.position.y = 1.62; glass.scale.y = 0.9; glass.renderOrder = 2; world.add(glass);
        const rim = new T.Mesh(new T.TorusGeometry(2.98,0.035,12,90),gold); rim.position.y=0.18; rim.rotation.x=Math.PI/2; world.add(rim);
        // Snow particle field inside the globe.
        const count = window.innerWidth < 640 ? 420 : 850;
        const positions = new Float32Array(count*3);
        for(let i=0;i<count;i++){ const a=Math.random()*Math.PI*2, rr=Math.sqrt(Math.random())*2.72; positions[i*3]=Math.cos(a)*rr; positions[i*3+1]=Math.random()*4.65+0.2; positions[i*3+2]=Math.sin(a)*rr; }
        const snowGeo = new T.BufferGeometry(); snowGeo.setAttribute('position',new T.BufferAttribute(positions,3));
        const snow = new T.Points(snowGeo,new T.PointsMaterial({ color: '#ffffff', size: 0.045, transparent:true, opacity:0.9, sizeAttenuation:true })); world.add(snow);
        // A few glowing fairy-light points around the tree.
        const bulbs = new T.Group(); world.add(bulbs);
        for(let i=0;i<22;i++){const a=i*2.4,y=0.7+(i%8)*0.24,r=(2.45-y)*0.37;const b=new T.Mesh(new T.SphereGeometry(0.035,8,8),new T.MeshBasicMaterial({color:i%3?'#ffd47d':'#ff5364'}));b.position.set(-0.65+Math.cos(a)*r,y,Math.sin(a)*r);bulbs.add(b);}

        let pointerX=0, pointerY=0;
        const onMove=(e:PointerEvent)=>{const rect=renderer.domElement.getBoundingClientRect();pointerX=((e.clientX-rect.left)/rect.width-.5)*0.34;pointerY=((e.clientY-rect.top)/rect.height-.5)*0.18;};
        renderer.domElement.addEventListener('pointermove',onMove);
        const resize=()=>{if(!host.current)return;const w=host.current.clientWidth,h=host.current.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);};
        observer=new ResizeObserver(resize); observer.observe(host.current);
        const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const tick=(time:number)=>{if(disposed)return;const t=time*0.001;world.rotation.y+=(pointerX-world.rotation.y)*0.025;world.rotation.x+=(pointerY-world.rotation.x)*0.025; if(!reduced){tree.rotation.y=Math.sin(t*0.35)*0.035;star.rotation.y=t*0.55;bulbs.children.forEach((b:any,i:number)=>{b.scale.setScalar(0.8+Math.sin(t*3+i)*0.2);});const p=snowGeo.attributes.position;for(let i=0;i<count;i++){p.array[i*3+1]-=0.006+(i%4)*0.0008;if(p.array[i*3+1]<0.2)p.array[i*3+1]=4.8;}p.needsUpdate=true;}renderer.render(scene,camera);frame=requestAnimationFrame(tick);};
        resize(); frame=requestAnimationFrame(tick); setReady(true);
        cleanup=()=>{cancelAnimationFrame(frame);renderer.domElement.removeEventListener('pointermove',onMove);observer?.disconnect();snowGeo.dispose();renderer.dispose();renderer.domElement.remove();};
      } catch (err) { console.error('3D scene failed:',err); setFailed(true); }
    };

    if (window.THREE) boot();
    else {
      const existing=document.querySelector(`script[src="${THREE_CDN}"]`) as HTMLScriptElement | null;
      const script=existing ?? document.createElement('script');
      if(!existing){script.src=THREE_CDN;script.async=true;document.head.appendChild(script);}
      const loaded=()=>boot(); const errored=()=>setFailed(true);
      script.addEventListener('load',loaded); script.addEventListener('error',errored);
      if(existing && window.THREE) boot();
      cleanup=()=>{script.removeEventListener('load',loaded);script.removeEventListener('error',errored);};
    }
    return()=>{disposed=true;cancelAnimationFrame(frame);cleanup?.();};
  },[]);

  return <div className="christmas-world" ref={host} aria-label="Interactive 3D Christmas snow globe scene">
    {!ready && <div className="world-loading"><span className="loading-star">✦</span><span>{failed?'3D preview unavailable':'Preparing the Christmas world…'}</span></div>}
    <div className="world-vignette" aria-hidden="true" />
  </div>;
}
