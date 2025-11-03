"use client";

import * as THREE from "three";
import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

const BRAND = new THREE.Color("#5b82ff");   // brand-ish blue
const EDGE = new THREE.Color("#7fa0ff");   // lighter edge

/* ---------- Hex frame made of 6 beveled bars ---------- */
function HexFrame({ radius = 1.6, thickness = 0.14 }: { radius?: number; thickness?: number }) {
    const bars = useMemo(() => {
        const arr: JSX.Element[] = [];
        for (let i = 0; i < 6; i++) {
            const angle = (i * Math.PI) / 3; // 60°
            // bar length equals hex edge: 2 * r * sin(π/6) = r
            const length = radius;
            const pos = new THREE.Vector3(
                Math.cos(angle) * radius,
                Math.sin(angle) * radius,
                0
            ).multiplyScalar(0.5);

            const rot = angle;
            arr.push(
                <mesh key={i} position={[pos.x, pos.y, 0]} rotation={[0, 0, rot]}>
                    <boxGeometry args={[length, thickness, thickness * 1.2]} />
                    <meshStandardMaterial
                        color={BRAND}
                        metalness={0.35}
                        roughness={0.25}
                        emissive={EDGE}
                        emissiveIntensity={0.15}
                    />
                </mesh>
            );
        }
        return arr;
    }, [radius, thickness]);

    return <group>{bars}</group>;
}

/* ---------- Two-arm “Y” spinner (without bottom/third arm) ---------- */
function TwoArms({ len = 0.9, thick = 0.09 }: { len?: number; thick?: number }) {
    return (
        <group>
            {/* hub */}
            <mesh>
                <cylinderGeometry args={[thick * 0.65, thick * 0.65, thick * 0.9, 24]} />
                <meshStandardMaterial
                    color={EDGE}
                    metalness={0.4}
                    roughness={0.2}
                    emissive={BRAND}
                    emissiveIntensity={0.25}
                />
            </mesh>

            {/* arm A */}
            <mesh position={[len * 0.5, 0, 0]} rotation={[0, 0, 0]}>
                <boxGeometry args={[len, thick * 0.7, thick * 0.7]} />
                <meshStandardMaterial
                    color={BRAND}
                    metalness={0.35}
                    roughness={0.25}
                    emissive={EDGE}
                    emissiveIntensity={0.18}
                />
            </mesh>

            {/* arm B (≈120°) */}
            <mesh
                position={[
                    Math.cos((2 * Math.PI) / 3) * (len * 0.5),
                    Math.sin((2 * Math.PI) / 3) * (len * 0.5),
                    0,
                ]}
                rotation={[0, 0, (2 * Math.PI) / 3]}
            >
                <boxGeometry args={[len, thick * 0.7, thick * 0.7]} />
                <meshStandardMaterial
                    color={BRAND}
                    metalness={0.35}
                    roughness={0.25}
                    emissive={EDGE}
                    emissiveIntensity={0.18}
                />
            </mesh>
        </group>
    );
}

/* ---------- Full logo group with motion ---------- */
function Logo() {
    const g = useRef<THREE.Group>(null!);
    const arms = useRef<THREE.Group>(null!);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        // gentle float + tilt
        if (g.current) {
            g.current.rotation.z = Math.sin(t * 0.5) * 0.15;
            g.current.rotation.x = Math.cos(t * 0.35) * 0.08;
        }
        // arms spin a bit more for “energy”
        if (arms.current) {
            arms.current.rotation.z = t * 0.7;
        }
    });

    return (
        <group ref={g}>
            <HexFrame radius={1.85} thickness={0.16} />
            <group ref={arms}>
                <TwoArms len={1.05} thick={0.1} />
            </group>
        </group>
    );
}

/* ---------- Subtle radial background card glow ---------- */
function Backdrop() {
    return (
        <mesh position={[0, 0, -0.6]}>
            <circleGeometry args={[3.4, 48]} />
            <meshBasicMaterial
                color={"#0e1628"}
                transparent
                opacity={0.95}
            />
        </mesh>
    );
}

export default function HeroCanvas() {
    return (
        <div className="h-[360px] w-full rounded-2xl bg-[#0d1424]">
            <Canvas
                dpr={[1, 2]}
                camera={{ fov: 40, position: [0, 0, 6] }}
                gl={{ antialias: true }}
            >
                {/* Lights */}
                <ambientLight intensity={0.6} />
                <directionalLight position={[3, 4, 5]} intensity={1.0} color={"#93a9ff"} />
                <pointLight position={[-4, -3, 4]} intensity={0.5} color={"#3355ff"} />

                {/* Slight float wrapper for extra life */}
                <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
                    <Backdrop />
                    <Logo />
                </Float>
            </Canvas>
        </div>
    );
}
