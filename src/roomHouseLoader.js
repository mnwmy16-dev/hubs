import * as THREE from "three";

const ROOM_MODELS = {
  party_villa: "/houses/luxury_villa.glb",
  "party_villa.glb": "/houses/luxury_villa.glb",
  villa: "/houses/luxury_villa.glb",
};

export async function loadCustomRoomHouse(scene, loader, roomType, groundRef, playerRef) {
  if (!scene || !loader) return false;
  const key = String(roomType || "").trim();
  const modelUrl = ROOM_MODELS[key] || (/villa|فيلا/i.test(key) ? "/houses/luxury_villa.glb" : null);

  const prev = scene.getObjectByName("__custom_house");
  if (prev) scene.remove(prev);

  if (!modelUrl) return false;

  try {
    const check = await fetch(modelUrl, { method: "HEAD" });
    if (!check.ok) return false;
  } catch {
    return false;
  }

  scene.traverse((obj) => {
    if (obj.userData?.isDefaultIsland) obj.visible = false;
  });

  if (!scene.getObjectByName("__room_sun")) {
    const sun = new THREE.DirectionalLight(0xffffff, 1.8);
    sun.name = "__room_sun";
    sun.position.set(30, 60, 40);
    scene.add(sun);
    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x334155, 1.1));
  }

  return new Promise((resolve) => {
    loader.load(
      modelUrl,
      (gltf) => {
        const house = gltf.scene;
        house.name = "__custom_house";

        const rawBox = new THREE.Box3().setFromObject(house);
        const rawSize = rawBox.getSize(new THREE.Vector3());
        const maxDim = Math.max(rawSize.x, rawSize.z) || 1;
        const targetSpan = 45;
        const scale = targetSpan / maxDim;
        house.scale.setScalar(scale);
        house.updateMatrixWorld(true);

        const scaledBox = new THREE.Box3().setFromObject(house);
        const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
        house.position.set(-scaledCenter.x, -scaledBox.min.y, -scaledCenter.z);
        house.updateMatrixWorld(true);

        const colliders = [];
        house.traverse((c) => {
          if (!c.isMesh) return;
          c.castShadow = true;
          c.receiveShadow = true;
          if (c.material) {
            c.material.side = THREE.DoubleSide;
          }
          colliders.push(c);
        });

        scene.add(house);
        if (groundRef) groundRef.current = colliders;

        const ray = new THREE.Raycaster(new THREE.Vector3(0, 100, 0), new THREE.Vector3(0, -1, 0));
        const hits = ray.intersectObjects(colliders, true);
        const spawnY = hits.length > 0 ? hits[0].point.y + 0.5 : 1.0;

        if (playerRef?.current) {
          playerRef.current.position.set(0, spawnY, 0);
        }
        resolve(true);
      },
      undefined,
      () => resolve(false)
    );
  });
}
