/* The machine: the 1902 glider, graphite, no pilot — shared by the site and /fly.
   WB.makeGlider(THREE,P) → THREE.Group · WB.studio(THREE,renderer,scene) adds soft studio reflections. */
window.WB=window.WB||{};
WB.makeGlider=function(THREE,P){
const texCanvas=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t};
const muslinTex=span=>texCanvas(2048,320,(x,w,h)=>{x.fillStyle='#2b2a28';x.fillRect(0,0,w,h);for(let i=1;i<span;i++){x.fillStyle='rgba(255,255,255,.07)';x.fillRect(i/span*w-1,0,2,h)}x.fillStyle='rgba(255,255,255,.12)';x.fillRect(0,0,w,3);x.fillRect(0,h-3,w,3)});
const rod=(a,b,r,mat)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),8),mat);m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.castShadow=true;return m};
function wingMesh(span,chord,cam,mat){const g=new THREE.PlaneGeometry(span,chord,64,10);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i),u=(chord/2-z)/chord,x=p.getX(i),tip=Math.max(0,(Math.abs(x)-(span/2-1.2))/1.2);p.setY(i,chord*(1/cam)*4*u*(1-u));p.setZ(i,z*(1-.25*tip*tip))}g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.castShadow=true;m.receiveShadow=true;return m}
function makeGlider3(){const S=P.span/2,y1=1.2,y2=y1+P.gap,G=new THREE.Group(),sc=P.span/32;
 const skin=o=>new THREE.MeshPhysicalMaterial(Object.assign({color:0xffffff,metalness:.35,roughness:.35,clearcoat:1,clearcoatRoughness:.12,side:THREE.DoubleSide},o));const mus=skin({map:muslinTex(P.span)}),spr=new THREE.MeshStandardMaterial({color:0x3a3936,metalness:1,roughness:.3}),wireM=new THREE.MeshStandardMaterial({color:0x55534f,metalness:1,roughness:.25});
 const w1=wingMesh(P.span,5,P.cam,mus);w1.position.y=y1;G.add(w1);const w2=wingMesh(P.span,5,P.cam,mus);w2.position.y=y2;G.add(w2);
 [y1,y2].forEach(y=>[2.2,-2.2].forEach(z=>G.add(rod([-S+.3,y+.02,z],[S-.3,y+.02,z],.09,spr))));
 const st=[1.3,4.6,8,11.4,14.8].map(v=>v*sc);st.forEach(x=>[-1,1].forEach(k=>[2.1,-2.1].forEach(z=>G.add(rod([k*x,y1,z],[k*x,y2,z],.08,spr)))));
 for(let i=0;i<st.length-1;i++)[-1,1].forEach(k=>[2.1,-2.1].forEach(z=>{G.add(rod([k*st[i],y1+.1,z],[k*st[i+1],y2-.1,z],.018,wireM));G.add(rod([k*st[i],y2-.1,z],[k*st[i+1],y1+.1,z],.018,wireM))}));
 const el=wingMesh(8,1.9,P.cam,mus);el.position.set(0,y1+1.25,7.45);G.add(el);
 [-1,1].forEach(k=>{G.add(rod([k*1.3,y1,2.4],[k*1.1,y1+1.25,6.6],.06,spr));G.add(rod([k*1.3,y2,2.4],[k*1.1,y1+1.3,6.6],.05,spr));G.add(rod([k*1.3,y1,-2.4],[0,y1+.4,-4.8],.05,spr));G.add(rod([k*1.3,y2,-2.4],[0,y2-.1,-4.8],.05,spr));G.add(rod([k*1.1,.12,-3],[k*1.1,.12,7.2],.08,spr));G.add(rod([k*1.1,.12,7.2],[k*1.1,.9,8.3],.07,spr))});
 const rg=new THREE.PlaneGeometry(2.3,P.gap*.86);rg.rotateY(Math.PI/2);const rud=new THREE.Mesh(rg,mus);rud.position.set(0,y1+P.gap/2+.1,-5.95);rud.castShadow=true;G.add(rud);G.add(rod([0,y1+.4,-4.8],[0,y1+.4,-7.1],.05,spr));G.add(rod([0,y2-.1,-4.8],[0,y2-.1,-7.1],.05,spr));
 return G}
return makeGlider3()};
WB.studio=function(THREE,R,sc){const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene();es.background=new THREE.Color(0x0b0d11);const pm2=(w,h,x,y,z,ry,rx,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);es.add(m)};pm2(30,4,0,14,0,0,Math.PI/2,0xffffff);pm2(6,14,-16,4,0,Math.PI/2,0,0x8a93a3);pm2(6,14,16,4,-4,-Math.PI/2,0,0xc9d0db);pm2(40,6,0,2,-18,0,0,0x3a404a);pm2(40,40,0,-6,0,0,-Math.PI/2,0x15171b);sc.environment=pm.fromScene(es,.03).texture;pm.dispose()}
