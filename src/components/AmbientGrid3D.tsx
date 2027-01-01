import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface AmbientGrid3DProps {
  theme: 'dark' | 'light';
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

const VERTEX_SHADER = `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSizeScale;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float dist = max(1.0, -mvPosition.z);
    float twinkle = 0.72 + 0.28 * sin(uTime * 1.4 + aPhase * 6.28318);
    gl_PointSize = aSize * uSizeScale * uPixelRatio * (34.0 / dist) * twinkle;
    gl_PointSize = clamp(gl_PointSize, 2.2, 46.0);
    vAlpha = smoothstep(52.0, 6.0, dist) * twinkle;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.0, d);
    float glow = pow(core, 1.85);
    float alpha = (glow * 0.92 + core * 0.25) * vAlpha * uOpacity;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

/**
 * Full-viewport GLSL Shader Particle Cinema + Scroll-Drawn Orbital Silk Ribbons.
 * Scrubs forward and backward like an interactive film reel synced to scrollY.
 */
export const AmbientGrid3D: React.FC<AmbientGrid3DProps> = ({ theme }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight),
      0.1,
      95
    );
    camera.position.set(0, 4.8, 14);

    // 58 x 38 = 2,204 luminous shader particles
    const cols = 58;
    const rows = 38;
    const count = cols * rows;

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    const waveXZ = new Float32Array(count * 2);
    const canyonPos = new Float32Array(count * 3);
    const vortexPos = new Float32Array(count * 3);
    const helixPos = new Float32Array(count * 3);
    const seeds = new Float32Array(count);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const v = r / (rows - 1);
        const seed = Math.abs((Math.sin(idx * 12.9898 + 4.1414) * 43758.5453) % 1);
        seeds[idx] = seed;
        phases[idx] = seed;
        sizes[idx] = idx % 11 === 0 ? 2.4 + seed * 1.4 : 1.0 + seed * 1.2;

        // 1: Expansive architectural wave horizon (Hero)
        const wx = (u - 0.5) * 38;
        const wz = (v - 0.5) * 26;
        waveXZ[idx * 2] = wx;
        waveXZ[idx * 2 + 1] = wz;

        // 2: Sweeping sculptural canyon & ridge (About)
        const d = Math.hypot(wx * 0.36, wz * 0.36);
        canyonPos[idx * 3] = wx * 0.92;
        canyonPos[idx * 3 + 1] =
          Math.sin(d * 1.35) * 2.1 +
          Math.pow(Math.min(d / 5.5, 1.35), 2) * 1.65 -
          2.2;
        canyonPos[idx * 3 + 2] = wz * 0.95;

        // 3: Architectural Vortex Flight Tunnel (Projects Cinema Reel)
        const angle = u * Math.PI * 2 + v * Math.PI * 6.0;
        const rad = 6.8 + Math.sin(v * Math.PI * 4.0) * 1.5 + (seed - 0.5) * 2.1;
        vortexPos[idx * 3] = Math.cos(angle) * rad;
        vortexPos[idx * 3 + 1] = Math.sin(angle) * rad * 0.72;
        vortexPos[idx * 3 + 2] = (v - 0.5) * 34;

        // 4: Sculpted Double Helix & Outer Ring Constellation (GitHub / Skills)
        if (idx % 3 === 0) {
          // Outer wide orbital halo framing the center
          const ringA = (idx / count) * Math.PI * 2 * 3;
          const ringR = 9.8 + (seed - 0.5) * 2.6;
          helixPos[idx * 3] = Math.cos(ringA) * ringR;
          helixPos[idx * 3 + 1] = Math.sin(ringA) * ringR * 0.28 + (seed - 0.5) * 1.0;
          helixPos[idx * 3 + 2] = Math.sin(ringA) * ringR;
        } else {
          const sy = 1 - (idx / (count - 1)) * 2;
          const sr = Math.sqrt(Math.max(0, 1 - sy * sy));
          const theta = goldenAngle * idx;
          const globeR = 7.4 + (seed - 0.5) * 0.9;
          helixPos[idx * 3] = Math.cos(theta) * sr * globeR;
          helixPos[idx * 3 + 1] = sy * globeR * 0.85;
          helixPos[idx * 3 + 2] = Math.sin(theta) * sr * globeR;
        }

        positions[idx * 3] = wx;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = wz;
        idx++;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
      uSizeScale: { value: 1.0 },
      uOpacity: { value: themeRef.current === 'dark' ? 0.68 : 0.42 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending:
        themeRef.current === 'dark'
          ? THREE.AdditiveBlending
          : THREE.NormalBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Three scroll-drawn silk spline light trails slicing through 3D space
    const ribbonGroup = new THREE.Group();
    const ribbonSegments = 220;
    const ribbonMats: THREE.LineBasicMaterial[] = [];
    const ribbonGeos: THREE.BufferGeometry[] = [];

    for (let k = 0; k < 3; k++) {
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= ribbonSegments; s++) {
        const f = s / ribbonSegments;
        const a = f * Math.PI * (3.2 + k * 0.9) + (k * Math.PI * 2) / 3;
        const r = 4.6 + Math.sin(f * Math.PI * 2.5 + k) * 2.8 + k * 1.6;
        pts.push(
          new THREE.Vector3(
            Math.cos(a) * r,
            (f - 0.5) * 10 + Math.cos(a * 1.5) * 1.6,
            Math.sin(a) * r - 2.0
          )
        );
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const sampled = curve.getPoints(ribbonSegments);
      const rGeo = new THREE.BufferGeometry().setFromPoints(sampled);
      const rMat = new THREE.LineBasicMaterial({
        color: k === 0 ? 0x54c7a4 : k === 1 ? 0xc8d2cd : 0x6e7d76,
        transparent: true,
        opacity: themeRef.current === 'dark' ? (k === 0 ? 0.56 : 0.24) : (k === 0 ? 0.44 : 0.2),
        blending: THREE.NormalBlending,
      });
      const line = new THREE.Line(rGeo, rMat);
      ribbonGeos.push(rGeo);
      ribbonMats.push(rMat);
      ribbonGroup.add(line);
    }
    scene.add(ribbonGroup);

    const cDark1 = new THREE.Color(0x8c9b95); // mineral mist slate
    const cDark2 = new THREE.Color(0xedf0ec); // archival chalk highlight
    const cDark3 = new THREE.Color(0x54c7a4); // mineral verdigris sparks
    const cLight1 = new THREE.Color(0x22302b); // sumi-pine ink
    const cLight2 = new THREE.Color(0x64756e); // mineral slate
    const cLight3 = new THREE.Color(0x0d6e55); // deep botanical jade
    const tmpCol = new THREE.Color();

    const applyColors = (isDark: boolean) => {
      const colAttr = geometry.getAttribute('aColor') as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        const s = seeds[i];
        if (isDark) {
          if (i % 19 === 0) tmpCol.copy(cDark3);
          else if (i % 7 === 0) tmpCol.copy(cDark2);
          else tmpCol.copy(cDark1).lerp(cDark2, s * 0.55);
        } else {
          if (i % 19 === 0) tmpCol.copy(cLight3);
          else tmpCol.copy(cLight1).lerp(cLight2, s * 0.6);
        }
        colAttr.setXYZ(i, tmpCol.r, tmpCol.g, tmpCol.b);
      }
      colAttr.needsUpdate = true;
    };

    let lastTheme = themeRef.current;
    applyColors(lastTheme === 'dark');

    let mouseX = 0;
    let mouseY = 0;
    const onPointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      mouseY = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let targetScroll = 0;
    let smoothScroll = 0;
    const readScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };
    window.addEventListener('scroll', readScroll, { passive: true });
    readScroll();
    smoothScroll = targetScroll;

    const onResize = () => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      readScroll();
    };
    window.addEventListener('resize', onResize);

    const startTime = performance.now();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync
        ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
        : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 70);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        if (gl.getSyncParameter(sync, gl.SYNC_STATUS) === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 70);
        }
      };
      frameId = window.setTimeout(poll, 6);
    };

    const tick = () => {
      if (disposed) return;

      const t = prefersReduced ? 0 : (performance.now() - startTime) * 0.001;
      uniforms.uTime.value = t;
      const isDark = themeRef.current === 'dark';

      smoothScroll += (targetScroll - smoothScroll) * (prefersReduced ? 1 : 0.08);
      const p = smoothScroll;

      if (lastTheme !== themeRef.current) {
        lastTheme = themeRef.current;
        material.blending = THREE.NormalBlending;
        material.needsUpdate = true;
        applyColors(isDark);
        ribbonMats.forEach((m, k) => {
          m.color.setHex(
            k === 0
              ? isDark
                ? 0x54c7a4
                : 0x0d6e55
              : k === 1
              ? isDark
                ? 0xc8d2cd
                : 0x485650
              : isDark
              ? 0x6e7d76
              : 0x82918a
          );
          m.blending = THREE.NormalBlending;
          m.opacity = isDark ? (k === 0 ? 0.56 : 0.24) : (k === 0 ? 0.44 : 0.2);
          m.needsUpdate = true;
        });
      }

      const wCanyon = smoothstep(0.08, 0.24, p) * (1 - smoothstep(0.28, 0.44, p));
      const wVortex = smoothstep(0.3, 0.46, p) * (1 - smoothstep(0.62, 0.75, p));
      const wHelix = smoothstep(0.64, 0.78, p) * (1 - smoothstep(0.86, 0.96, p));
      const wWave = Math.max(0, 1 - wCanyon - wVortex - wHelix);

      uniforms.uOpacity.value = isDark
        ? lerp(0.86, 0.62, wHelix)
        : lerp(0.54, 0.36, wHelix);
      uniforms.uSizeScale.value = lerp(1.05, 1.24, wVortex);

      // Cursor gravitational pull in approximate scene XY coordinates
      const pullX = mouseX * 9.0;
      const pullY = mouseY * 5.0;

      const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const wx = waveXZ[i * 2];
        const wz = waveXZ[i * 2 + 1];
        const wy =
          Math.sin(wx * 0.3 + t * 0.72 + p * 8.0) * 0.55 +
          Math.cos(wz * 0.34 + t * 0.62 + p * 6.0) * 0.42 +
          Math.sin((wx + wz) * 0.16 - t * 0.45) * 0.24 -
          1.4;

        const tzBase = vortexPos[i3 + 2];
        const tzFlow = ((tzBase + p * 54 + t * 1.6 + 17) % 34 + 34) % 34 - 17;

        let x =
          wx * wWave +
          canyonPos[i3] * wCanyon +
          vortexPos[i3] * wVortex +
          helixPos[i3] * wHelix;
        let y =
          wy * wWave +
          (canyonPos[i3 + 1] + Math.sin(t * 0.6 + wx * 0.25) * 0.2) * wCanyon +
          vortexPos[i3 + 1] * wVortex +
          helixPos[i3 + 1] * wHelix;
        const z =
          wz * wWave +
          canyonPos[i3 + 2] * wCanyon +
          tzFlow * wVortex +
          helixPos[i3 + 2] * wHelix;

        // Subtle interactive cursor ripple
        const dx = x - pullX;
        const dy = y - pullY;
        const distSq = dx * dx + dy * dy;
        if (distSq < 18.0) {
          const force = (1.0 - distSq / 18.0) * 0.55;
          x += dx * force * 0.22;
          y += dy * force * 0.22;
        }

        posAttr.setXYZ(i, x, y, z);
      }
      posAttr.needsUpdate = true;

      // Scrub field & silk ribbons smoothly along scroll timeline
      points.rotation.z = wVortex * (p * Math.PI * 1.9 + t * 0.06) + wHelix * 0.16;
      points.rotation.y =
        wHelix * (p * Math.PI * 2.4 + t * 0.11) +
        wWave * (Math.sin(p * Math.PI) * 0.16 + t * 0.015);
      points.rotation.x = wHelix * 0.24;

      // Draw silk ribbons progressively with scroll progress (0.18 -> 1.0)
      const drawCount = Math.floor(
        ribbonSegments * Math.min(1, 0.18 + p * 0.92)
      );
      ribbonGeos.forEach((rg) => rg.setDrawRange(0, drawCount));
      ribbonGroup.rotation.y = p * Math.PI * 2.2 + t * 0.09 + mouseX * 0.22;
      ribbonGroup.rotation.x = Math.sin(p * Math.PI * 1.4) * 0.45 + mouseY * 0.12;
      ribbonGroup.rotation.z = Math.cos(p * Math.PI) * 0.18;

      const camX = mouseX * 1.2 + Math.sin(p * Math.PI * 2) * 2.0;
      const camY =
        lerp(4.9, 2.0, smoothstep(0.0, 0.28, p)) * (1 - wVortex) +
        0.1 * wVortex +
        lerp(0, 1.2, wHelix) +
        lerp(0, 4.4, smoothstep(0.84, 1.0, p)) +
        mouseY * 0.5;
      const camZ =
        lerp(14.0, 10.6, smoothstep(0.0, 0.28, p)) * (1 - wVortex) +
        11.6 * wVortex +
        wHelix * 3.8 +
        smoothstep(0.84, 1.0, p) * 2.4;

      camera.position.x += (camX - camera.position.x) * 0.06;
      camera.position.y += (camY - camera.position.y) * 0.06;
      camera.position.z += (camZ - camera.position.z) * 0.06;
      camera.lookAt(
        mouseX * 0.35,
        lerp(-0.35, 0.0, wVortex + wHelix),
        lerp(0, -4.0, wVortex)
      );

      renderer.render(scene, camera);

      if (prefersReduced) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    if (prefersReduced) tick();
    else if (isSoftwareGl) afterDraw(tick);
    else frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', readScroll);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      ribbonGeos.forEach((rg) => rg.dispose());
      ribbonMats.forEach((rm) => rm.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
};
