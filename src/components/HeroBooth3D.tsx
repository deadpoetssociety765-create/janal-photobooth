import { useEffect, useRef, useState } from 'react';

interface HeroBooth3DProps {
  className?: string;
}

export function HeroBooth3D({ className = '' }: HeroBooth3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setFallbackMode(true);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let cleanupFn: (() => void) | null = null;

    const initScene = () => {
      if (disposed || !container) return;
      const THREE = window.__THREE__;
      const RoomEnvironment = window.__RoomEnvironment__;
      if (!THREE) return;

      // Probe WebGL & software rasterizer (never user-agent sniffing)
      const isSoftwareGl = (() => {
        try {
          const probe = document.createElement('canvas');
          const gl = probe.getContext('webgl2') || probe.getContext('webgl');
          if (!gl) return true;
          const ext = gl.getExtension('WEBGL_debug_renderer_info');
          const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
          const gpu = String(gl.getParameter(param) || '');
          gl.getExtension('WEBGL_lose_context')?.loseContext();
          return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
        } catch {
          return true;
        }
      })();

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let renderer: any;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !isSoftwareGl,
          alpha: true,
          powerPreference: 'high-performance',
        });
      } catch {
        setFallbackMode(true);
        return;
      }

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x160708, 0.045);

      const camera = new THREE.PerspectiveCamera(
        38,
        Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
        0.1,
        100,
      );
      camera.position.set(0.35, 1.35, 6.2);

      // Studio Environment Reflections
      if (RoomEnvironment) {
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        pmrem.dispose();
      }

      // 3-Point Warm/Cool Studio Lighting
      const hemi = new THREE.HemisphereLight(0xfde6c4, 0x2b1014, 0.72);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.85);
      keyLight.position.set(4.5, 6.5, 5.5);
      keyLight.castShadow = !isSoftwareGl;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xbd2734, 1.35);
      rimLight.position.set(-4.5, 3.2, -3.5);
      scene.add(rimLight);

      const boothInteriorLight = new THREE.PointLight(0xffca7a, 2.2, 5.5, 1.8);
      boothInteriorLight.position.set(-0.2, 1.3, 0.85);
      scene.add(boothInteriorLight);

      // Procedural Textures (Zero-404)
      const maxAniso = renderer.capabilities.getMaxAnisotropy();

      const createSignTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 192;
        const ctx = canvas.getContext('2d')!;
        ctx.fillStyle = '#F7F1E5';
        ctx.fillRect(0, 0, 512, 192);
        ctx.strokeStyle = '#BD2734';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, 484, 164);
        ctx.fillStyle = '#BD2734';
        ctx.font = '600 84px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JANNAL', 256, 86);
        ctx.fillStyle = '#854E04';
        ctx.font = '600 21px sans-serif';
        ctx.fillText('THE PHOTOBOOTH · ₹299', 256, 144);
        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        return tex;
      };

      const createStripTexture = (tint: string, label: string) => {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 640;
        const ctx = canvas.getContext('2d')!;
        ctx.fillStyle = tint;
        ctx.fillRect(0, 0, 256, 640);

        // Film sprocket holes on edges
        ctx.fillStyle = '#191112';
        ctx.fillRect(0, 0, 26, 640);
        ctx.fillRect(230, 0, 26, 640);
        ctx.fillStyle = '#F8F2E8';
        for (let y = 18; y < 630; y += 34) {
          ctx.fillRect(7, y, 12, 18);
          ctx.fillRect(237, y, 12, 18);
        }

        // 4 vintage photo frames
        const frameColors = ['#7D3028', '#B87A42', '#4F2227', '#C9934F'];
        for (let i = 0; i < 4; i++) {
          const fy = 26 + i * 138;
          ctx.fillStyle = '#1F1214';
          ctx.fillRect(38, fy, 180, 122);
          const grad = ctx.createLinearGradient(38, fy, 218, fy + 122);
          grad.addColorStop(0, frameColors[i]);
          grad.addColorStop(1, '#2B1518');
          ctx.fillStyle = grad;
          ctx.fillRect(44, fy + 6, 168, 110);

          // Silhouettes inside frame
          ctx.fillStyle = 'rgba(255,241,220,0.82)';
          ctx.beginPath();
          ctx.arc(105, fy + 52, 16, 0, Math.PI * 2);
          ctx.arc(150, fy + 58, 15, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(105, fy + 104, 28, Math.PI, 0);
          ctx.arc(150, fy + 108, 26, Math.PI, 0);
          ctx.fill();
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(label, 128, 608);

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        return tex;
      };

      const createShadowTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 256;
        const ctx = canvas.getContext('2d')!;
        const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
        g.addColorStop(0, 'rgba(0, 0, 0, 0.58)');
        g.addColorStop(0.6, 'rgba(0, 0, 0, 0.22)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 256, 256);
        return new THREE.CanvasTexture(canvas);
      };

      // Materials with varied roughness/metalness
      const sandstoneMat = new THREE.MeshStandardMaterial({
        color: 0xd9c29f,
        roughness: 0.85,
        metalness: 0.05,
      });
      const darkWoodMat = new THREE.MeshStandardMaterial({
        color: 0x3a2016,
        roughness: 0.58,
        metalness: 0.12,
      });
      const terracottaMat = new THREE.MeshStandardMaterial({
        color: 0x6b2d22,
        roughness: 0.68,
        metalness: 0.08,
      });
      const velvetCrimsonMat = new THREE.MeshStandardMaterial({
        color: 0xa61d29,
        roughness: 0.92,
        metalness: 0.02,
      });
      const brassMat = new THREE.MeshPhysicalMaterial({
        color: 0xd29c46,
        roughness: 0.22,
        metalness: 0.92,
        clearcoat: 0.4,
      });
      const blackAnodizedMat = new THREE.MeshStandardMaterial({
        color: 0x161416,
        roughness: 0.35,
        metalness: 0.78,
      });
      const lensGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0xa8d4e6,
        roughness: 0.06,
        metalness: 0.1,
        clearcoat: 1.0,
        ior: 1.56,
        transparent: true,
        opacity: 0.78,
      });
      const lanternGlowMat = new THREE.MeshStandardMaterial({
        color: 0xffdf99,
        emissive: 0xffb347,
        emissiveIntensity: 1.6,
        roughness: 0.25,
      });

      // Composite 11-Part Heritage Booth Group (bottom-center pivot at y = 0)
      const boothGroup = new THREE.Group();
      scene.add(boothGroup);

      // 1. Dark Wood Base Plinth
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.14, 1.55), darkWoodMat);
      plinth.position.y = 0.07;
      plinth.receiveShadow = true;
      plinth.castShadow = true;
      boothGroup.add(plinth);

      // 2. Main Textured Cabin Walls
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.36, 2.24, 1.38), sandstoneMat);
      cabin.position.y = 1.26;
      cabin.castShadow = true;
      cabin.receiveShadow = true;
      boothGroup.add(cabin);

      // 3. Warm Lit Interior Alcove (slightly proud to avoid z-fighting)
      const alcoveMat = new THREE.MeshStandardMaterial({
        color: 0xffe4a8,
        emissive: 0xf7b955,
        emissiveIntensity: 0.45,
        roughness: 0.7,
      });
      const alcove = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.92, 0.14), alcoveMat);
      alcove.position.set(-0.28, 1.12, 0.65);
      boothGroup.add(alcove);

      // 4. Crimson Velvet Pleated Curtains flanking doorway
      for (let i = 0; i < 6; i++) {
        const pleat = new THREE.Mesh(
          new THREE.CylinderGeometry(0.065, 0.075, 1.88, 12),
          velvetCrimsonMat,
        );
        pleat.position.set(-0.68 + i * 0.085, 1.1, 0.72 + (i % 2) * 0.02);
        pleat.castShadow = true;
        boothGroup.add(pleat);
      }

      // 5. Turned Heritage Wood Columns
      const pillarPositions = [-1.14, 1.14];
      pillarPositions.forEach((px) => {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 2.24, 14), darkWoodMat);
        pillar.position.set(px, 1.26, 0.7);
        pillar.castShadow = true;
        boothGroup.add(pillar);
      });

      // 6. Sloped Terracotta Roof + Scalloped Ridge Tiles
      const roofBase = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.14, 1.78), terracottaMat);
      roofBase.position.set(0, 2.46, 0.06);
      roofBase.rotation.x = 0.22;
      roofBase.castShadow = true;
      boothGroup.add(roofBase);

      const tileGeo = new THREE.CylinderGeometry(0.065, 0.075, 1.76, 10);
      const tileCount = 15;
      const roofTiles = new THREE.InstancedMesh(tileGeo, terracottaMat, tileCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < tileCount; i++) {
        dummy.position.set(-1.26 + i * 0.18, 2.52, 0.07);
        dummy.rotation.set(Math.PI / 2 + 0.22, 0, 0);
        dummy.updateMatrix();
        roofTiles.setMatrixAt(i, dummy.matrix);
      }
      roofTiles.computeBoundingSphere();
      boothGroup.add(roofTiles);

      // 7. Top Glowing JANNAL Marquee Signboard
      const signBox = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.44, 0.16), darkWoodMat);
      signBox.position.set(0, 2.86, 0.18);
      signBox.castShadow = true;
      boothGroup.add(signBox);

      const signFace = new THREE.Mesh(
        new THREE.PlaneGeometry(1.1, 0.38),
        new THREE.MeshBasicMaterial({ map: createSignTexture() }),
      );
      signFace.position.set(0, 2.86, 0.265);
      boothGroup.add(signFace);

      // 8. Hanging Brass Lantern
      const lanternGroup = new THREE.Group();
      lanternGroup.position.set(1.26, 2.1, 0.72);
      const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.12, 8), darkWoodMat);
      lanternCap.position.y = 0.14;
      const lanternGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.07, 0.2, 10), lanternGlowMat);
      const lanternBase = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.06, 0.05, 8), brassMat);
      lanternBase.position.y = -0.12;
      lanternGroup.add(lanternCap, lanternGlass, lanternBase);
      boothGroup.add(lanternGroup);

      // 9. Stained-Glass / Carved Right Window Frame
      const windowFrame = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.84, 0.08), darkWoodMat);
      windowFrame.position.set(0.62, 1.54, 0.7);
      boothGroup.add(windowFrame);

      // 10. Vintage Camera & Brass Shutter Lens Assembly mounted at front-right
      const cameraGroup = new THREE.Group();
      cameraGroup.position.set(0.62, 1.54, 0.78);
      const lensBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.22, 24), blackAnodizedMat);
      lensBarrel.rotation.x = Math.PI / 2;
      const brassRing = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.024, 12, 32), brassMat);
      brassRing.position.z = 0.08;
      const opticalGlass = new THREE.Mesh(new THREE.SphereGeometry(0.145, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.45), lensGlassMat);
      opticalGlass.rotation.x = Math.PI / 2;
      opticalGlass.position.z = 0.04;
      const flashDome = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.04, 16), lanternGlowMat);
      flashDome.rotation.x = Math.PI / 2;
      flashDome.position.set(0, 0.28, 0.02);
      cameraGroup.add(lensBarrel, brassRing, opticalGlass, flashDome);
      boothGroup.add(cameraGroup);

      // 11. Floating 3D Photo Strips drifting gently around the booth
      const stripSpecs = [
        { pos: [-2.05, 1.75, 0.35], rot: [0.1, 0.35, -0.14], tint: '#E69119', label: 'JANNAL · EA' },
        { pos: [2.02, 1.38, 0.45], rot: [-0.08, -0.4, 0.16], tint: '#BD2734', label: 'CHENNAI' },
        { pos: [-1.85, 0.65, 1.15], rot: [0.12, 0.25, 0.11], tint: '#3B2324', label: '₹299 · 2 STRIPS' },
      ];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const floatingStrips: Array<{ mesh: any; baseY: number; phase: number }> = [];
      stripSpecs.forEach((spec, idx) => {
        const stripMesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 1.04, 0.018),
          new THREE.MeshStandardMaterial({
            map: createStripTexture(spec.tint, spec.label),
            roughness: 0.36,
            metalness: 0.05,
          }),
        );
        stripMesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
        stripMesh.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
        stripMesh.castShadow = true;
        scene.add(stripMesh);
        floatingStrips.push({ mesh: stripMesh, baseY: spec.pos[1], phase: idx * 2.1 });
      });

      // Contact Shadow Ground Plane
      const shadowPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(5.2, 3.6),
        new THREE.MeshBasicMaterial({
          map: createShadowTexture(),
          transparent: true,
          depthWrite: false,
          opacity: 0.62,
        }),
      );
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.y = 0.01;
      scene.add(shadowPlane);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      // Interactive Mouse & Scroll Tracking
      let targetMouseX = 0;
      let targetMouseY = 0;
      let scrollRatio = 0;
      let isVisible = true;
      let frameId = 0;

      const onPointerMove = (e: PointerEvent) => {
        targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
        targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
      };

      const onScroll = () => {
        const heroH = Math.max(window.innerHeight, 600);
        scrollRatio = Math.min(1, Math.max(0, window.scrollY / heroH));
      };

      const onResize = () => {
        if (!container) return;
        const w = Math.max(container.clientWidth, 1);
        const h = Math.max(container.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 },
      );
      observer.observe(container);

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        cancelAnimationFrame(frameId);
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

      const clock = new THREE.Clock();

      function afterDraw(cb: () => void) {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (!gl.fenceSync) {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      }

      const tick = () => {
        if (disposed) return;

        if (!isVisible) {
          frameId = requestAnimationFrame(tick);
          return;
        }

        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();

        // Smooth exponential damping for booth & camera choreography
        const desiredRotY = -0.34 + targetMouseX * 0.28 + Math.sin(elapsed * 0.35) * 0.08 + scrollRatio * 0.45;
        const desiredRotX = targetMouseY * 0.08 - scrollRatio * 0.1;

        boothGroup.rotation.y = THREE.MathUtils.damp(boothGroup.rotation.y, desiredRotY, 4.5, delta);
        boothGroup.rotation.x = THREE.MathUtils.damp(boothGroup.rotation.x, desiredRotX, 4.5, delta);

        // Camera gently zooms in on scroll as if stepping inside the booth
        const desiredCamZ = 6.2 - scrollRatio * 1.45;
        const desiredCamY = 1.38 - scrollRatio * 0.12;
        camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredCamZ, 4, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredCamY, 4, delta);
        camera.lookAt(0, 1.35, 0);

        // Gentle lantern swing & floating 3D photo strips
        lanternGroup.rotation.z = Math.sin(elapsed * 1.6) * 0.06;
        floatingStrips.forEach((item) => {
          item.mesh.position.y = item.baseY + Math.sin(elapsed * 1.15 + item.phase) * 0.12;
          item.mesh.rotation.y += delta * 0.14;
        });

        renderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      tick();

      cleanupFn = () => {
        cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        observer.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
        scene.traverse((obj: { geometry?: { dispose: () => void }; material?: { dispose: () => void } | Array<{ dispose: () => void }> }) => {
          if (obj.geometry) obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else if (obj.material) obj.material.dispose();
        });
        renderer.dispose();
      };
    };

    if (window.__THREE__) {
      initScene();
    } else {
      window.addEventListener('jannal:three-ready', initScene, { once: true });
      // Fallback timeout if CDN takes too long or fails offline
      const timer = window.setTimeout(() => {
        if (!window.__THREE__) setFallbackMode(true);
      }, 4500);
      return () => {
        disposed = true;
        window.clearTimeout(timer);
        window.removeEventListener('jannal:three-ready', initScene);
        cleanupFn?.();
      };
    }

    return () => {
      disposed = true;
      window.removeEventListener('jannal:three-ready', initScene);
      cleanupFn?.();
    };
  }, []);

  if (fallbackMode) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <div className="relative w-[290px] sm:w-[340px] rounded-t-[44px] rounded-b-2xl border border-[#BF740F]/45 bg-[#2A1012]/90 p-5 shadow-2xl">
          <img
            src="./images/booth-heritage-exterior.webp"
            alt="JANNAL heritage wooden photo booth exterior"
            className="h-[360px] w-full rounded-t-[28px] rounded-b-lg object-cover"
          />
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className={`h-full w-full ${className}`} aria-hidden="true" />;
}
