import { useRef, useMemo, Component } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// ── Error Boundary ──────────────────────────────────────────────────────────
class SceneErrorBoundary extends Component {
    constructor(props) { super(props); this.state = { hasError: false }; }
    static getDerivedStateFromError() { return { hasError: true }; }
    render() {
        if (this.state.hasError) return (
            <div className="w-full h-full flex items-center justify-center">
                <div className="w-16 h-16 border border-yellow-600/20 rounded-full opacity-20" />
            </div>
        );
        return this.props.children;
    }
}

// ── Imperative lights added directly to the scene ───────────────────────────
function Lights() {
    const { scene } = useThree();
    useMemo(() => {
        const ambient = new THREE.AmbientLight(0xffffff, 0.18);

        const gold = new THREE.PointLight(0xc5a059, 3, 20);
        gold.position.set(3, 3, 3);

        const blue = new THREE.PointLight(0x4a6fa5, 1.5, 20);
        blue.position.set(-3, -2, 2);

        const top = new THREE.PointLight(0xffffff, 1, 20);
        top.position.set(0, 5, 0);

        const spot = new THREE.SpotLight(0xd4b470, 4);
        spot.position.set(0, 5, 2);
        spot.angle = 0.4;
        spot.penumbra = 0.5;

        scene.add(ambient, gold, blue, top, spot);
        return () => scene.remove(ambient, gold, blue, top, spot);
    }, [scene]);

    return null;
}

// ── Gold collectible box ─────────────────────────────────────────────────────
function GoldBox() {
    /** @type {import('react').MutableRefObject<THREE.Group | null>} */
    const groupRef = useRef(null);

    const body = useMemo(() => new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 2.0, 0.25),
        new THREE.MeshStandardMaterial({ color: '#111111', metalness: 0.95, roughness: 0.08 })
    ), []);

    const frame = useMemo(() => new THREE.Mesh(
        new THREE.BoxGeometry(1.66, 2.06, 0.28),
        new THREE.MeshStandardMaterial({ color: '#C5A059', metalness: 1, roughness: 0.05, wireframe: true, transparent: true, opacity: 0.3 })
    ), []);

    const badge = useMemo(() => {
        const m = new THREE.Mesh(
            new THREE.CircleGeometry(0.2, 32),
            new THREE.MeshStandardMaterial({ color: '#C5A059', metalness: 1, roughness: 0, emissive: new THREE.Color('#C5A059'), emissiveIntensity: 0.5 })
        );
        m.position.set(0, 0.1, 0.14);
        return m;
    }, []);

    const lines = useMemo(() => [-0.45, -0.62, -0.79].map((y) => {
        const m = new THREE.Mesh(
            new THREE.BoxGeometry(0.7, 0.006, 0.001),
            new THREE.MeshStandardMaterial({ color: '#C5A059', transparent: true, opacity: 0.3 })
        );
        m.position.set(0, y, 0.14);
        return m;
    }), []);

    const group = useMemo(() => {
        const g = new THREE.Group();
        g.add(body, frame, badge, ...lines);
        return g;
    }, [body, frame, badge, lines]);

    useFrame((state, delta) => {
        if (!groupRef.current) return;
        groupRef.current.rotation.y += delta * 0.25;
        groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
    });

    return <primitive ref={groupRef} object={group} />;
}

// ── Float wrapper ────────────────────────────────────────────────────────────
function FloatWrapper({ children }) {
    /** @type {import('react').MutableRefObject<THREE.Group | null>} */
    const ref = useRef(null);
    useFrame((state) => {
        if (!ref.current) return;
        ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
    });
    return <group ref={ref}>{children}</group>;
}

// ── Particle field ────────────────────────────────────────────────────────────
function Particles() {
    /** @type {import('react').MutableRefObject<THREE.Points | null>} */
    const ref = useRef(null);
    const points = useMemo(() => {
        const count = 55;
        const geo = new THREE.BufferGeometry();
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 9;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
        }
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        return new THREE.Points(
            geo,
            new THREE.PointsMaterial({ color: '#C5A059', size: 0.022, transparent: true, opacity: 0.55, sizeAttenuation: true })
        );
    }, []);

    useFrame((state) => {
        if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.018;
    });

    return <primitive ref={ref} object={points} />;
}

// ── Decorative rings ──────────────────────────────────────────────────────────
function Rings() {
    /** @type {import('react').MutableRefObject<THREE.Mesh | null>} */
    const r1 = useRef(null);
    /** @type {import('react').MutableRefObject<THREE.Mesh | null>} */
    const r2 = useRef(null);

    const ring1 = useMemo(() => {
        const m = new THREE.Mesh(
            new THREE.TorusGeometry(2.1, 0.007, 8, 80),
            new THREE.MeshStandardMaterial({ color: '#C5A059', metalness: 1, roughness: 0.1, transparent: true, opacity: 0.22 })
        );
        m.position.z = -0.5;
        return m;
    }, []);

    const ring2 = useMemo(() => {
        const m = new THREE.Mesh(
            new THREE.TorusGeometry(2.7, 0.005, 8, 80),
            new THREE.MeshStandardMaterial({ color: '#C5A059', metalness: 1, roughness: 0.1, transparent: true, opacity: 0.13 })
        );
        m.position.z = -0.8;
        m.rotation.x = 0.3;
        return m;
    }, []);

    useFrame((state) => {
        if (r1.current) r1.current.rotation.z = state.clock.elapsedTime * 0.18;
        if (r2.current) r2.current.rotation.z = -state.clock.elapsedTime * 0.13;
    });

    return (
        <>
            <primitive ref={r1} object={ring1} />
            <primitive ref={r2} object={ring2} />
        </>
    );
}

// ── Scene root ────────────────────────────────────────────────────────────────
function Scene() {
    return (
        <>
            <Lights />
            <FloatWrapper><GoldBox /></FloatWrapper>
            <Rings />
            <Particles />
        </>
    );
}

// ── Export ────────────────────────────────────────────────────────────────────
export default function HeroScene() {
    return (
        <SceneErrorBoundary>
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <Scene />
            </Canvas>
        </SceneErrorBoundary>
    );
}