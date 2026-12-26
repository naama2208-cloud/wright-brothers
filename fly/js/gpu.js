// Small helpers for full-screen passes.
import * as THREE from '../vendor/three.module.min.js';
import { FSQ_VERT } from './glsl.js';
const cam = new THREE.Camera();
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.Float32BufferAttribute([-1,-1,0, 3,-1,0, -1,3,0], 3));
const scene = new THREE.Scene(); const quad = new THREE.Mesh(geo); quad.frustumCulled = false; scene.add(quad);

export function pass(frag, uniforms, extra = {}) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: FSQ_VERT, fragmentShader: 'precision highp float;precision highp int;precision highp sampler2D;in vec2 vUv;\n' + frag, uniforms, depthTest: false, depthWrite: false, ...extra });
}
export function draw(r, mat, target) {
  quad.material = mat; const p = r.getRenderTarget(); r.setRenderTarget(target); r.render(scene, cam); r.setRenderTarget(p);
}
export function rt(w, h, o = {}) {
  return new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...o });
}
