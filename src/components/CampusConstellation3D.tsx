"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { MapPin, Sparkles, Users } from "lucide-react";
import { CAMPUS_NODES, type CampusNode } from "@/lib/data";

const REGION_COLOR: Record<CampusNode["region"], number> = {
  North: 0x6d4aff,
  South: 0x10b981,
  West: 0xf59e0b,
  East: 0x38bdf8,
};

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  // Center India (~21N, 78E) toward camera front for clear node visibility
  const normLat = ((lat - 21) * Math.PI) / 42;
  const normLng = ((lng - 78) * Math.PI) / 42;
  const x = radius * Math.cos(normLat) * Math.sin(normLng);
  const y = radius * Math.sin(normLat);
  const z = radius * Math.cos(normLat) * Math.cos(normLng);
  return new THREE.Vector3(x, y, z);
}

export function CampusConstellation3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedNode, setSelectedNode] = useState<CampusNode>(CAMPUS_NODES[0]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      container.innerHTML =
        '<div class="flex h-full items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 text-center text-sm text-[var(--text-muted)]">3D WebGL unavailable in this browser — select any campus node below to inspect chapter telemetry.</div>';
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 400;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 5.4);

    const group = new THREE.Group();
    scene.add(group);

    // Core wireframe globe
    const sphereGeo = new THREE.IcosahedronGeometry(1.78, 2);
    const wireGeo = new THREE.WireframeGeometry(sphereGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x6d4aff,
      transparent: true,
      opacity: 0.22,
    });
    const wireframe = new THREE.LineSegments(wireGeo, wireMat);
    group.add(wireframe);

    // Inner core glow sphere
    const innerGeo = new THREE.SphereGeometry(0.75, 24, 24);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x6d4aff,
      transparent: true,
      opacity: 0.16,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerCore);

    // Orbital ring
    const ringGeo = new THREE.TorusGeometry(2.25, 0.012, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.35,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.4;
    ring.rotation.y = Math.PI / 9;
    group.add(ring);

    // Starfield particles
    const starCount = 140;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 9;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.035,
      transparent: true,
      opacity: 0.55,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Campus nodes + connecting filaments
    const nodeMeshes: THREE.Mesh[] = [];
    const nodeVectors = CAMPUS_NODES.map((node) => latLngToVector3(node.lat, node.lng, 1.88));
    const nodeGeo = new THREE.SphereGeometry(0.11, 18, 18);
    const haloGeo = new THREE.SphereGeometry(0.19, 14, 14);

    CAMPUS_NODES.forEach((node, idx) => {
      const pos = nodeVectors[idx];
      const color = REGION_COLOR[node.region];

      const mat = new THREE.MeshBasicMaterial({ color });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.copy(pos);
      mesh.userData = { nodeId: node.id };
      group.add(mesh);
      nodeMeshes.push(mesh);

      const haloMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.28,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.copy(pos);
      group.add(halo);

      // Connect each campus to core and neighbor
      const nextPos = nodeVectors[(idx + 1) % nodeVectors.length];
      const arcCurve = new THREE.QuadraticBezierCurve3(
        pos,
        pos.clone().add(nextPos).multiplyScalar(0.68),
        nextPos
      );
      const arcPoints = arcCurve.getPoints(20);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
      const arcMat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.35,
      });
      group.add(new THREE.Line(arcGeo, arcMat));
    });

    // Pointer interaction (drag + click raycast)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.15;
    let targetRotX = 0.1;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      targetRotY += dx * 0.008;
      targetRotX = Math.max(-0.65, Math.min(0.65, targetRotX + dy * 0.006));
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.abs(e.clientX - prevX) + Math.abs(e.clientY - prevY);
      isDragging = false;
      if (moved < 6) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(nodeMeshes);
        if (hits.length > 0) {
          const hitId = hits[0].object.userData.nodeId as string;
          const found = CAMPUS_NODES.find((n) => n.id === hitId);
          if (found) setSelectedNode(found);
        }
      }
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isDragging) {
        targetRotY += 0.0022;
      }
      group.rotation.y += (targetRotY - group.rotation.y) * 0.08;
      group.rotation.x += (targetRotX - group.rotation.x) * 0.08;
      ring.rotation.z += 0.003;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      sphereGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      nodeGeo.dispose();
      haloGeo.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div id="constellation" className="nexus-card relative overflow-hidden p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#6D4AFF]/40 bg-[#6D4AFF]/15 px-3 py-1 text-xs font-semibold text-[#9a82ff]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Interactive 3D Campus Constellation • Drag or Click Node</span>
        </div>
        <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
          45+ Campuses • 4 Regions
        </span>
      </div>

      <div
        ref={mountRef}
        aria-label="3D interactive campus network globe"
        className="h-[320px] w-full cursor-grab active:cursor-grabbing sm:h-[360px]"
      />

      <div className="mt-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <MapPin className="h-3.5 w-3.5" />
              <span>
                {selectedNode.city} • {selectedNode.region} Zone
              </span>
            </div>
            <h3 className="mt-1 font-display text-base font-bold">{selectedNode.name}</h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">{selectedNode.highlight}</p>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-[#6D4AFF]/15 px-2.5 py-1.5 text-xs font-bold text-[#9a82ff]">
            <Users className="h-3.5 w-3.5" />
            <span>{selectedNode.members} Members</span>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {selectedNode.activeCircles.map((circle) => (
            <span
              key={circle}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
            >
              {circle}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Select campus node">
        {CAMPUS_NODES.map((node) => {
          const active = node.id === selectedNode.id;
          const shortLabel = node.name.split(" ")[0] + " • " + (node.city === "New Delhi" ? "Delhi" : node.city.split(" ")[0]);
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNode(node)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? "bg-[#6D4AFF] text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[#6D4AFF]"
              }`}
            >
              {shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
