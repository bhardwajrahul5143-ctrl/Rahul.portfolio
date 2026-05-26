"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { motion, AnimatePresence } from "framer-motion";
import { skillPlanets } from "@/data/skills";
import { projects } from "@/data/projects";
import type { SkillPlanet } from "@/types";
import { cn } from "@/lib/utils";

const PLANET_SIZE = 72;

export function SkillGalaxy() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const [selected, setSelected] = useState<SkillPlanet | null>(null);
  const [bodies, setBodies] = useState<
    { id: string; x: number; y: number; planet: SkillPlanet }[]
  >([]);

  const initPhysics = useCallback(() => {
    const container = canvasRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = Math.min(520, window.innerHeight * 0.65);

    const engine = Matter.Engine.create({ gravity: { x: 0, y: 0 } });
    engineRef.current = engine;

    const walls = [
      Matter.Bodies.rectangle(width / 2, -25, width, 50, { isStatic: true }),
      Matter.Bodies.rectangle(width / 2, height + 25, width, 50, { isStatic: true }),
      Matter.Bodies.rectangle(-25, height / 2, 50, height, { isStatic: true }),
      Matter.Bodies.rectangle(width + 25, height / 2, 50, height, { isStatic: true }),
    ];

    const planetBodies = skillPlanets.map((planet, i) => {
      const angle = (i / skillPlanets.length) * Math.PI * 2;
      const cx = width / 2 + Math.cos(angle) * (width * 0.28);
      const cy = height / 2 + Math.sin(angle) * (height * 0.28);
      return Matter.Bodies.circle(cx, cy, PLANET_SIZE / 2, {
        restitution: 0.9,
        frictionAir: 0.02,
        label: planet.id,
        render: { visible: false },
      });
    });

    Matter.Composite.add(engine.world, [...walls, ...planetBodies]);

    // Gentle inward pull toward center
    const centerX = width / 2;
    const centerY = height / 2;

    Matter.Events.on(engine, "beforeUpdate", () => {
      planetBodies.forEach((body) => {
        const dx = centerX - body.position.x;
        const dy = centerY - body.position.y;
        Matter.Body.applyForce(body, body.position, {
          x: dx * 0.000008,
          y: dy * 0.000008,
        });
      });
    });

    // Mouse drag
    const mouse = Matter.Mouse.create(container);
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.2, render: { visible: false } },
    });
    Matter.Composite.add(engine.world, mouseConstraint);

    let animId: number;
    const update = () => {
      Matter.Engine.update(engine, 1000 / 60);
      setBodies(
        planetBodies.map((body, i) => ({
          id: skillPlanets[i].id,
          x: body.position.x,
          y: body.position.y,
          planet: skillPlanets[i],
        }))
      );
      animId = requestAnimationFrame(update);
    };
    update();

    return () => {
      cancelAnimationFrame(animId);
      Matter.Events.off(engine, "beforeUpdate");
      Matter.Engine.clear(engine);
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const cleanup = initPhysics();
    const onResize = () => {
      cleanup?.();
      initPhysics();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cleanup?.();
      window.removeEventListener("resize", onResize);
    };
  }, [initPhysics]);

  const linkedProjects = selected
    ? projects.filter((p) => selected.projects.includes(p.id))
    : [];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div
        ref={canvasRef}
        className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-elevated)] sm:h-[520px]"
        style={{ touchAction: "none" }}
        role="application"
        aria-label="Interactive skill galaxy — drag planets to explore"
      >
        {/* Center sun */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-ion/30 to-plasma/20 blur-xl" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ion/30 bg-void/80 font-mono text-[9px] uppercase tracking-widest text-ion">
          Core
        </div>

        {bodies.map(({ id, x, y, planet }) => (
          <motion.button
            key={id}
            type="button"
            className={cn(
              "absolute z-10 flex flex-col items-center justify-center rounded-full border-2 transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-ion",
              selected?.id === id && "ring-2 ring-ion shadow-[0_0_30px_rgba(34,211,238,0.5)]"
            )}
            style={{
              width: PLANET_SIZE,
              height: PLANET_SIZE,
              left: x - PLANET_SIZE / 2,
              top: y - PLANET_SIZE / 2,
              borderColor: planet.color,
              background: `radial-gradient(circle at 30% 30%, ${planet.color}44, #030712 70%)`,
              boxShadow: `0 0 20px ${planet.color}33`,
            }}
            onClick={() => setSelected(planet)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            aria-pressed={selected?.id === id}
            aria-label={`${planet.name} skill planet`}
          >
            <span
              className="max-w-[60px] truncate text-center font-mono text-[7px] uppercase leading-tight text-white/90"
            >
              {planet.name.split(" ")[0]}
            </span>
          </motion.button>
        ))}

        <p className="absolute bottom-4 left-4 font-mono text-[10px] text-[var(--text-muted)]">
          Drag planets · Click to inspect
        </p>
      </div>

      <AnimatePresence mode="wait">
        {selected ? (
          <motion.aside
            key={selected.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="holo-card flex flex-col rounded-2xl p-6"
          >
            <div
              className="mb-4 h-1 w-12 rounded-full"
              style={{ background: selected.color }}
            />
            <h3 className="mb-2 font-[family-name:var(--font-syne)] text-2xl font-bold">
              {selected.name}
            </h3>
            <p className="mb-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Expertise
            </p>
            <ul className="mb-6 space-y-2">
              {selected.expertise.map((e) => (
                <li key={e} className="flex gap-2 text-sm text-[var(--text-muted)]">
                  <span style={{ color: selected.color }}>◆</span>
                  {e}
                </li>
              ))}
            </ul>
            {linkedProjects.length > 0 && (
              <>
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Connected Projects
                </p>
                <ul className="space-y-3">
                  {linkedProjects.map((p) => (
                    <li
                      key={p.id}
                      className="rounded-lg border border-[var(--border-color)] p-3 text-sm"
                    >
                      <p className="font-medium">{p.title}</p>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {p.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="mt-auto pt-4 font-mono text-xs text-ion hover:underline"
            >
              ← Collapse view
            </button>
          </motion.aside>
        ) : (
          <motion.aside
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-color)] p-8 text-center"
          >
            <p className="font-mono text-4xl text-ion/30">◎</p>
            <p className="mt-4 font-mono text-sm text-[var(--text-muted)]">
              Select a planet to reveal expertise and linked projects
            </p>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
