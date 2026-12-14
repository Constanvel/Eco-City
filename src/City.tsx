import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { district, sites } from "./district";
import { spots, reduced } from "./catalog";
import type { SceneProps } from "./Explorer";

function Stage({
  action,
  selected,
  choose,
  visible,
  light,
  paused,
  growth,
  markers,
  spotlight,
  onMove,
  fail,
}: SceneProps & { markers: HTMLButtonElement[] }) {
  const { camera, gl, invalidate, size, setDpr } = useThree();
  useEffect(() => {
    if (camera instanceof T.PerspectiveCamera) {
      camera.fov = size.width < 680 ? 55 : 37;
      camera.updateProjectionMatrix();
      invalidate();
    }
  }, [size.width, camera, invalidate]);
  const model = useMemo(() => district(light, growth), [light, growth]);
  const orbit = useMemo(() => new OrbitControls(camera), [camera]);
  const fly = useRef<null | {
    start: T.Spherical;
    end: T.Spherical;
    origin: T.Vector3;
    target: T.Vector3;
    time: number;
  }>(null);
  const time = useRef(0);
  const running = useRef(false);
  const pending = useRef(0);
  const focus = selected ? sites[spots.indexOf(selected)] : null;
  useEffect(() => {
    const el = gl.domElement;
    orbit.connect(el);
    orbit.maxPolarAngle = 1.32;
    orbit.minPolarAngle = 0.35;
    orbit.minDistance = 16;
    orbit.maxDistance = 104;
    orbit.maxTargetRadius = 40;
    orbit.screenSpacePanning = false;
    orbit.enableDamping = !reduced();
    orbit.dampingFactor = 0.2;
    const redraw = () => invalidate();
    const cancel = () => {
      fly.current = null;
    };
    orbit.addEventListener("start", cancel);
    orbit.addEventListener("change", redraw);
    el.addEventListener("webglcontextlost", fail);
    return () => {
      orbit.removeEventListener("start", cancel);
      orbit.removeEventListener("change", redraw);
      orbit.dispose();
      el.removeEventListener("webglcontextlost", fail);
    };
  }, [orbit, gl, invalidate, fail]);
  useEffect(() => {
    if (!onMove) return;
    // Only acknowledge a change following an OrbitControls gesture, not a fly-to.
    const listen = () => orbit.addEventListener("change", onMove);
    orbit.addEventListener("start", listen);
    return () => {
      orbit.removeEventListener("start", listen);
      orbit.removeEventListener("change", onMove);
    };
  }, [orbit, onMove]);
  useEffect(() => () => model.dispose(), [model]);
  useEffect(() => {
    gl.shadowMap.enabled = !light;
    gl.shadowMap.autoUpdate = false;
    gl.shadowMap.needsUpdate = true;
    invalidate();
    model.animate(time.current);
  }, [gl, light, invalidate, model]);
  useEffect(() => {
    orbit.enableDamping = !reduced();
    if (paused) return;
    let visible = false;
    let timer: number | undefined;
    const sync = () => {
      window.clearInterval(timer);
      running.current = visible && !document.hidden;
      // The first frame after suspension includes the hidden interval.
      pending.current = -1;
      if (running.current)
        timer = window.setInterval(invalidate, light ? 100 : 50);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    document.addEventListener("visibilitychange", sync);
    observer.observe(gl.domElement);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.clearInterval(timer);
      running.current = false;
    };
  }, [gl, light, invalidate, paused, orbit]);
  useEffect(() => {
    let restore: number | undefined;
    function moving() {
      if (restore === undefined) {
        model.motion(true);
        setDpr(light ? 0.55 : 0.68);
      }
      clearTimeout(restore);
      restore = window.setTimeout(() => {
        model.motion(false);
        setDpr(light ? 0.72 : Math.min(window.devicePixelRatio, 1.5));
        restore = undefined;
        invalidate();
      }, 240);
    }
    orbit.addEventListener("change", moving);
    return () => {
      orbit.removeEventListener("change", moving);
      clearTimeout(restore);
    };
  }, [orbit, light, model, setDpr, invalidate]);
  const initialized = useRef(false);
  useEffect(() => {
    const damping = orbit.enableDamping;
    orbit.enableDamping = false;
    orbit.update();
    orbit.enableDamping = damping;
    const cmd = action.value,
      origin = orbit.target.clone(),
      from = camera.position.clone();
    const target = origin.clone();
    let to = from.clone();
    if (cmd === "reset") {
      target.set(-6, 3, 6);
      to.set(26, 37, 60);
    } else if (typeof cmd === "string") {
      const offset = from.clone().sub(origin);
      to = target
        .clone()
        .add(
          offset.setLength(
            T.MathUtils.clamp(
              offset.length() * (cmd === "in" ? 0.74 : 1.35),
              16,
              104,
            ),
          ),
        );
    } else {
      const [x, z] = sites[spots.indexOf(cmd)];
      target.set(x, 2, z);
      // Look along the open street to keep the sorting bays clear of the towers.
      const sorting = cmd.key === "sorting";
      if (gl.domElement.clientWidth > 850)
        target.add(new T.Vector3(-3, 0, sorting ? -1.5 : 2));
      to = target
        .clone()
        .add(sorting ? new T.Vector3(-7, 15, 15) : new T.Vector3(13, 14, 20));
    }
    // Shortest arc keeps the camera above roofs even after a half turn.
    const start = new T.Spherical().setFromVector3(from.sub(origin));
    const end = new T.Spherical().setFromVector3(to.sub(target));
    end.theta =
      start.theta +
      Math.atan2(
        Math.sin(end.theta - start.theta),
        Math.cos(end.theta - start.theta),
      );
    fly.current = {
      start,
      end,
      origin,
      target,
      time: initialized.current && !reduced() ? 0 : 1,
    };
    initialized.current = true;
    invalidate();
  }, [action, camera, orbit, invalidate, gl]);
  const lastView = useRef(new T.Matrix4());
  const lastProjection = useRef(new T.Matrix4());
  const projection = useMemo(() => new T.Vector3(), []);
  const dirty = useRef(true);
  useEffect(() => {
    dirty.current = true;
    invalidate();
  }, [selected, visible, invalidate, size, spotlight]);
  useFrame((_, delta) => {
    const tween = fly.current;
    if (tween) {
      tween.time = Math.min(1, tween.time + Math.min(delta, 0.23) * 1.35);
      const t = 1 - (1 - tween.time) ** 3;
      orbit.target.lerpVectors(tween.origin, tween.target, t);
      const { start, end } = tween;
      camera.position
        .setFromSphericalCoords(
          T.MathUtils.lerp(start.radius, end.radius, t),
          T.MathUtils.lerp(start.phi, end.phi, t),
          T.MathUtils.lerp(start.theta, end.theta, t),
        )
        .add(orbit.target);
      if (tween.time === 1) fly.current = null;
      else invalidate();
    }
    orbit.update();
    camera.updateMatrixWorld();
    if (running.current) {
      const interval = light ? 0.094 : 0.044;
      pending.current =
        pending.current < 0 ? 0 : pending.current + Math.min(0.2, delta);
      if (pending.current >= interval) {
        time.current += pending.current;
        pending.current = 0;
        model.animate(time.current);
      }
    }
    if (
      !dirty.current &&
      lastView.current.equals(camera.matrixWorld) &&
      lastProjection.current.equals(camera.projectionMatrix)
    )
      return;
    lastView.current.copy(camera.matrixWorld);
    lastProjection.current.copy(camera.projectionMatrix);
    dirty.current = false;
    const occupied: { x: number; y: number; width: number }[] = [];
    let highlight = spotlight;
    sites.forEach(([x, z, h], i) => {
      const v = projection
          .set(x, i === 6 && growth >= 2 ? 7 : h, z)
          .project(camera),
        el = markers[i];
      if (!el) return;
      el.style.transform =
        "translate(" +
        ((1 + v.x) * size.width) / 2 +
        "px," +
        ((1 - v.y) * size.height) / 2 +
        "px) translate(-50%,-100%)";
      const px = ((1 + v.x) * size.width) / 2,
        py = ((1 - v.y) * size.height) / 2;
      const underTools =
        px > size.width - (size.width <= 850 ? 85 : 190) &&
        py > size.height - 320;
      const edge = size.width <= 850 ? (i === 1 || selected ? 66 : 23) : 85;
      const overlaps = occupied.some(
        (p) => Math.abs(p.x - px) < p.width + edge && Math.abs(p.y - py) < 53,
      );
      el.style.visibility =
        px < edge ||
        px > size.width - edge ||
        py < 75 ||
        (!selected &&
          py < (size.width <= 850 ? 230 : 259) &&
          px <
            (size.width <= 850
              ? 375
              : Math.max(size.width * 0.055, (size.width - 1340) / 2) + 448)) ||
        py > size.height ||
        overlaps ||
        underTools ||
        (!selected &&
          px < (size.width <= 850 ? 280 : 430) &&
          py > size.height - 125) ||
        (!selected && px > size.width - 340 && py < 165 && size.width > 850) ||
        v.z > 1
          ? "hidden"
          : "visible";
      const shown = !el.hidden && el.style.visibility === "visible";
      if (shown) occupied.push({ x: px, y: py, width: edge });
      // Reuse visibility and collision checks rather than measuring the DOM per frame.
      if (highlight && shown && px > 40 && px < size.width - 40) {
        el.toggleAttribute("data-beacon", true);
        highlight = false;
      } else if (el.hasAttribute("data-beacon"))
        el.removeAttribute("data-beacon");
    });
  });
  return (
    <>
      <fog attach="fog" args={["#e0f2f6", 67, 146]} />
      <hemisphereLight args={["#fffdfa", "#c3dccc", 1.68]} />
      <directionalLight
        position={[-44, 60, 28]}
        intensity={2.55}
        color="#fff3db"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-68}
        shadow-camera-right={68}
        shadow-camera-top={68}
        shadow-camera-bottom={-68}
        shadow-camera-far={180}
        shadow-normalBias={0.064}
        shadow-bias={-0.0002}
      />
      <primitive object={model.city} />
      {sites.map(
        ([x, z, h], i) =>
          visible.includes(spots[i]) && (
            <mesh
              key={i}
              position={[x, h / 2, z]}
              onClick={(e) => {
                if (e.delta < 5) {
                  e.stopPropagation();
                  choose(spots[i]);
                }
              }}
              onPointerOver={() => (gl.domElement.style.cursor = "pointer")}
              onPointerOut={() => (gl.domElement.style.cursor = "grab")}
            >
              <boxGeometry args={[11, h, 9]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
          ),
      )}
      {focus && (
        <mesh
          position={[focus[0], 0.55, focus[1]]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[6.1, 6.55, 80]} />
          <meshBasicMaterial color="#e9ff69" side={T.DoubleSide} />
        </mesh>
      )}
    </>
  );
}

export default function City(props: SceneProps) {
  const markers = useRef<HTMLButtonElement[]>([]);
  const [available] = useState(() => {
    const context = document.createElement("canvas").getContext("webgl2");
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!context;
  });
  useEffect(() => {
    if (!available) props.fail();
  }, [available, props]);
  if (!available) return null;
  return (
    <>
      <Canvas
        frameloop="demand"
        shadows="soft"
        gl={{ antialias: window.innerWidth > 850, alpha: true }}
        dpr={props.light ? 0.72 : [1, 1.5]}
        camera={{ position: [32, 36, 54], near: 1, far: 280, fov: 37 }}
      >
        <Stage {...props} markers={markers.current} />
      </Canvas>
      {spots.map((s, i) => (
        <button
          ref={(el) => {
            if (el) markers.current[i] = el;
          }}
          className={"marker " + (props.selected === s ? "current" : "")}
          key={s.key}
          aria-label={s.title}
          hidden={
            !props.visible.includes(s) ||
            (!!props.selected && s !== props.selected)
          }
          onClick={() => props.choose(s)}
        >
          <span>
            <i style={{ background: s.color }}>
              <s.icon />
            </i>
            <b>{s.title}</b>
          </span>
        </button>
      ))}
    </>
  );
}
