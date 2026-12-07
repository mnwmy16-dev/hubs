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
  const URL_MAP = {
    male_0: "/avatar_c.vrm", male_1: "/avatars/AvatarSample_C.vrm", male_2: "/avatars/Sakurada_Fumiriya.vrm", male_3: "/avatars/HairSample_Male.vrm", male_4: "/avatars/Avatar_Orion.vrm", male_5: "/avatars/masc_vroid.vrm",
    female_0: "/avatar_a.vrm", female_1: "/avatar_d.vrm", female_2: "/avatars/AvatarSample_A.vrm", female_3: "/avatars/AvatarSample_B.vrm", female_4: "/avatars/Darkness_Shibu.vrm", female_5: "/avatars/HairSample_Female.vrm", female_6: "/avatars/Sendagaya_Shibu.vrm", female_7: "/avatars/Sendagaya_Shino.vrm", female_8: "/avatars/Victoria_Rubin.vrm", female_9: "/avatars/Vita.vrm", female_10: "/avatars/Vivi.vrm", female_11: "/avatars/fem_vroid.vrm"
  };
  const url = URL_MAP[gender] || (gender.startsWith("female") ? "/avatar_a.vrm" : "/avatar_c.vrm");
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
