import * as THREE from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111318);

renderer.setSize(640,360)
const camera=new THREE.PerspectiveCamera(50,16/9,.01,150);camera.position.z=4
const material = new THREE.MeshStandardMaterial({
  color: 0x00aaff,
  roughness: 0.35,
  metalness: 0.1,
});
const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), material);
scene.add(mesh);
scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 1)); // lit materials render black without lights
const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(3, 3, 3);
scene.add(light);
const dirLight = new THREE.DirectionalLight(0xffffff, 3);
dirLight.position.set(-5, 8, 3);
scene.add(dirLight);
const track = new THREE.NumberKeyframeTrack(".rotation[y]", [0, 2], [0, Math.PI * 2]);
const clip = new THREE.AnimationClip("spin", 2, [track]);

// One mixer per animated root; it reaches the root and all descendants
const mixer = new THREE.AnimationMixer(mesh);
const action = mixer.clipAction(clip); // cached: calling it again for this clip and root returns the same action
action.play();
mixer.setTime(.5);renderer.render(scene,camera)
let hasil={versi:THREE.REVISION,rotasi:mesh.rotation.y,jenis:material.type,cahaya:dirLight.intensity,segitiga:renderer.info.render.triangles}
scene.clear();camera.position.z=45
{
const geometry = new THREE.BoxGeometry(0.2, 0.2, 0.2);
const material = new THREE.MeshBasicMaterial(); // multiplies by instance colors; MeshNormalMaterial ignores them
const count = 1000;
const instancedMesh = new THREE.InstancedMesh(geometry, material, count);
const dummy = new THREE.Object3D();
for (let i = 0; i < count; i++) {
  dummy.position.set((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20);
  dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
  dummy.scale.setScalar(0.5 + Math.random());
  dummy.updateMatrix();
  instancedMesh.setMatrixAt(i, dummy.matrix);
}
instancedMesh.instanceMatrix.needsUpdate = true; // needed after changes once the mesh has rendered; harmless before

// setColorAt creates instanceColor on first use; flag it after the loop
for (let i = 0; i < count; i++) {
  instancedMesh.setColorAt(i, new THREE.Color(Math.random(), Math.random(), Math.random()));
}
instancedMesh.instanceColor.needsUpdate = true;

scene.add(instancedMesh);
renderer.render(scene,camera)
hasil.instansi=[instancedMesh.count,renderer.info.render.calls,renderer.info.render.triangles]
scene.clear()
for(let i=0;i<count;i++){let m=new THREE.Mesh(geometry,material);instancedMesh.getMatrixAt(i,m.matrix);m.matrixAutoUpdate=false;scene.add(m)}
renderer.render(scene,camera)
hasil.biasa=[count,renderer.info.render.calls,renderer.info.render.triangles]
}
new GLTFLoader().parse(Uint8Array.from(atob('GLB'),c=>c.charCodeAt(0)).buffer,'',a=>{hasil.dimensi=new THREE.Box3().setFromObject(a.scene).getSize(new THREE.Vector3()).toArray();window.hasil=hasil})