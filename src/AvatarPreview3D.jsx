import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { VRMLoaderPlugin, VRMUtils } from "@pixiv/three-vrm";

export default function AvatarPreview3D({ gender }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 1.0, 2.8);
    camera.lookAt(0, 0.9, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1.8);
    scene.add(hemiLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(2, 4, 3);
    scene.add(dirLight);

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("https://gstatic.com");
    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);
    loader.register((parser) => new VRMLoaderPlugin(parser));

    let mixer = null;
    let model = null;
    const clock = new THREE.Clock();
    const modelPath = gender === "female" ? "./avatar_a.vrm" : "./models/male_1.glb";

    loader.load(modelPath, (gltf) => {
      if (gltf.userData.vrm) { VRMUtils.rotateVRM0(gltf.userData.vrm); model = gltf.userData.vrm.scene; } else { model = gltf.scene; }
      // ضبط الحجم والموقع تلقائياً ليتناسب مع الإطار
      model.scale.set(1, 1, 1); model.position.set(0, 0, 0);

      scene.add(model);

      if (gltf.animations && gltf.animations.length > 0) {
        mixer = new THREE.AnimationMixer(model);
        mixer.clipAction(gltf.animations[0]).play();
      }
    });

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      if (mixer) mixer.update(delta);
      if (model) model.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.dispose();
    };
  }, [gender]);

  return <div ref={mountRef} style={{ width: "220px", height: "280px", borderRadius: "20px", background: "linear-gradient(180deg, #ede9fe 0%, #ddd6fe 100%)", overflow: "hidden" }} />;
}
