"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { Float, Html, Line, MeshDistortMaterial, Text } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

type SkillObject = {
  id: string;
  name: string;
  form: string;
  color: string;
  accent: string;
  position: [number, number, number];
  signal: string;
};

type ProjectPortal = {
  id: string;
  title: string;
  stack: string;
  preview: string;
  position: [number, number, number];
  color: string;
};

const skills: SkillObject[] = [
  { id: "html", name: "HTML", form: "Digital Planet", color: "#ff6a3d", accent: "#ffd8b7", position: [-8, 1.4, -8], signal: "Semantic structures and accessible markup." },
  { id: "css", name: "CSS", form: "Crystal Planet", color: "#38bdf8", accent: "#d8fbff", position: [-5.8, -1.2, -10], signal: "Responsive systems, motion, and visual polish." },
  { id: "javascript", name: "JavaScript", form: "Energy Core", color: "#facc15", accent: "#fff7ad", position: [-3, 1.6, -12], signal: "Interactive logic and browser-native experiences." },
  { id: "python", name: "Python", form: "Neon Orbit Ring", color: "#22c55e", accent: "#c4ffd9", position: [0, -1.15, -13], signal: "Automation, scripting, and problem solving." },
  { id: "c", name: "C", form: "Mechanical Moon", color: "#94a3b8", accent: "#f8fafc", position: [3.1, 1.1, -12], signal: "Low-level fundamentals and memory discipline." },
  { id: "cpp", name: "C++", form: "Cyber Fortress", color: "#a78bfa", accent: "#efe5ff", position: [5.8, -1.25, -10], signal: "Structured systems and performance thinking." },
  { id: "kali", name: "Kali Linux", form: "Dark Satellite", color: "#0ea5e9", accent: "#7dd3fc", position: [8.1, 1.35, -8], signal: "Security tooling and ethical exploration." },
  { id: "excel", name: "Excel", form: "Data Matrix Sphere", color: "#10b981", accent: "#b8ffe7", position: [-5.5, 2.7, -15], signal: "Data organization, formulas, and analysis." },
  { id: "word", name: "Word", form: "Knowledge Archive", color: "#60a5fa", accent: "#dbeafe", position: [0.3, 3.3, -16], signal: "Clear documentation and structured writing." },
  { id: "powerpoint", name: "PowerPoint", form: "Presentation Prism", color: "#fb7185", accent: "#ffe0e8", position: [5.7, 2.7, -15], signal: "Storytelling, visual sequencing, and delivery." },
];

const milestones = [
  "12th Completed",
  "Started BCA",
  "Learning Programming",
  "Building Projects",
  "Freelancing Goals",
  "Future Developer Vision",
];

const portals: ProjectPortal[] = [
  { id: "portfolio-os", title: "Rahulverse OS", stack: "Next.js / Three.js / GSAP", preview: "Interactive universe shell", position: [-4.8, 0.9, -29], color: "#22d3ee" },
  { id: "data-vault", title: "Data Vault", stack: "Excel / Analytics", preview: "Clean dashboards and formula systems", position: [0, -0.8, -31], color: "#10b981" },
  { id: "code-lab", title: "Code Lab", stack: "C / C++ / Python", preview: "Programming practice archive", position: [4.8, 0.9, -29], color: "#facc15" },
];

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function makeNameGalaxy(count: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 900;
  canvas.height = 220;
  const ctx = canvas.getContext("2d");
  const textPoints: THREE.Vector3[] = [];

  if (ctx) {
    ctx.fillStyle = "#fff";
    ctx.font = "900 106px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("RAHUL KUMAR", canvas.width / 2, canvas.height / 2);
    const image = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

    for (let y = 0; y < canvas.height; y += 3) {
      for (let x = 0; x < canvas.width; x += 3) {
        if (image[(y * canvas.width + x) * 4 + 3] > 120) {
          textPoints.push(new THREE.Vector3((x - canvas.width / 2) / 38, (canvas.height / 2 - y) / 38, THREE.MathUtils.randFloatSpread(0.8)));
        }
      }
    }
  }

  const start = new Float32Array(count * 3);
  const end = new Float32Array(count * 3);
  const color = new Float32Array(count * 3);
  const palette = [new THREE.Color("#e0faff"), new THREE.Color("#22d3ee"), new THREE.Color("#a78bfa"), new THREE.Color("#34d399")];

  for (let i = 0; i < count; i++) {
    const p = textPoints[i % Math.max(textPoints.length, 1)] ?? new THREE.Vector3();
    start.set([p.x + THREE.MathUtils.randFloatSpread(0.05), p.y + THREE.MathUtils.randFloatSpread(0.05), p.z - 4], i * 3);

    const arm = i % 5;
    const angle = (i / count) * Math.PI * 28 + arm * 1.25;
    const radius = Math.pow(Math.random(), 0.58) * 18;
    const height = THREE.MathUtils.randFloatSpread(4) * (1 - radius / 24);
    end.set([
      Math.cos(angle) * radius + THREE.MathUtils.randFloatSpread(1.1),
      height,
      Math.sin(angle) * radius - 15 + THREE.MathUtils.randFloatSpread(1.1),
    ], i * 3);

    const c = palette[i % palette.length].clone().lerp(new THREE.Color("#ffffff"), Math.random() * 0.35);
    color.set([c.r, c.g, c.b], i * 3);
  }

  return { start, end, color };
}

function MorphingNameStars({ progress, quality }: { progress: number; quality: number }) {
  const ref = useRef<THREE.Points>(null);
  const count = quality > 1 ? 12000 : 5600;
  const { start, end, color } = useMemo(() => makeNameGalaxy(count), [count]);
  const positions = useMemo(() => new Float32Array(start), [start]);

  useFrame(({ clock, pointer }) => {
    const morph = Math.max(smoothstep(0.01, 0.16, progress), smoothstep(1.5, 5, clock.elapsedTime));
    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const wave = Math.sin(clock.elapsedTime * 1.7 + i * 0.017) * 0.08;
      positions[ix] = THREE.MathUtils.lerp(start[ix], end[ix], morph) + pointer.x * 0.18 + wave * morph;
      positions[ix + 1] = THREE.MathUtils.lerp(start[ix + 1], end[ix + 1], morph) + pointer.y * 0.12;
      positions[ix + 2] = THREE.MathUtils.lerp(start[ix + 2], end[ix + 2], morph) - morph * 10;
    }
    if (ref.current) {
      ref.current.geometry.attributes.position.needsUpdate = true;
      ref.current.rotation.y = clock.elapsedTime * 0.012 + pointer.x * 0.06;
    }
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[color, 3]} />
      </bufferGeometry>
      <pointsMaterial vertexColors transparent size={0.036} opacity={0.92} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function NebulaSystem({ progress }: { progress: number }) {
  const dust = useMemo(() => {
    const count = 2600;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 12 + Math.random() * 42;
      const a = Math.random() * Math.PI * 2;
      positions.set([Math.cos(a) * r, THREE.MathUtils.randFloatSpread(20), Math.sin(a) * r - 25], i * 3);
    }
    return positions;
  }, []);

  const group = useRef<THREE.Group>(null);
  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.elapsedTime * 0.02 + pointer.x * 0.08;
    group.current.position.z = progress * 8;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dust, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#8ee7ff" transparent size={0.025} opacity={0.35} depthWrite={false} />
      </points>
      <mesh position={[-10, 2, -24]} rotation={[0.9, 0.2, -0.4]}>
        <torusGeometry args={[4.6, 0.14, 12, 180]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.14} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[10, -2, -35]} rotation={[1.1, -0.8, 0.2]}>
        <torusGeometry args={[3.5, 0.42, 18, 180]} />
        <meshBasicMaterial color="#020617" />
      </mesh>
      <mesh position={[10, -2, -35]} rotation={[1.1, -0.8, 0.2]}>
        <torusGeometry args={[4.2, 0.03, 8, 180]} />
        <meshBasicMaterial color="#fb7185" transparent opacity={0.75} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

function SkillBody({ skill, active, hovered, onHover, onSelect }: {
  skill: SkillObject;
  active: boolean;
  hovered: boolean;
  onHover: (id: string | null) => void;
  onSelect: (skill: SkillObject) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const color = new THREE.Color(skill.color);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    const pulse = hovered || active ? 1.22 : 1;
    group.current.scale.lerp(new THREE.Vector3(pulse, pulse, pulse), 0.08);
    group.current.rotation.y += 0.006 + (hovered ? 0.012 : 0);
    group.current.rotation.x = Math.sin(clock.elapsedTime + skill.position[0]) * 0.08 + pointer.y * 0.08;
  });

  const handlePointer = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    onHover(skill.id);
  };

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.38}>
      <group ref={group} position={skill.position} onPointerOver={handlePointer} onPointerOut={() => onHover(null)} onClick={(e) => { e.stopPropagation(); onSelect(skill); }}>
        {skill.id === "html" && (
          <mesh>
            <icosahedronGeometry args={[0.86, 2]} />
            <MeshDistortMaterial color={skill.color} emissive={skill.color} emissiveIntensity={0.28} roughness={0.25} metalness={0.45} distort={0.25} speed={1.7} />
          </mesh>
        )}
        {skill.id === "css" && (
          <mesh>
            <octahedronGeometry args={[1.02, 2]} />
            <meshPhysicalMaterial color={skill.color} emissive={skill.color} emissiveIntensity={0.2} transmission={0.42} thickness={0.6} roughness={0.12} metalness={0.15} />
          </mesh>
        )}
        {skill.id === "javascript" && (
          <mesh>
            <torusKnotGeometry args={[0.62, 0.22, 160, 18]} />
            <meshStandardMaterial color={skill.color} emissive={skill.color} emissiveIntensity={1.1} roughness={0.2} metalness={0.35} />
          </mesh>
        )}
        {skill.id === "python" && (
          <>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.94, 0.045, 12, 180]} />
              <meshBasicMaterial color={skill.color} transparent opacity={0.95} />
            </mesh>
            <mesh rotation={[0.2, 0.4, Math.PI / 2]}>
              <torusGeometry args={[0.62, 0.035, 12, 150]} />
              <meshBasicMaterial color={skill.accent} transparent opacity={0.8} />
            </mesh>
          </>
        )}
        {skill.id === "c" && (
          <>
            <mesh>
              <dodecahedronGeometry args={[0.72, 0]} />
              <meshStandardMaterial color={skill.color} emissive="#64748b" emissiveIntensity={0.18} roughness={0.32} metalness={0.85} />
            </mesh>
            {[0, 1, 2].map((i) => (
              <mesh key={i} rotation={[Math.PI / 2, 0, (i * Math.PI) / 3]}>
                <torusGeometry args={[1 + i * 0.12, 0.016, 6, 48]} />
                <meshBasicMaterial color={skill.accent} transparent opacity={0.42} />
              </mesh>
            ))}
          </>
        )}
        {skill.id === "cpp" && (
          <>
            <mesh>
              <cylinderGeometry args={[0.78, 1.06, 1.22, 6]} />
              <meshStandardMaterial color={skill.color} emissive={skill.color} emissiveIntensity={0.25} roughness={0.22} metalness={0.72} />
            </mesh>
            <mesh position={[0, 0.8, 0]}>
              <coneGeometry args={[0.86, 0.58, 6]} />
              <meshBasicMaterial color={skill.accent} transparent opacity={0.52} />
            </mesh>
          </>
        )}
        {skill.id === "kali" && (
          <>
            <mesh rotation={[0.6, 0.2, 0.1]}>
              <tetrahedronGeometry args={[1.04, 1]} />
              <meshStandardMaterial color="#020617" emissive={skill.color} emissiveIntensity={0.45} roughness={0.1} metalness={0.9} />
            </mesh>
            <Line points={[[-1.3, 0, 0], [1.3, 0, 0]]} color={skill.color} transparent opacity={0.75} lineWidth={1.4} />
          </>
        )}
        {skill.id === "excel" && (
          <mesh>
            <sphereGeometry args={[0.88, 16, 16]} />
            <meshStandardMaterial color={skill.color} emissive={skill.color} emissiveIntensity={0.22} wireframe transparent opacity={0.82} />
          </mesh>
        )}
        {skill.id === "word" && (
          <>
            {[-0.3, 0, 0.3].map((y, i) => (
              <mesh key={y} position={[0, y, 0]} rotation={[0.12 * i, 0.24 * i, -0.08 * i]}>
                <cylinderGeometry args={[0.72, 0.72, 0.1, 12]} />
                <meshStandardMaterial color={skill.color} emissive={skill.color} emissiveIntensity={0.17} roughness={0.3} metalness={0.42} />
              </mesh>
            ))}
          </>
        )}
        {skill.id === "powerpoint" && (
          <mesh rotation={[0.2, 0.1, 0.6]}>
            <coneGeometry args={[0.98, 1.6, 3]} />
            <meshStandardMaterial color={skill.color} emissive={skill.color} emissiveIntensity={0.28} roughness={0.14} metalness={0.58} />
          </mesh>
        )}
        <mesh scale={hovered || active ? 1.7 : 1.35}>
          <sphereGeometry args={[0.82, 18, 18]} />
          <meshBasicMaterial color={skill.color} transparent opacity={hovered || active ? 0.11 : 0.045} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <Text position={[0, -1.55, 0]} fontSize={0.22} color={hovered || active ? skill.accent : "#9fb8c7"} anchorX="center" anchorY="middle" outlineWidth={0.004} outlineColor="#020617">
          {skill.name}
        </Text>
        <Text position={[0, -1.9, 0]} fontSize={0.105} color={color.lerp(new THREE.Color("#ffffff"), 0.42).getStyle()} anchorX="center" anchorY="middle">
          {skill.form}
        </Text>
      </group>
    </Float>
  );
}

function SkillGalaxy({ selected, setSelected, progress }: { selected: SkillObject | null; setSelected: (skill: SkillObject | null) => void; progress: number }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const visible = smoothstep(0.12, 0.32, progress);

  return (
    <group visible={visible > 0.02}>
      <mesh position={[0, 0, -13]} scale={1 + visible * 0.3}>
        <torusGeometry args={[7.4, 0.018, 8, 260]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.26 * visible} />
      </mesh>
      {skills.map((skill, index) => {
        const next = skills[(index + 1) % skills.length];
        return (
          <Line key={`${skill.id}-beam`} points={[skill.position, next.position]} color={hovered === skill.id || selected?.id === skill.id ? skill.color : "#2a5b6d"} transparent opacity={(hovered === skill.id || selected?.id === skill.id ? 0.58 : 0.12) * visible} lineWidth={1} />
        );
      })}
      {skills.map((skill) => (
        <SkillBody key={skill.id} skill={skill} active={selected?.id === skill.id} hovered={hovered === skill.id} onHover={setHovered} onSelect={setSelected} />
      ))}
    </group>
  );
}

function Wormhole({ progress }: { progress: number }) {
  const group = useRef<THREE.Group>(null);
  const local = smoothstep(0.34, 0.58, progress);

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.z = clock.elapsedTime * 0.18;
  });

  return (
    <group ref={group} position={[0, 0, -22]} visible={local > 0.02}>
      {Array.from({ length: 26 }).map((_, i) => (
        <mesh key={i} position={[0, 0, -i * 0.72]} rotation={[0, 0, i * 0.22]}>
          <torusGeometry args={[2.2 + Math.sin(i * 0.7) * 0.42, 0.018, 8, 120]} />
          <meshBasicMaterial color={i % 3 === 0 ? "#22d3ee" : i % 3 === 1 ? "#a78bfa" : "#34d399"} transparent opacity={(0.18 + i * 0.006) * local} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
      {milestones.map((item, i) => {
        const a = i * 1.05;
        const z = -2.5 - i * 2.6;
        return (
          <Float key={item} speed={1.2 + i * 0.08} floatIntensity={0.22}>
            <group position={[Math.cos(a) * 3.2, Math.sin(a) * 1.75, z]}>
              <mesh rotation={[0.4, a, 0]}>
                <capsuleGeometry args={[0.34, 1.05, 8, 18]} />
                <meshPhysicalMaterial color="#102133" emissive="#22d3ee" emissiveIntensity={0.26} roughness={0.08} metalness={0.55} transmission={0.25} thickness={0.4} />
              </mesh>
              <Text position={[0, -0.86, 0]} fontSize={0.16} color="#dffbff" anchorX="center" anchorY="middle" maxWidth={2.4}>
                {item}
              </Text>
            </group>
          </Float>
        );
      })}
    </group>
  );
}

function ProjectPortals({ active, setActive, progress }: { active: ProjectPortal | null; setActive: (project: ProjectPortal | null) => void; progress: number }) {
  const local = smoothstep(0.56, 0.82, progress);

  return (
    <group visible={local > 0.02}>
      {portals.map((portal, i) => (
        <Float key={portal.id} speed={1.15 + i * 0.15} rotationIntensity={0.18} floatIntensity={0.3}>
          <group position={portal.position} onClick={(e) => { e.stopPropagation(); setActive(portal); }}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[1.22, 0.055, 14, 180]} />
              <meshStandardMaterial color={portal.color} emissive={portal.color} emissiveIntensity={0.9} roughness={0.15} metalness={0.65} transparent opacity={active?.id === portal.id ? 1 : 0.72} />
            </mesh>
            <mesh>
              <circleGeometry args={[1.05, 80]} />
              <meshBasicMaterial color={portal.color} transparent opacity={active?.id === portal.id ? 0.2 : 0.11} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
            </mesh>
            <Html transform distanceFactor={6.6} position={[0, 0, 0.03]} className="portal-preview">
              <button type="button" onClick={() => setActive(portal)} className="rahulverse-portal-button">
                <span>{portal.title}</span>
                <small>{portal.preview}</small>
              </button>
            </Html>
          </group>
        </Float>
      ))}
    </group>
  );
}

function CameraRig({ progress, target }: { progress: number; target: SkillObject | ProjectPortal | null }) {
  const { camera, pointer } = useThree();
  const look = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    let destination = new THREE.Vector3(0, 0, 10 - progress * 38);
    let focus = new THREE.Vector3(0, 0, -10 - progress * 22);

    if (target) {
      const p = new THREE.Vector3(...target.position);
      destination = p.clone().add(new THREE.Vector3(0, 0.45, 4.1));
      focus = p;
    } else if (progress > 0.2 && progress < 0.34) {
      destination = new THREE.Vector3(0, 0, -7.6);
      focus = new THREE.Vector3(0, 0, -13);
    } else if (progress >= 0.34 && progress < 0.58) {
      destination = new THREE.Vector3(0, 0, -17 - (progress - 0.34) * 23);
      focus = new THREE.Vector3(0, 0, -32);
    } else if (progress >= 0.58) {
      destination = new THREE.Vector3(0, 0, -24.5);
      focus = new THREE.Vector3(0, 0, -31);
    }

    destination.x += pointer.x * 0.42;
    destination.y += pointer.y * 0.28;
    camera.position.lerp(destination, 0.055);
    look.lerp(focus, 0.08);
    camera.lookAt(look);
  });

  return null;
}

function RahulverseScene({ progress, quality, selectedSkill, selectedProject, setSelectedSkill, setSelectedProject }: {
  progress: number;
  quality: number;
  selectedSkill: SkillObject | null;
  selectedProject: ProjectPortal | null;
  setSelectedSkill: (skill: SkillObject | null) => void;
  setSelectedProject: (project: ProjectPortal | null) => void;
}) {
  const target = selectedProject ?? selectedSkill;

  return (
    <>
      <color attach="background" args={["#02040b"]} />
      <fog attach="fog" args={["#02040b", 9, 62]} />
      <ambientLight intensity={0.22} />
      <pointLight position={[6, 8, 5]} intensity={2.3} color="#22d3ee" />
      <pointLight position={[-8, -5, -16]} intensity={1.5} color="#fb7185" />
      <CameraRig progress={progress} target={target} />
      <NebulaSystem progress={progress} />
      <MorphingNameStars progress={progress} quality={quality} />
      <SkillGalaxy selected={selectedSkill} setSelected={setSelectedSkill} progress={progress} />
      <Wormhole progress={progress} />
      <ProjectPortals active={selectedProject} setActive={setSelectedProject} progress={progress} />
    </>
  );
}

function CommandOrb() {
  const [input, setInput] = useState("");
  const [reply, setReply] = useState("Orb online. Type help.");
  const commands: Record<string, string> = {
    help: "Commands: about, skills, projects, education, contact, resume.",
    about: "Rahul Kumar is building a practical developer path through BCA, programming, projects, and freelance goals.",
    skills: "Opening the Skill Galaxy. Inspect planets, cores, rings, satellites, archives, and prisms.",
    projects: "Project portals are active. Click a hologram to enter its detail dimension.",
    education: "Trajectory: 12th completed, BCA started, programming in progress, future developer vision locked.",
    contact: "Contact channel primed. Send a message from the final sector.",
    resume: "Opening resume archive.",
  };

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setReply(commands[cmd] ?? `Unknown command "${cmd}". Try help.`);
    if (cmd === "skills") document.getElementById("galaxy")?.scrollIntoView({ behavior: "smooth" });
    if (cmd === "projects") document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    if (cmd === "education") document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" });
    if (cmd === "contact") document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    if (cmd === "resume") window.open("/rahul-kumar-resume.pdf", "_blank");
  };

  return (
    <motion.form className="rahulverse-orb" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} onSubmit={(e) => { e.preventDefault(); run(input); setInput(""); }}>
      <button type="button" className="ai-orb" onClick={() => run("help")} aria-label="Ask Rahulverse orb for help" />
      <div className="orb-speech" aria-live="polite">{reply}</div>
      <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="help" aria-label="Command Rahulverse orb" />
    </motion.form>
  );
}

function SceneOverlay({ selectedSkill, selectedProject, close }: { selectedSkill: SkillObject | null; selectedProject: ProjectPortal | null; close: () => void }) {
  return (
    <AnimatePresence>
      {(selectedSkill || selectedProject) && (
        <motion.aside className="dimension-readout" initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 36 }}>
          {selectedSkill && (
            <>
              <span className="readout-kicker">{selectedSkill.form}</span>
              <h2>{selectedSkill.name}</h2>
              <p>{selectedSkill.signal}</p>
              <small>Local gravity field active. Move the cursor to distort its orbit.</small>
            </>
          )}
          {selectedProject && (
            <>
              <span className="readout-kicker">Portal Dimension</span>
              <h2>{selectedProject.title}</h2>
              <p>{selectedProject.preview}</p>
              <small>{selectedProject.stack}</small>
            </>
          )}
          <button type="button" onClick={close}>Return to flight path</button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export function RahulverseExperience() {
  const [progress, setProgress] = useState(0);
  const [quality, setQuality] = useState(1);
  const [selectedSkill, setSelectedSkill] = useState<SkillObject | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectPortal | null>(null);
  const progressRef = useRef({ value: 0 });

  useEffect(() => {
    const lowPower = window.innerWidth < 760 || window.devicePixelRatio > 1.8;
    setQuality(lowPower ? 1 : 2);
    const root = document.documentElement;
    const onPointerMove = (event: PointerEvent) => {
      root.style.setProperty("--mx", `${(event.clientX / window.innerWidth) * 100}%`);
      root.style.setProperty("--my", `${(event.clientY / window.innerHeight) * 100}%`);
    };
    let rafId = 0;
    const updateScrollProgress = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const next = THREE.MathUtils.clamp(window.scrollY / max, 0, 1);
      progressRef.current.value = next;
      setProgress(next);
    };
    const syncScrollProgress = () => {
      updateScrollProgress();
      rafId = window.requestAnimationFrame(syncScrollProgress);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", updateScrollProgress, { passive: true });

    const tween = gsap.to(progressRef.current, {
      value: 1,
      ease: "none",
      scrollTrigger: {
        trigger: ".rahulverse-scroll",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.75,
      },
    });
    syncScrollProgress();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", updateScrollProgress);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  const closeReadout = () => {
    setSelectedSkill(null);
    setSelectedProject(null);
  };

  return (
    <div className="rahulverse">
      <div className="rahulverse-canvas" onPointerDown={() => null}>
        <Canvas camera={{ position: [0, 0, 12], fov: 62 }} dpr={quality > 1 ? [1, 1.65] : [0.8, 1.1]} gl={{ antialias: quality > 1, alpha: false, powerPreference: "high-performance" }}>
          <Suspense fallback={null}>
            <RahulverseScene progress={progress} quality={quality} selectedSkill={selectedSkill} selectedProject={selectedProject} setSelectedSkill={(skill) => { setSelectedProject(null); setSelectedSkill(skill); }} setSelectedProject={(project) => { setSelectedSkill(null); setSelectedProject(project); }} />
          </Suspense>
        </Canvas>
      </div>

      <div className="rahulverse-hud">
        <motion.div className="flight-title" animate={{ opacity: progress < 0.22 ? 1 : 0.28 }}>
          <span>RAHULVERSE</span>
          <strong>Rahul Kumar</strong>
        </motion.div>
        <div className="quality-chip">{quality > 1 ? "High fidelity" : "Mobile fallback"} / {Math.round(progress * 100)}%</div>
      </div>

      <SceneOverlay selectedSkill={selectedSkill} selectedProject={selectedProject} close={closeReadout} />
      <CommandOrb />

      <div className="rahulverse-scroll" aria-label="Rahulverse scroll journey">
        <section id="intro" className="verse-sector">
          <p>Deep space origin. Stars are forming Rahul Kumar.</p>
        </section>
        <section id="galaxy" className="verse-sector">
          <p>Skill galaxy online. Hover objects for gravitational distortion. Click to zoom.</p>
        </section>
        <section id="timeline" className="verse-sector">
          <p>Wormhole timeline. Memory capsules hold the education and growth path.</p>
        </section>
        <section id="projects" className="verse-sector">
          <p>Project portals. Enter holograms to reveal separate dimensions.</p>
        </section>
        <section id="terminal" className="verse-sector">
          <p>AI command orb is active.</p>
        </section>
        <section id="contact" className="verse-sector verse-contact">
          <div>
            <span>Transmission Channel</span>
            <h2>Explore Rahul Kumar&apos;s digital universe.</h2>
            <p>Use the orb commands or revisit any dimension: skills, projects, education, contact, resume.</p>
            <a href="mailto:hello@rahulkumar.dev">Send Signal</a>
          </div>
        </section>
      </div>
    </div>
  );
}
