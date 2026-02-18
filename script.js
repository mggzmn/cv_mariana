import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

/**
 * Configuration
 */
const CONFIG = {
    models: {
        hero: {
            path: './img/Meshy_AI_enviroment_0218200014_texture.glb',
            container: 'model-hero',
            scale: 2.5,
            rotation: { x: 0, y: 0, z: 0 }
        },
        summary: {
            path: './img/Meshy_AI_Cheerful_Star_0218153153_texture.glb',
            container: 'model-summary',
            scale: 1.5,
            rotation: { x: 0, y: 0, z: 0 }
        },
        experience: {
            path: './img/Meshy_AI_full_body_3D_cartoon__0218155609_texture.glb',
            container: 'model-experience',
            scale: 2,
            rotation: { x: 0, y: 0, z: 0 }
        },
        education: {
            path: './img/Meshy_AI_Confetti_Book_Burst_0218154521_texture.glb',
            container: 'model-education',
            scale: 1.5,
            rotation: { x: 0, y: 0, z: 0 }
        },
        skills: {
            path: './img/Meshy_AI_Pastel_Star_Wish_Wand_0218155657_texture.glb',
            container: 'model-skills',
            scale: 1.5,
            rotation: { x: 0, y: 0, z: 0 }
        },
        contact: {
            path: './img/Meshy_AI_Kawaii_Heart_Envelope_0218160313_texture.glb',
            container: 'model-contact',
            scale: 1.5,
            rotation: { x: 0, y: 0, z: 0 }
        }
    }
};

/**
 * Model Viewer Class
 */
class ModelViewer {
    constructor(config) {
        this.config = config;
        this.container = document.getElementById(config.container);
        
        if (!this.container) {
            console.error(`❌ Container ${config.container} not found`);
            return;
        }

        console.log(`🎬 Initializing viewer for: ${config.container}`);
        console.log(`   Container size: ${this.container.clientWidth}x${this.container.clientHeight}`);

        this.init();
        this.loadModel();
        this.setupEventListeners();
        this.animate();
    }

    init() {
        // Scene
        this.scene = new THREE.Scene();

        // Camera
        const aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 100);
        this.camera.position.set(0, 0, 5);

        console.log(`   Camera initial position: ${this.camera.position.z}`);

        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.setClearColor(0x000000, 0);
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;
        this.container.appendChild(this.renderer.domElement);

        console.log(`   Renderer size: ${this.renderer.domElement.width}x${this.renderer.domElement.height}`);

        // Lights - Enhanced lighting setup
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        this.scene.add(ambientLight);

        // Main directional light (key light)
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
        directionalLight.position.set(5, 5, 5);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 50;
        this.scene.add(directionalLight);

        // Fill light (purple accent)
        const fillLight = new THREE.DirectionalLight(0x8b5cf6, 0.8);
        fillLight.position.set(-5, 3, -5);
        this.scene.add(fillLight);

        // Rim light (back light for depth)
        const rimLight = new THREE.DirectionalLight(0xa78bfa, 0.6);
        rimLight.position.set(0, -3, -5);
        this.scene.add(rimLight);

        // Point lights for extra glow
        const pointLight1 = new THREE.PointLight(0xc4b5fd, 0.5, 20);
        pointLight1.position.set(3, 2, 3);
        this.scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(0x8b5cf6, 0.5, 20);
        pointLight2.position.set(-3, 2, -3);
        this.scene.add(pointLight2);

        // Hemisphere light for better ambient
        const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x8b5cf6, 0.5);
        this.scene.add(hemisphereLight);

        // Interaction state
        this.isDragging = false;
        this.previousMousePosition = { x: 0, y: 0 };
        this.rotation = { x: 0, y: 0 };
        this.targetRotation = { x: 0, y: 0 };
        this.autoRotate = true;
    }

    loadModel() {
        const loader = new GLTFLoader();
        
        // Optional: Setup Draco loader for compressed models
        const dracoLoader = new DRACOLoader();
        dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
        loader.setDRACOLoader(dracoLoader);

        console.log(`📦 Loading model: ${this.config.container}...`);
        
        loader.load(
            this.config.path,
            (gltf) => {
                console.log(`✓ Model loaded successfully: ${this.config.container}`);
                this.model = gltf.scene;
                
                // Calculate bounding box
                const box = new THREE.Box3().setFromObject(this.model);
                const size = box.getSize(new THREE.Vector3());
                const center = box.getCenter(new THREE.Vector3());
                
                // Center model
                this.model.position.sub(center);
                
                // Apply scale
                this.model.scale.setScalar(this.config.scale);
                
                // Apply initial rotation
                this.model.rotation.set(
                    this.config.rotation.x,
                    this.config.rotation.y,
                    this.config.rotation.z
                );

                // Auto-adjust camera based on model size (only for non-hero models)
                if (this.config.container !== 'model-hero') {
                    const maxDim = Math.max(size.x, size.y, size.z);
                    const fov = this.camera.fov * (Math.PI / 180);
                    let cameraZ = Math.abs(maxDim / 2 / Math.tan(fov / 2));
                    cameraZ *= 1.5; // Add some padding
                    this.camera.position.z = cameraZ;
                }

                // Enable shadows and enhance materials
                this.model.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;
                        
                        // Enhance material properties for better lighting
                        if (child.material) {
                            // Ensure proper color space
                            if (child.material.map) {
                                child.material.map.colorSpace = THREE.SRGBColorSpace;
                            }
                            
                            // Adjust material properties for better lighting response
                            if (child.material.isMeshStandardMaterial || child.material.isMeshPhysicalMaterial) {
                                child.material.needsUpdate = true;
                                
                                // Slightly increase metalness and adjust roughness for better light reflection
                                if (child.material.metalness !== undefined) {
                                    child.material.metalness = Math.min(child.material.metalness * 1.2, 1);
                                }
                                if (child.material.roughness !== undefined) {
                                    child.material.roughness = Math.max(child.material.roughness * 0.8, 0.1);
                                }
                            }
                        }
                    }
                });

                this.scene.add(this.model);
                console.log(`🎨 Model added to scene: ${this.config.container}`);
                console.log(`   Size: ${size.x.toFixed(2)} x ${size.y.toFixed(2)} x ${size.z.toFixed(2)}`);
                console.log(`   Scale: ${this.config.scale}`);
                console.log(`   Camera Z: ${this.camera.position.z.toFixed(2)}`);
            },
            (progress) => {
                const percent = (progress.loaded / progress.total * 100).toFixed(0);
                console.log(`Loading ${this.config.container}: ${percent}%`);
            },
            (error) => {
                console.error(`✗ Error loading ${this.config.container}:`, error);
            }
        );
    }

    setupEventListeners() {
        // Mouse events
        this.renderer.domElement.addEventListener('mousedown', this.onMouseDown.bind(this));
        this.renderer.domElement.addEventListener('mousemove', this.onMouseMove.bind(this));
        this.renderer.domElement.addEventListener('mouseup', this.onMouseUp.bind(this));
        this.renderer.domElement.addEventListener('mouseleave', this.onMouseUp.bind(this));

        // Touch events
        this.renderer.domElement.addEventListener('touchstart', this.onTouchStart.bind(this));
        this.renderer.domElement.addEventListener('touchmove', this.onTouchMove.bind(this));
        this.renderer.domElement.addEventListener('touchend', this.onTouchEnd.bind(this));

        // Wheel event for zoom
        this.renderer.domElement.addEventListener('wheel', this.onWheel.bind(this));

        // Resize
        window.addEventListener('resize', this.onResize.bind(this));
    }

    onMouseDown(event) {
        this.isDragging = true;
        this.autoRotate = false;
        this.previousMousePosition = {
            x: event.clientX,
            y: event.clientY
        };
        this.renderer.domElement.style.cursor = 'grabbing';
    }

    onMouseMove(event) {
        if (!this.isDragging) {
            this.renderer.domElement.style.cursor = 'grab';
            return;
        }

        const deltaX = event.clientX - this.previousMousePosition.x;
        const deltaY = event.clientY - this.previousMousePosition.y;

        this.targetRotation.y += deltaX * 0.01;
        this.targetRotation.x += deltaY * 0.01;

        // Clamp X rotation
        this.targetRotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.targetRotation.x));

        this.previousMousePosition = {
            x: event.clientX,
            y: event.clientY
        };
    }

    onMouseUp() {
        this.isDragging = false;
        this.renderer.domElement.style.cursor = 'grab';
        
        // Resume auto-rotate after 2 seconds of inactivity
        setTimeout(() => {
            if (!this.isDragging) {
                this.autoRotate = true;
            }
        }, 2000);
    }

    onTouchStart(event) {
        if (event.touches.length === 1) {
            this.isDragging = true;
            this.autoRotate = false;
            this.previousMousePosition = {
                x: event.touches[0].clientX,
                y: event.touches[0].clientY
            };
        }
    }

    onTouchMove(event) {
        if (!this.isDragging || event.touches.length !== 1) return;

        event.preventDefault();

        const deltaX = event.touches[0].clientX - this.previousMousePosition.x;
        const deltaY = event.touches[0].clientY - this.previousMousePosition.y;

        this.targetRotation.y += deltaX * 0.01;
        this.targetRotation.x += deltaY * 0.01;

        this.targetRotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.targetRotation.x));

        this.previousMousePosition = {
            x: event.touches[0].clientX,
            y: event.touches[0].clientY
        };
    }

    onTouchEnd() {
        this.isDragging = false;
        
        setTimeout(() => {
            if (!this.isDragging) {
                this.autoRotate = true;
            }
        }, 2000);
    }

    onWheel(event) {
        event.preventDefault();
        
        const zoomSpeed = 0.001;
        this.camera.position.z += event.deltaY * zoomSpeed;
        
        // Clamp zoom
        this.camera.position.z = Math.max(2, Math.min(10, this.camera.position.z));
    }

    onResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));

        // Rotate test cube if exists
        if (this.testCube) {
            this.testCube.rotation.x += 0.01;
            this.testCube.rotation.y += 0.01;
        }

        if (this.model) {
            // Smooth rotation interpolation
            this.rotation.x += (this.targetRotation.x - this.rotation.x) * 0.1;
            this.rotation.y += (this.targetRotation.y - this.rotation.y) * 0.1;

            // Auto-rotate when not interacting
            if (this.autoRotate) {
                this.targetRotation.y += 0.005;
            }

            this.model.rotation.x = this.rotation.x;
            this.model.rotation.y = this.rotation.y;
        }

        this.renderer.render(this.scene, this.camera);
    }
}

/**
 * Background Scene (Particles)
 */
class BackgroundScene {
    constructor() {
        this.canvas = document.getElementById('webgl-canvas');
        this.init();
        this.createParticles();
        this.animate();
    }

    init() {
        // Scene
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.Fog(0x0a0a0f, 10, 50);

        // Camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            100
        );
        this.camera.position.z = 5;

        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setClearColor(0x0a0a0f, 0);

        // Resize
        window.addEventListener('resize', this.onResize.bind(this));
    }

    createParticles() {
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 200;
        const positions = new Float32Array(particlesCount * 3);

        for (let i = 0; i < particlesCount * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 50;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const particlesMaterial = new THREE.PointsMaterial({
            color: 0x8b5cf6,
            size: 0.05,
            transparent: true,
            opacity: 0.6,
            sizeAttenuation: true
        });

        this.particles = new THREE.Points(particlesGeometry, particlesMaterial);
        this.scene.add(this.particles);
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));

        // Rotate particles slowly
        this.particles.rotation.y += 0.0005;
        this.particles.rotation.x += 0.0002;

        this.renderer.render(this.scene, this.camera);
    }
}

/**
 * Initialize
 */
document.addEventListener('DOMContentLoaded', () => {
    // Initialize background scene
    new BackgroundScene();

    // Initialize model viewers
    Object.entries(CONFIG.models).forEach(([key, config]) => {
        new ModelViewer(config);
    });

    // Setup Intersection Observer for scroll animations
    setupScrollAnimations();

    console.log('CV Portfolio initialized');
});

/**
 * Scroll Animations with Intersection Observer
 */
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
                // Animate children with stagger effect
                const children = entry.target.querySelectorAll('.animate-child');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('is-visible');
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observe sections (excluding hero)
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.add('animate-section');
        observer.observe(section);
    });

    // Observe individual elements
    const animateElements = document.querySelectorAll('.job, .education, .skill-category, .contact-card');
    animateElements.forEach(element => {
        element.classList.add('animate-child');
    });
}
