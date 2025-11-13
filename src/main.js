import "./style.css";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { VRButton } from "three/addons/webxr/VRButton.js";

let camera,
  scene,
  renderer,
  ball1,
  ball2,
  ball3,
  button1,
  button2,
  button3,
  eye_left,
  eye_right,
  carrot,
  arm_start_left,
  arm_start_right,
  arm_mid_left,
  arm_mid_right,
  finger,
  controls;

init();

function init() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );

  renderer = new THREE.WebGLRenderer();
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);
  document.body.appendChild(VRButton.createButton(renderer));
  renderer.xr.enabled = true;
  controls = new OrbitControls(camera, renderer.domElement);
  controls.listenToKeyEvents(window);

  const geometry = new THREE.SphereGeometry(3);
  const geometry2 = new THREE.SphereGeometry(2.25);
  const geometry3 = new THREE.SphereGeometry(1.5);
  const buttong = new THREE.SphereGeometry(0.25);
  const eyeg = new THREE.SphereGeometry(0.3);
  const carrotg = new THREE.CylinderGeometry(0.01, 0.2, 1.25, 12, 14);
  const arm_startg = new THREE.CylinderGeometry(0.1, 0.18, 3, 7, 14);
  const material = new THREE.MeshPhongMaterial({ color: "white" });
  const material_black = new THREE.MeshPhongMaterial({ color: "black" });
  const material_orange = new THREE.MeshPhongMaterial({ color: "orange" });
  const material_brown = new THREE.MeshPhongMaterial({ color: "#403010" });
  ball1 = new THREE.Mesh(geometry, material);
  ball2 = new THREE.Mesh(geometry2, material);
  ball3 = new THREE.Mesh(geometry3, material);
  button1 = new THREE.Mesh(buttong, material_black);
  button2 = new THREE.Mesh(buttong, material_black);
  button3 = new THREE.Mesh(buttong, material_black);
  carrot = new THREE.Mesh(carrotg, material_orange);
  eye_left = new THREE.Mesh(eyeg, material_black);
  eye_right = new THREE.Mesh(eyeg, material_black);
  arm_start_left = new THREE.Mesh(arm_startg, material_brown);
  arm_start_right = new THREE.Mesh(arm_startg, material_brown);
  arm_mid_left = new THREE.Mesh(arm_startg, material_brown);
  arm_mid_right = new THREE.Mesh(arm_startg, material_brown);
  ball3.position.set(0, 6.85, 1);
  ball2.position.set(0, 4, 1);
  ball1.position.set(0, 0, 1);
  button1.position.set(2.1, 4, 1);
  button2.position.set(1.9, 4.9, 1);
  button3.position.set(1.9, 3.1, 1);
  eye_left.position.set(1, 7, 0.25);
  eye_right.position.set(1, 7, 1.75);
  carrot.position.set(2, 6.85, 1);
  carrot.rotation.z = -1.5;
  arm_start_left.position.set(0, 5, -2);
  arm_start_left.rotation.x = -1;
  arm_start_right.position.set(0, 5, 4);
  arm_start_right.rotation.x = 1;
  arm_mid_left.position.set(1.15, 6.45, -3.15);
  arm_mid_left.rotation.x = 0;
  arm_mid_left.rotation.z = -1;
  arm_mid_right.position.set(1.2, 6.55, 5.3);
  arm_mid_right.rotation.x = 0;
  arm_mid_right.rotation.z = -1;

  scene.add(
    ball1,
    ball2,
    ball3,
    button1,
    button2,
    button3,
    eye_left,
    eye_right,
    carrot,
    arm_start_left,
    arm_start_right,
    arm_mid_left,
    arm_mid_right
  );

  const directionalLight = new THREE.DirectionalLight("blue", 1.4);
  scene.add(directionalLight);
  const light = new THREE.AmbientLight(0x404040, 12); // soft white light
  scene.add(light);

  camera.position.set(5, 5, 10);
  controls.update();

  const axehelper = new THREE.AxesHelper(5);
  scene.add(axehelper);

  function animate() {
    controls.update();
    renderer.render(scene, camera);
  }
  renderer.setAnimationLoop(animate);

  window.addEventListener("resize", resize, false);

  function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
}
