import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function MoneyScene() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({alpha:true,antialias:true}); } catch { return; }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38,1,.1,100);
    camera.position.set(0,0,10);
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
    el.appendChild(renderer.domElement);
    const group = new THREE.Group();
    scene.add(group);
    const green = new THREE.MeshStandardMaterial({color:0x96c55e,metalness:.62,roughness:.28});
    const edge = new THREE.MeshStandardMaterial({color:0x285c43,metalness:.5,roughness:.3});
    const ringGeo = new THREE.TorusGeometry(2.8,.025,8,96);
    for(let i=0;i<3;i++){
      const ring = new THREE.Mesh(ringGeo, i===1?green:edge);
      ring.rotation.set(.7+i*.35,.35+i*.55,i*.8); group.add(ring);
    }
    const coinGeo = new THREE.CylinderGeometry(.38,.38,.12,48);
    const rimGeo = new THREE.TorusGeometry(.32,.025,8,48);
    for(const [x,y,z] of [[-2.1,1.5,.4],[2.1,-1.1,1], [1.8,1.9,-.5]]){
      const coin = new THREE.Group();
      const body = new THREE.Mesh(coinGeo,green); body.rotation.x=Math.PI/2; coin.add(body);
      const rim = new THREE.Mesh(rimGeo,edge);rim.position.z=.07;coin.add(rim);
      coin.position.set(x!,y!,z!);coin.rotation.set(.3,.5,-.2);group.add(coin);
    }
    scene.add(new THREE.HemisphereLight(0xffffff,0x54765c,2.4));
    const light=new THREE.DirectionalLight(0xffffff,3);light.position.set(-3,5,6);scene.add(light);
    const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return; renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
    resize();
    let frame=0,visible=false,px=0,py=0;
    const animate=()=>{frame=0;if(!visible)return;group.rotation.y=px*.38;group.rotation.x=py*.2;group.rotation.z=py*.15;renderer.render(scene,camera);};
    const queue=()=>{if(visible&&!frame)frame=requestAnimationFrame(animate);};
    const ro=new ResizeObserver(()=>{resize();queue();});ro.observe(el);
    const io=new IntersectionObserver(([entry])=>{visible=!!entry?.isIntersecting;if(visible&&!frame)animate();else if(!visible){cancelAnimationFrame(frame);frame=0;}});
    io.observe(el);
    const parent=el.parentElement;
    const move=(e:PointerEvent)=>{const r=el.getBoundingClientRect();px=(e.clientX-r.left)/r.width*2-1;py=(e.clientY-r.top)/r.height*2-1;queue();};
    const reset=()=>{px=py=0;queue();};
    parent?.addEventListener('pointermove',move);parent?.addEventListener('pointerleave',reset);
    return()=>{cancelAnimationFrame(frame);io.disconnect();ro.disconnect();parent?.removeEventListener('pointermove',move);parent?.removeEventListener('pointerleave',reset);ringGeo.dispose();coinGeo.dispose();rimGeo.dispose();green.dispose();edge.dispose();renderer.dispose();renderer.domElement.remove();};
  },[]);
  return <div ref={host} className="money-webgl" aria-hidden="true"/>;
}
