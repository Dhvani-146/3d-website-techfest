// THREE JS SCENE

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

const renderer = new THREE.WebGLRenderer({
antialias:true,
alpha:true
});

renderer.setSize(window.innerWidth,window.innerHeight);

document
.getElementById("canvas-container")
.appendChild(renderer.domElement);

// CUBE

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshStandardMaterial({
color:0x00ffff
});

const cube = new THREE.Mesh(
geometry,
material
);

scene.add(cube);

// LIGHT

const light = new THREE.PointLight(
0xffffff,
2
);

light.position.set(5,5,5);

scene.add(light);

camera.position.z = 3;

// ANIMATION

function animate(){
requestAnimationFrame(animate);

cube.rotation.x += 0.01;
cube.rotation.y += 0.01;

renderer.render(scene,camera);
}

animate();

// SCROLL EFFECT

window.addEventListener("scroll",()=>{

const scrollY = window.scrollY;

cube.rotation.x = scrollY * 0.005;
cube.rotation.y = scrollY * 0.005;

});

// RESPONSIVE

window.addEventListener(
'resize',
()=>{
camera.aspect=
window.innerWidth/
window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(
window.innerWidth,
window.innerHeight
);
}
);

// COUNTDOWN

const targetDate =
new Date("Dec 31, 2026 00:00:00");

setInterval(()=>{

const now = new Date();

const diff =
targetDate - now;

const days =
Math.floor(
diff/(1000*60*60*24)
);

const hours =
Math.floor(
(diff%(1000*60*60*24))
/
(1000*60*60)
);

const mins =
Math.floor(
(diff%(1000*60*60))
/
(1000*60)
);

const secs =
Math.floor(
(diff%(1000*60))
/
1000
);

document.getElementById(
"timer"
).innerHTML=
`${days}d ${hours}h ${mins}m ${secs}s`;

},1000);