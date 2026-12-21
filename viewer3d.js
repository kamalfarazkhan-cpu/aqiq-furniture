/* AQIQ shared 3D viewer — used by the storefront and the dashboard.
   Supports the 3D formats a browser can reasonably open via Three.js:
   GLB, glTF, OBJ (+MTL/textures), STL, PLY, FBX, DAE (Collada), 3DS,
   USDZ, and .zip packages containing any of those (with textures).
   CAD/native formats (STEP, IGES, SKP, MAX, BLEND, RVT…) must be
   converted first — GLB is recommended. */
import * as THREE from "three";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.169/examples/jsm/controls/OrbitControls.js";

const CDN = "https://cdn.jsdelivr.net/npm/three@0.169/examples/jsm";
export const MODEL_FORMATS = ["glb", "gltf", "obj", "stl", "ply", "fbx", "dae", "3ds", "usdz", "zip"];
export const MODEL_ACCEPT = ".glb,.gltf,.obj,.mtl,.stl,.ply,.fbx,.dae,.3ds,.usdz,.zip,.png,.jpg,.jpeg,.webp";
export const formatFromName = (name = "") => {
  const ext = String(name).split("?")[0].split(".").pop().toLowerCase();
  return MODEL_FORMATS.includes(ext) ? ext : "";
};
const baseName = (p = "") => decodeURIComponent(String(p).split("?")[0].split("/").pop() || "").toLowerCase();
const ROOM_SHADES = {
  living: { wall: 0x2a241b, floor: 0x4a3a28, accent: 0xc9a35c },
  bedroom: { wall: 0x272219, floor: 0x453626, accent: 0xd8c49a },
  kitchen: { wall: 0x232620, floor: 0x3d3527, accent: 0xc9a35c },
  office: { wall: 0x20242a, floor: 0x3a3126, accent: 0xb08d4f },
  studio: { wall: 0x211d17, floor: 0x3d3222, accent: 0xc9a35c },
};
function disposeObject(o) {
  o?.traverse?.(n => {
    if (!n.isMesh && !n.isLine && !n.isPoints) return;
    n.geometry?.dispose?.();
    (Array.isArray(n.material) ? n.material : [n.material]).forEach(m => {
      if (!m) return;
      Object.values(m).forEach(v => { if (v?.isTexture) v.dispose(); });
      m.dispose?.();
    });
  });
}

async function loadModule(name) {
  return import(`${CDN}/loaders/${name}.js`);
}

/* Turn a source into { url, format, assetMap } where assetMap maps
   lower-cased file names to blob/remote URLs for MTL + textures.
   source: { url, format?, assets?: string[] } | { files: File[] } | { file: File } */
async function prepareSource(source, blobUrls) {
  const assetMap = new Map();
  const addBlob = (name, blob) => {
    const url = URL.createObjectURL(blob);
    blobUrls.push(url);
    assetMap.set(baseName(name), url);
    return url;
  };
  let mainUrl = null, mainFormat = "", mainName = "";

  const registerZip = async (arrayBuffer) => {
    const fflate = await import(`${CDN}/libs/fflate.module.js`);
    const entries = fflate.unzipSync(new Uint8Array(arrayBuffer));
    const names = Object.keys(entries).filter(n => !n.endsWith("/") && !n.startsWith("__MACOSX/"));
    if (!names.length) throw new Error("empty-zip");
    for (const name of names) {
      const ext = name.split(".").pop().toLowerCase();
      const type = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif" }[ext] || "application/octet-stream";
      addBlob(name, new Blob([entries[name]], { type }));
    }
    const priority = ["glb", "gltf", "obj", "fbx", "dae", "3ds", "stl", "ply", "usdz"];
    const main = names
      .filter(n => priority.includes(formatFromName(n)))
      .sort((a, b) => priority.indexOf(formatFromName(a)) - priority.indexOf(formatFromName(b)))[0];
    if (!main) throw new Error("no-model-in-zip");
    mainName = main;
    mainFormat = formatFromName(main);
    mainUrl = assetMap.get(baseName(main));
  };

  if (source.files?.length || source.file) {
    const files = source.files?.length ? [...source.files] : [source.file];
    for (const f of files) assetMap.set(baseName(f.name), addBlob(f.name, f));
    const zip = files.find(f => formatFromName(f.name) === "zip");
    if (zip && files.length === 1) {
      await registerZip(await zip.arrayBuffer());
    } else {
      const main = files.find(f => MODEL_FORMATS.includes(formatFromName(f.name)) && formatFromName(f.name) !== "zip");
      if (!main) throw new Error("unsupported-format");
      mainName = main.name;
      mainFormat = formatFromName(main.name);
      mainUrl = assetMap.get(baseName(main.name));
    }
  } else if (source.url) {
    mainFormat = (source.format || formatFromName(source.url)).toLowerCase();
    mainName = baseName(source.url);
    for (const asset of source.assets || []) {
      if (typeof asset === "string" && asset) assetMap.set(baseName(asset), asset);
    }
    if (mainFormat === "zip") {
      const res = await fetch(source.url);
      if (!res.ok) throw new Error("fetch-failed");
      await registerZip(await res.arrayBuffer());
    } else {
      mainUrl = source.url;
      assetMap.set(mainName, source.url);
    }
  }
  if (!mainUrl || !mainFormat) throw new Error("unsupported-format");
  return { url: mainUrl, format: mainFormat, name: mainName, assetMap };
}

function managerFor(assetMap, onProgress) {
  const manager = new THREE.LoadingManager();
  manager.setURLModifier(url => {
    const key = baseName(url);
    return assetMap.get(key) || url;
  });
  if (onProgress) {
    manager.onProgress = (url, loaded, total) => {
      if (total > 0) onProgress(Math.min(100, Math.round(loaded / total * 100)));
    };
  }
  return manager;
}

const loadAsync = (loader, url, onProgress) => new Promise((resolve, reject) => {
  loader.load(url, resolve, xhr => {
    if (onProgress && xhr.total > 0) onProgress(Math.min(100, Math.round(xhr.loaded / xhr.total * 100)));
  }, reject);
});

async function loadModelObject(prepared, onProgress) {
  const { url, format, assetMap } = prepared;
  const manager = managerFor(assetMap, onProgress);
  switch (format) {
    case "glb":
    case "gltf": {
      const { GLTFLoader } = await loadModule("GLTFLoader");
      const gltf = await loadAsync(new GLTFLoader(manager), url, onProgress);
      return gltf.scene;
    }
    case "obj": {
      const [{ OBJLoader }, { MTLLoader }] = await Promise.all([loadModule("OBJLoader"), loadModule("MTLLoader")]);
      const loader = new OBJLoader(manager);
      const mtlUrl = [...assetMap.entries()].find(([name]) => name.endsWith(".mtl"))?.[1];
      if (mtlUrl) {
        try {
          const materials = await loadAsync(new MTLLoader(manager), mtlUrl);
          materials.preload();
          loader.setMaterials(materials);
        } catch { /* preview without materials */ }
      }
      return loadAsync(loader, url, onProgress);
    }
    case "stl": {
      const { STLLoader } = await loadModule("STLLoader");
      const geometry = await loadAsync(new STLLoader(manager), url, onProgress);
      geometry.computeVertexNormals();
      return new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0xc9a35c, roughness: 0.55, metalness: 0.15 }));
    }
    case "ply": {
      const { PLYLoader } = await loadModule("PLYLoader");
      const geometry = await loadAsync(new PLYLoader(manager), url, onProgress);
      geometry.computeVertexNormals();
      const hasColor = Boolean(geometry.getAttribute?.("color"));
      return new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
        color: hasColor ? 0xffffff : 0xb7a582, vertexColors: hasColor, roughness: 0.7, metalness: 0.05,
      }));
    }
    case "fbx": {
      const { FBXLoader } = await loadModule("FBXLoader");
      return loadAsync(new FBXLoader(manager), url, onProgress);
    }
    case "dae": {
      const { ColladaLoader } = await loadModule("ColladaLoader");
      const result = await loadAsync(new ColladaLoader(manager), url, onProgress);
      return result.scene;
    }
    case "3ds": {
      const { TDSLoader } = await loadModule("TDSLoader");
      return loadAsync(new TDSLoader(manager), url, onProgress);
    }
    case "usdz": {
      const { USDZLoader } = await loadModule("USDZLoader");
      return loadAsync(new USDZLoader(manager), url, onProgress);
    }
    default:
      throw new Error("unsupported-format");
  }
}

function normalizeModel(model) {
  const bounds = new THREE.Box3().setFromObject(model);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  const scale = 3.1 / maxDim;
  model.scale.setScalar(scale);
  model.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
  model.traverse(n => {
    if (!n.isMesh) return;
    n.castShadow = true;
    n.receiveShadow = true;
    const mats = Array.isArray(n.material) ? n.material : [n.material];
    mats.forEach((m, i) => {
      if (!m || m.isMeshBasicMaterial) {
        const replacement = new THREE.MeshStandardMaterial({
          color: m?.color ? m.color.clone() : new THREE.Color(0xb7a582),
          map: m?.map || null, roughness: 0.75, metalness: 0.05,
        });
        if (Array.isArray(n.material)) n.material[i] = replacement; else n.material = replacement;
      }
    });
  });
  const wrap = new THREE.Group();
  wrap.add(model);
  wrap.userData.height = size.y * scale;
  return wrap;
}

/* Create a viewer inside `host`. Options: room, onProgress(pct|null),
   onError(err), onLoad(format). Returns controls or null if WebGL fails. */
export function createModelViewer(host, options = {}) {
  if (!host) return null;
  host.classList.add("viewer3d-host");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true });
  } catch {
    options.onError?.(new Error("webgl"));
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  host.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.05, 200);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 1.2;
  controls.maxDistance = 30;
  controls.maxPolarAngle = Math.PI * 0.55;
  controls.autoRotateSpeed = 2.2;
  controls.enablePan = true;

  const state = {
    disposed: false, room: options.room || "living", model: null, roomModel: null,
    blobUrls: [], loadToken: 0, wireframe: false,
  };

  function shades() {
    const base = ROOM_SHADES[state.room] || ROOM_SHADES.living;
    const light = document.documentElement.dataset.theme === "light";
    return light
      ? { wall: 0xece1cb, floor: 0xcdbb97, accent: base.accent, rug: 0xd9c9a8 }
      : { ...base, rug: 0x3a3122 };
  }
  function buildRoom() {
    [...scene.children].forEach(c => { if (c !== state.model && c !== state.roomModel) { disposeObject(c); scene.remove(c); } });
    const shade = shades();
    scene.background = new THREE.Color(shade.wall);
    scene.add(new THREE.HemisphereLight(0xfff2dd, 0x55452e, 2.1));
    const sun = new THREE.DirectionalLight(0xffe2b0, 2.6);
    sun.position.set(-3.5, 6.5, 4.5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -5; sun.shadow.camera.right = 5;
    sun.shadow.camera.top = 5; sun.shadow.camera.bottom = -5;
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xffffff, 0.7);
    fill.position.set(4, 3, -3);
    scene.add(fill);
    const gold = new THREE.PointLight(shade.accent, 16, 15);
    gold.position.set(3.4, 3.2, 2.8);
    scene.add(gold);
    const std = (color, roughness = 0.92) => new THREE.MeshStandardMaterial({ color, roughness });
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), std(shade.wall, 0.96));
    wall.position.set(0, 3.5, -3.1); wall.receiveShadow = true; scene.add(wall);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), std(shade.floor, 0.9));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 1.2); floor.receiveShadow = true; scene.add(floor);
    const rug = new THREE.Mesh(new THREE.CircleGeometry(2.3, 48), std(shade.rug, 0.98));
    rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.02, 0.2); rug.receiveShadow = true; scene.add(rug);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.3, 0.025, 10, 80),
      new THREE.MeshStandardMaterial({ color: shade.accent, metalness: 0.75, roughness: 0.3 }));
    ring.rotation.x = Math.PI / 2; ring.position.set(0, 0.035, 0.2); scene.add(ring);
    if (state.roomModel) {
      // A real uploaded room replaces the built-in shell.
      wall.visible = floor.visible = rug.visible = ring.visible = false;
      if (!scene.children.includes(state.roomModel)) scene.add(state.roomModel);
    }
    if (state.model && !scene.children.includes(state.model)) scene.add(state.model);
  }
  function frameCamera() {
    const height = state.model?.userData.height || 1.6;
    const targetY = Math.max(0.55, height * 0.48);
    camera.position.set(3.4, Math.max(2.1, height * 0.85), 5.6);
    controls.target.set(0, targetY, 0);
    controls.update();
  }
  buildRoom();
  frameCamera();

  const resize = () => {
    if (state.disposed) return;
    const r = host.getBoundingClientRect();
    if (!r.width || !r.height) return;
    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();
    renderer.setSize(r.width, r.height, false);
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();
  let frame = 0;
  const animate = () => {
    if (state.disposed) return;
    frame = requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  };
  animate();

  const applyWireframe = () => {
    state.model?.traverse(n => {
      if (!n.isMesh) return;
      (Array.isArray(n.material) ? n.material : [n.material]).forEach(m => { if (m) m.wireframe = state.wireframe; });
    });
  };

  return {
    async load(source) {
      const token = ++state.loadToken;
      let finished = false;
      options.onProgress?.(0);
      try {
        const prepared = await prepareSource(source, state.blobUrls);
        const object = await loadModelObject(prepared, pct => {
          if (!finished && token === state.loadToken) options.onProgress?.(pct);
        });
        if (state.disposed || token !== state.loadToken) { disposeObject(object); return false; }
        if (state.model) { scene.remove(state.model); disposeObject(state.model); }
        state.model = normalizeModel(object);
        scene.add(state.model);
        applyWireframe();
        frameCamera();
        finished = true;
        options.onProgress?.(null);
        options.onLoad?.(prepared.format);
        return true;
      } catch (error) {
        finished = true;
        if (token === state.loadToken) {
          options.onProgress?.(null);
          options.onError?.(error);
        }
        return false;
      }
    },
    async loadRoom(source) {
      try {
        const prepared = await prepareSource(source, state.blobUrls);
        const object = await loadModelObject(prepared);
        if (state.disposed) { disposeObject(object); return false; }
        if (state.roomModel) { scene.remove(state.roomModel); disposeObject(state.roomModel); }
        const bounds = new THREE.Box3().setFromObject(object);
        const size = bounds.getSize(new THREE.Vector3());
        const center = bounds.getCenter(new THREE.Vector3());
        const scale = 9 / Math.max(size.x, size.z, 0.001);
        object.scale.setScalar(scale);
        object.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale - 0.4);
        object.traverse(n => { if (n.isMesh) n.receiveShadow = true; });
        state.roomModel = object;
        buildRoom();
        return true;
      } catch { return false; }
    },
    setRoom(room) {
      state.room = ROOM_SHADES[room] ? room : "living";
      buildRoom();
    },
    refreshTheme() { buildRoom(); },
    setAutoRotate(on) { controls.autoRotate = Boolean(on); },
    resetView() { frameCamera(); },
    setWireframe(on) { state.wireframe = Boolean(on); applyWireframe(); return state.wireframe; },
    fullscreen() {
      if (document.fullscreenElement) document.exitFullscreen?.();
      else host.requestFullscreen?.();
    },
    resize,
    dispose() {
      state.disposed = true;
      state.loadToken++;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      controls.dispose();
      [...scene.children].forEach(disposeObject);
      state.blobUrls.forEach(u => URL.revokeObjectURL(u));
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
