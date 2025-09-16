import {GLTFLoader} from "./libs/GLTFLoader.js"
const THREE = window.MINDAR.IMAGE.THREE;

document.addEventListener('DOMContentLoaded', () => {
	const start = async() => {
		const mindarThree = new window.MINDAR.IMAGE.MindARThree({
			container: document.body,
			imageTargetSrc: './abc.mind',
		});
		
		const {renderer, scene, camera} = mindarThree;
		
		const light = new THREE.HemisphereLight(0xffffbb, 0x080820, 1);
		scene.add(light);
		
		const anchor = mindarThree.addAnchor(0);
		const loader = new GLTFLoader();
		loader.load("./airplane/scene.gltf", (gltf) => {
			gltf.scene.scale.set(0.5, 0.5, 0.5);
			anchor.group.add(gltf.scene);
		});
		
		await mindarThree.start();		
		
		renderer.setAnimationLoop(() => {
			renderer.render(scene, camera);
		});
	}
	start();
	
});