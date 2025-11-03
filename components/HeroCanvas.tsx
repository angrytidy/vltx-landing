"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";
import { useMemo, useRef } from "react";

function HexLogo() {
    // ---- Tunables
    const outerR = 1.2;
    const ringT = 0.18;
    const depth = 0.22;
    const hubR = 0.14;
    const spokeW = 0.07;
    const rimGap = 0.22;                  // how far from ring the spokes stop
    const colorMain = "#5a96ff";
    const colorFill = "#2e6fff";

    // length from hub edge outward, stopping before ring
    const spokeLen = outerR - ringT - rimGap;

    // Hex ring geometry
    const ringGeom = useMemo(() => {
        const hex = (r: number) => {
            const pts: THREE.Vector2[] = [];
            for (let i = 0; i < 6; i++) {
                const a = (Math.PI / 3) * i;
                pts.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r));
            }
            return pts;
        };
        const shape = new THREE.Shape(hex(outerR));
        const inner = new THREE.Path(hex(outerR - ringT));
        inner.autoClose = true;
        shape.holes.push(inner);
        const geom = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
        geom.center();
        return geom;
    }, []);

    const ringMat = useRef(
        new THREE.MeshPhysicalMaterial({
            color: colorMain, roughness: 0.25, metalness: 0.1,
            clearcoat: 0.2, emissive: colorMain, emissiveIntensity: 0.22
        })
    );
    const spokeMat = useRef(
        new THREE.MeshPhysicalMaterial({
            color: colorFill, roughness: 0.3, metalness: 0.15,
            emissive: colorFill, emissiveIntensity: 0.28
        })
    );

    const g = useRef<THREE.Group>(null!);

    // Motion
    useFrame(({ clock }) => {
        const t = clock.getElapsedTime();
        if (g.current) {
            g.current.rotation.z = Math.PI / 6 + Math.sin(t * 0.45) * 0.18;
            g.current.rotation.x = Math.sin(t * 0.25) * 0.08;
        }
        ringMat.current.emissiveIntensity = 0.2 + Math.sin(t * 1.2) * 0.06;
        spokeMat.current.emissiveIntensity = 0.26 + Math.sin(t * 1.0) * 0.07;
    });

    // === Two spokes only ===
    // Angles in degrees relative to +X axis, AFTER we rotate group by PI/6 to make the hex flat-top.
    // 30° and 150° give the “V” arms; adjust a bit if you want them tighter/wider.
    const anglesDeg = [30, 150];

    return (
        <group ref={g} rotation={[0, 0, Math.PI / 6]}>
            {/* Hex ring */}
            <mesh geometry={ringGeom} material={ringMat.current} castShadow receiveShadow />

            {/* Center hub */}
            <mesh position={[0, 0, depth * 0.02]} material={spokeMat.current} castShadow>
                <cylinderGeometry args={[hubR, hubR, depth * 0.6, 48]} />
            </mesh>

            {/* Two spokes (no bottom leg) */}
            {anglesDeg.map((deg, i) => {
                const a = (deg * Math.PI) / 180;
                const half = spokeLen / 2;
                const startFromHub = hubR;                 // start exactly at hub edge
                const centerOffset = startFromHub + half;  // box is centered along its length
                const x = Math.cos(a) * centerOffset;
                const y = Math.sin(a) * centerOffset;
                return (
                    <mesh
                        key={i}
                        position={[x, y, depth * 0.02]}
                        rotation={[0, 0, a]}
                        material={spokeMat.current}
                        castShadow
                    >
                        <boxGeometry args={[spokeLen, spokeW, depth * 0.5]} />
                    </mesh>
                );
            })}
        </group>
    );
}

export default function HeroCanvas() {
    return (
        <div className="relative h-[420px] w-full rounded-2xl overflow-hidden bg-[var(--card)]">
            <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 4.1], fov: 50 }}>
                <color attach="background" args={["#0b1220"]} />
                <ambientLight intensity={0.35} />
                <directionalLight position={[3, 3, 5]} intensity={0.9} castShadow />
                <directionalLight position={[-3, -2, 2]} intensity={0.4} />
                <Float speed={1.3} rotationIntensity={0.6} floatIntensity={0.9}>
                    <HexLogo />
                </Float>
                <Environment preset="city" />
            </Canvas>
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_30%,rgba(46,111,255,0.28),transparent)]" />
        </div>
    );
}
