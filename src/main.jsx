import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { VRMLoaderPlugin, VRMUtils } from "@pixiv/three-vrm";

window.__preloadedAvatars = {};
window.__avatarPromises = {};
window.__loadCachedAvatar = (gender) => {
  if (window.__preloadedAvatars[gender]) return Promise.resolve(window.__preloadedAvatars[gender]);
  if (window.__avatarPromises[gender]) return window.__avatarPromises[gender];
  const draco = new DRACOLoader();
  draco.setDecoderPath("./draco/");
  const loader = new GLTFLoader();
  loader.setDRACOLoader(draco);
  loader.register((parser) => new VRMLoaderPlugin(parser));
  const url = gender === "female" ? "./avatar_a.vrm" : (gender === "female_1" ? "./avatar_d.vrm" : (gender === "male_1" ? "./models/male_1.glb" : "./avatar_c.vrm"));
  window.__avatarPromises[gender] = new Promise((resolve) => {
    loader.load(url, (gltf) => {
      if (gltf.userData.vrm) VRMUtils.rotateVRM0(gltf.userData.vrm);
      const sceneObj = gltf.userData.vrm ? gltf.userData.vrm.scene : gltf.scene;
      const box = new THREE.Box3().setFromObject(sceneObj);
      const sz = box.getSize(new THREE.Vector3());
      const sc = 1.78 / (sz.y || 1.78);
      sceneObj.scale.setScalar(sc);
      const sb = new THREE.Box3().setFromObject(sceneObj);
      sceneObj.position.y = -sb.min.y;
      const entry = { vrm: gltf.userData.vrm || null, scene: sceneObj };
      window.__preloadedAvatars[gender] = entry;
      resolve(entry);
    });
  });
  return window.__avatarPromises[gender];
};
window.__loadCachedAvatar("female");
window.__loadCachedAvatar("female_1");
window.__loadCachedAvatar("male");
window.__loadCachedAvatar("male_1");

import React from "react"; import { createRoot } from "react-dom/client"; import VelouraApp from "./VelouraApp"; createRoot(document.getElementById("root")).render(<VelouraApp />);
