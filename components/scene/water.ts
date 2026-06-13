import * as THREE from 'three';

const VERT = /* glsl */ `
  uniform float uTime;
  varying float vHeight;
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  float wave(vec2 p, vec2 d, float f, float s, float t){
    return sin(dot(p, d) * f + t * s);
  }
  float sumWaves(vec2 p, float t){
    float h = 0.0;
    h += 0.18 * wave(p, vec2( 1.0, 0.0), 0.55, 1.10, t);
    h += 0.12 * wave(p, vec2( 0.6, 0.8), 0.90, 1.40, t);
    h += 0.06 * wave(p, vec2(-0.4, 0.9), 1.60, 1.80, t);
    h += 0.04 * wave(p, vec2( 0.9,-0.2), 2.40, 2.40, t);
    return h;
  }
  void main(){
    vec3 pos = position;
    float t = uTime;
    float h = sumWaves(pos.xz, t);
    pos.y += h;
    vHeight = h;

    float eps = 0.08;
    float hx = sumWaves(pos.xz + vec2(eps, 0.0), t);
    float hz = sumWaves(pos.xz + vec2(0.0, eps), t);
    vNormal = normalize(vec3(-(hx - h) / eps, 1.0, -(hz - h) / eps));

    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uShallow;
  uniform vec3 uDeep;
  uniform vec3 uFoam;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  varying float vHeight;
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main(){
    vec3 n = normalize(vNormal);
    vec3 L = normalize(uSunDir);
    vec3 V = normalize(cameraPosition - vWorldPos);

    float depth = clamp((vHeight + 0.2) / 0.55, 0.0, 1.0);
    vec3 base = mix(uDeep, uShallow, depth);

    // diffuse + fresnel rim
    float diff = max(dot(n, L), 0.0);
    base += uSunColor * diff * 0.18;
    float fres = pow(1.0 - max(dot(n, V), 0.0), 3.0);
    base = mix(base, uShallow + 0.1, fres * 0.35);

    // specular glint
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(n, H), 0.0), 90.0);
    base += uSunColor * spec * 0.9;

    // foam at wave peaks
    float foam = smoothstep(0.18, 0.30, vHeight);
    base = mix(base, uFoam, foam * 0.55);

    gl_FragColor = vec4(base, 1.0);
  }
`;

export function createWater(): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(40, 30, 200, 160);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uShallow: { value: new THREE.Color('#7cc4fb') },
      uDeep: { value: new THREE.Color('#0a548a') },
      uFoam: { value: new THREE.Color('#f4faff') },
      uSunDir: { value: new THREE.Vector3(-3, 4, 2).normalize() },
      uSunColor: { value: new THREE.Color('#fff1c8') },
    },
    vertexShader: VERT,
    fragmentShader: FRAG,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.material = mat;
  return mesh;
}
