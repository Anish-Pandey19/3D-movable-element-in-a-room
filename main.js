// Basic Three.js virtual room with a movable cube
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdddddd);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Room (floor and walls)
const floorGeometry = new THREE.BoxGeometry(20, 0.5, 20);
const floorMaterial = new THREE.MeshStandardMaterial({ color: 0x888888 });
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.position.y = -0.25;
scene.add(floor);

const wallMaterial = new THREE.MeshStandardMaterial({ color: 0xbbbbbb, side: THREE.DoubleSide });
const wallThickness = 0.5, wallHeight = 5, roomSize = 20;

// Back wall
const backWall = new THREE.Mesh(new THREE.BoxGeometry(roomSize, wallHeight, wallThickness), wallMaterial);
backWall.position.set(0, wallHeight/2, -roomSize/2);
scene.add(backWall);
// Front wall
const frontWall = new THREE.Mesh(new THREE.BoxGeometry(roomSize, wallHeight, wallThickness), wallMaterial);
frontWall.position.set(0, wallHeight/2, roomSize/2);
scene.add(frontWall);
// Left wall
const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wallThickness, wallHeight, roomSize), wallMaterial);
leftWall.position.set(-roomSize/2, wallHeight/2, 0);
scene.add(leftWall);
// Right wall
const rightWall = new THREE.Mesh(new THREE.BoxGeometry(wallThickness, wallHeight, roomSize), wallMaterial);
rightWall.position.set(roomSize/2, wallHeight/2, 0);
scene.add(rightWall);

// Cube
const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
const cubeMaterial = new THREE.MeshStandardMaterial({ color: 0x00aaff });
const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
cube.position.y = 0.5;
scene.add(cube);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);
const dirLight = new THREE.DirectionalLight(0xffffff, 0.6);
dirLight.position.set(10, 20, 10);
scene.add(dirLight);

// Camera position
camera.position.set(0, 10, 15);
camera.lookAt(0, 0, 0);

// Movement controls
const moveSpeed = 0.2;
const keys = {};
window.addEventListener('keydown', (e) => { keys[e.key.toLowerCase()] = true; });
window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });

function animate() {
  requestAnimationFrame(animate);
  // Move cube with WASD or arrow keys
  if (keys['w'] || keys['arrowup']) cube.position.z -= moveSpeed;
  if (keys['s'] || keys['arrowdown']) cube.position.z += moveSpeed;
  if (keys['a'] || keys['arrowleft']) cube.position.x -= moveSpeed;
  if (keys['d'] || keys['arrowright']) cube.position.x += moveSpeed;
  // Clamp cube inside room
  cube.position.x = Math.max(-roomSize/2+0.5, Math.min(roomSize/2-0.5, cube.position.x));
  cube.position.z = Math.max(-roomSize/2+0.5, Math.min(roomSize/2-0.5, cube.position.z));
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
