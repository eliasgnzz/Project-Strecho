import React, { useEffect, useRef } from 'react';
import { WORLD_POIS } from '../engine/data/gameCatalogs';
import { EngineSnapshot } from '../engine/useEngine';

interface GameWorldCanvasProps {
  snapshot: EngineSnapshot;
}

const ROAD_PATHS: Array<Array<[number, number]>> = [
  [
    [720, 2380],
    [920, 2060],
    [1120, 1680],
    [1480, 1500],
    [1850, 1320],
    [2200, 1020],
    [2480, 780],
  ],
  [
    [1120, 1680],
    [980, 1180],
    [840, 620],
  ],
  [
    [1850, 1320],
    [1980, 1780],
    [2050, 2150],
  ],
];

export const GameWorldCanvas: React.FC<GameWorldCanvasProps> = ({ snapshot }) => {
  const { engine, settings } = snapshot;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, down: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const scale = settings.graphics.resolutionScale || 1;
      canvas.width = Math.max(320, Math.floor(parent.clientWidth * scale));
      canvas.height = Math.max(240, Math.floor(parent.clientHeight * scale));
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleKeyQuickSlot = (e: KeyboardEvent) => {
      if (engine.inputManager.getContext() !== 'GAMEPLAY') return;
      if (e.key === '0' || e.code === 'Backquote') {
        engine.playerManager.selectHotbarSlot(0);
      } else if (e.key >= '1' && e.key <= '5') {
        engine.playerManager.selectHotbarSlot(parseInt(e.key, 10));
      }
    };
    window.addEventListener('keydown', handleKeyQuickSlot);

    let rafId = 0;

    const renderFrame = (nowMs: number) => {
      const w = canvas.width;
      const h = canvas.height;
      const player = engine.playerManager.getState();
      const camX = player.x - w / 2;
      const camY = player.y - h / 2;

      // Update player aim angle toward cursor when in gameplay
      if (engine.inputManager.getContext() === 'GAMEPLAY') {
        const worldMouseX = camX + mouseRef.current.x;
        const worldMouseY = camY + mouseRef.current.y;
        engine.playerManager.setAimAngle(
          Math.atan2(worldMouseY - player.y, worldMouseX - player.x)
        );
        if (mouseRef.current.down && !engine.buildingManager.getActiveBlueprintId()) {
          engine.combatManager.tryPlayerFire(Date.now());
        }
      }

      // 1. Base Ground (Muted northern pinegrass / tundra)
      ctx.fillStyle = '#18211C';
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(-camX, -camY);

      // Subtle tactical terrain grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 1;
      const startGx = Math.floor(camX / 160) * 160;
      const endGx = camX + w + 160;
      const startGy = Math.floor(camY / 160) * 160;
      const endGy = camY + h + 160;
      ctx.beginPath();
      for (let gx = startGx; gx <= endGx; gx += 160) {
        ctx.moveTo(gx, startGy);
        ctx.lineTo(gx, endGy);
      }
      for (let gy = startGy; gy <= endGy; gy += 160) {
        ctx.moveTo(startGx, gy);
        ctx.lineTo(endGx, gy);
      }
      ctx.stroke();

      // 2. Western Coastal Strait Water & Shoreline
      ctx.fillStyle = '#0D1D2B';
      ctx.beginPath();
      ctx.moveTo(0, Math.max(0, startGy));
      for (let wy = Math.max(0, startGy); wy <= Math.min(3200, endGy); wy += 40) {
        ctx.lineTo(engine.worldManager.getCoastlineX(wy), wy);
      }
      ctx.lineTo(0, Math.min(3200, endGy));
      ctx.closePath();
      ctx.fill();

      // Rocky beach strip
      ctx.strokeStyle = '#333C42';
      ctx.lineWidth = 18;
      ctx.beginPath();
      for (let wy = Math.max(0, startGy); wy <= Math.min(3200, endGy); wy += 40) {
        const cx = engine.worldManager.getCoastlineX(wy);
        if (wy === Math.max(0, startGy)) ctx.moveTo(cx, wy);
        else ctx.lineTo(cx, wy);
      }
      ctx.stroke();

      // 3. Asphalt Roads connecting Strait POIs
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (const path of ROAD_PATHS) {
        ctx.strokeStyle = '#252A30';
        ctx.lineWidth = 46;
        ctx.beginPath();
        path.forEach(([rx, ry], idx) => {
          if (idx === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        });
        ctx.stroke();

        ctx.strokeStyle = 'rgba(217, 160, 60, 0.25)';
        ctx.lineWidth = 2;
        ctx.setLineDash([16, 18]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // 4. POI Ground Pads & Labels
      for (const poi of WORLD_POIS) {
        if (
          poi.x + 300 < camX ||
          poi.x - 300 > camX + w ||
          poi.y + 300 < camY ||
          poi.y - 300 > camY + h
        ) {
          continue;
        }
        ctx.fillStyle =
          poi.kind === 'outpost' || poi.kind === 'bunker'
            ? 'rgba(42, 49, 58, 0.55)'
            : 'rgba(30, 35, 42, 0.35)';
        ctx.beginPath();
        ctx.arc(poi.x, poi.y, 130, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(230, 232, 236, 0.45)';
        ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(poi.name[settings.language], poi.x, poi.y - 140);
      }

      // 5. Loot Crates
      for (const crate of engine.worldManager.getCrates()) {
        if (crate.x < camX - 40 || crate.x > camX + w + 40 || crate.y < camY - 40 || crate.y > camY + h + 40) {
          continue;
        }
        ctx.fillStyle = crate.looted
          ? '#272D35'
          : crate.tier === 'military'
            ? '#3F5A36'
            : crate.tier === 'medical'
              ? '#991B1B'
              : '#78552B';
        ctx.fillRect(crate.x - 11, crate.y - 11, 22, 22);
        ctx.strokeStyle = crate.looted ? '#3B4452' : '#F59E0B';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(crate.x - 11, crate.y - 11, 22, 22);
      }

      // 6. Placed Player Structures
      for (const s of engine.buildingManager.getStructures()) {
        if (s.kind === 'campfire') {
          const flicker = 0.85 + Math.sin(nowMs * 0.015) * 0.15;
          ctx.fillStyle = `rgba(245, 158, 11, ${0.15 * flicker})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 88 * flicker, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#EA580C';
          ctx.beginPath();
          ctx.arc(s.x, s.y, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FACC15';
          ctx.beginPath();
          ctx.arc(s.x, s.y, 5, 0, Math.PI * 2);
          ctx.fill();
        } else if (s.kind === 'beacon') {
          ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
          ctx.beginPath();
          ctx.arc(s.x, s.y, 130, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#F59E0B';
          ctx.beginPath();
          ctx.arc(s.x, s.y, 10, 0, Math.PI * 2);
          ctx.fill();
        } else if (s.kind === 'turret') {
          ctx.fillStyle = '#334155';
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 2;
          ctx.stroke();
        } else {
          ctx.fillStyle = s.kind === 'barricade' ? '#784D2A' : '#475569';
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#1E293B';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      // 7. World Obstacles (Walls, Bunkers, Houses, Trees, Rocks) with Frustum + Ring Culling
      let culledObstacles = 0;
      let drawnEntities = 0;
      for (const obs of engine.worldManager.getObstacles()) {
        if (
          obs.x + obs.w < camX ||
          obs.x > camX + w ||
          obs.y + obs.h < camY ||
          obs.y > camY + h ||
          !engine.worldStreamingManager.isPointInActiveStreamingRing(obs.x, obs.y)
        ) {
          culledObstacles++;
          continue;
        }
        drawnEntities++;
        if (obs.kind === 'tree') {
          const cx = obs.x + obs.w / 2;
          const cy = obs.y + obs.h / 2;
          ctx.fillStyle = 'rgba(0,0,0,0.28)';
          ctx.beginPath();
          ctx.arc(cx + 5, cy + 5, obs.w * 0.65, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#1F3A2B';
          ctx.beginPath();
          ctx.arc(cx, cy, obs.w * 0.62, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#2B4C38';
          ctx.beginPath();
          ctx.arc(cx - 2, cy - 2, obs.w * 0.36, 0, Math.PI * 2);
          ctx.fill();
        } else if (obs.kind === 'rock') {
          ctx.fillStyle = '#3D444D';
          ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
          ctx.strokeStyle = '#242930';
          ctx.lineWidth = 2;
          ctx.strokeRect(obs.x, obs.y, obs.w, obs.h);
        } else {
          ctx.fillStyle = obs.kind === 'bunker' ? '#363E48' : '#4A3A31';
          ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
          ctx.strokeStyle = '#14181E';
          ctx.lineWidth = 2;
          ctx.strokeRect(obs.x, obs.y, obs.w, obs.h);
        }
      }

      // 8. Vehicles
      for (const veh of engine.vehicleManager.getVehicles()) {
        ctx.save();
        ctx.translate(veh.x, veh.y);
        ctx.rotate(veh.angle);
        ctx.fillStyle = veh.kind === 'jeep' ? '#4B5E42' : '#52525B';
        ctx.fillRect(-24, -14, 48, 28);
        ctx.strokeStyle = '#11151B';
        ctx.lineWidth = 2;
        ctx.strokeRect(-24, -14, 48, 28);
        // Windshield
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(6, -10, 9, 20);
        // Headlight glow if occupied or lights on
        if (veh.headlightsOn && player.activeVehicleId === veh.id) {
          const grad = ctx.createRadialGradient(24, 0, 4, 140, 0, 160);
          grad.addColorStop(0, 'rgba(254, 243, 199, 0.35)');
          grad.addColorStop(1, 'rgba(254, 243, 199, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(22, -8);
          ctx.lineTo(240, -70);
          ctx.lineTo(240, 70);
          ctx.lineTo(22, 8);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // 9. Outpost NPCs
      for (const npc of engine.worldManager.getNpcs()) {
        ctx.fillStyle = npc.factionId === 'guardia' ? '#10B981' : '#38BDF8';
        ctx.beginPath();
        ctx.arc(npc.x, npc.y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0B0D10';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#E6E8EC';
        ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(npc.name, npc.x, npc.y - 20);
      }

      // 10. AI Entities (Infected, Wildlife, Raiders, Patrols)
      for (const agent of engine.aiManager.getAgents()) {
        if (
          agent.x < camX - 60 ||
          agent.x > camX + w + 60 ||
          agent.y < camY - 60 ||
          agent.y > camY + h + 60
        ) {
          continue;
        }
        const radius = agent.archetypeId === 'infected_colossus' ? 18 : 12;
        const color =
          agent.faction === 'infected'
            ? agent.archetypeId === 'infected_colossus'
              ? '#7E22CE'
              : agent.archetypeId === 'infected_runner'
                ? '#C084FC'
                : '#9333EA'
            : agent.faction === 'cartel'
              ? '#EF4444'
              : agent.faction === 'guardia'
                ? '#10B981'
                : agent.archetypeId === 'animal_deer'
                  ? '#D97706'
                  : '#94A3B8';

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(agent.x, agent.y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0B0D10';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Health bar when damaged
        if (agent.health < agent.maxHealth) {
          const bw = 28;
          ctx.fillStyle = 'rgba(0,0,0,0.65)';
          ctx.fillRect(agent.x - bw / 2, agent.y - radius - 9, bw, 4);
          ctx.fillStyle = '#EF4444';
          ctx.fillRect(
            agent.x - bw / 2,
            agent.y - radius - 9,
            bw * Math.max(0, agent.health / agent.maxHealth),
            4
          );
        }
      }

      // 11. Player Operator (when on foot)
      if (!player.activeVehicleId) {
        const liftY = player.verticalHeight * 16;
        if (player.flashlightOn) {
          const coneGrad = ctx.createRadialGradient(
            player.x,
            player.y - liftY,
            10,
            player.x + Math.cos(player.aimAngle) * 140,
            player.y - liftY + Math.sin(player.aimAngle) * 140,
            180
          );
          coneGrad.addColorStop(0, 'rgba(253, 230, 138, 0.24)');
          coneGrad.addColorStop(1, 'rgba(253, 230, 138, 0)');
          ctx.fillStyle = coneGrad;
          ctx.beginPath();
          ctx.moveTo(player.x, player.y - liftY);
          ctx.arc(
            player.x,
            player.y - liftY,
            240,
            player.aimAngle - 0.34,
            player.aimAngle + 0.34
          );
          ctx.closePath();
          ctx.fill();
        }

        // Ground shadow under operator (scales down slightly during jump/vault)
        ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
        ctx.beginPath();
        ctx.ellipse(
          player.x,
          player.y + 4,
          Math.max(7, 13 - player.verticalHeight * 4),
          Math.max(5, 9 - player.verticalHeight * 3),
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        ctx.save();
        ctx.translate(player.x, player.y - liftY);
        ctx.rotate(player.aimAngle);

        if (player.isCrouching) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.arc(0, 0, 15, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        const bodyRadius = player.isCrouching ? 10.5 : 13;
        ctx.fillStyle =
          player.movementState === 'VAULT_CLIMB'
            ? '#38BDF8'
            : player.isCrouching
              ? '#D97706'
              : '#F59E0B';
        ctx.beginPath();
        ctx.arc(0, 0, bodyRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0B0D10';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Weapon barrel silhouette (only when armed)
        if (player.equippedWeaponId) {
          ctx.fillStyle = '#CBD5E1';
          ctx.fillRect(bodyRadius - 4, -2.5, 13, 5);
        }
        ctx.restore();
      }

      // 12. Melee Slashes, Projectiles, Particles
      for (const slash of engine.combatManager.getMeleeSlashes()) {
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.75)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(slash.x, slash.y, 44, slash.angle - 0.8, slash.angle + 0.8);
        ctx.stroke();
      }

      ctx.fillStyle = '#FDE047';
      for (const p of engine.combatManager.getProjectiles()) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const pt of engine.combatManager.getParticles()) {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 13. Building Placement Ghost Preview
      const activeBpId = engine.buildingManager.getActiveBlueprintId();
      if (activeBpId) {
        const bp = engine.dataManager.getBlueprint(activeBpId);
        const worldMx = camX + mouseRef.current.x;
        const worldMy = camY + mouseRef.current.y;
        if (bp) {
          const valid = engine.buildingManager.canPlaceAt(activeBpId, worldMx, worldMy);
          ctx.fillStyle = valid ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)';
          ctx.strokeStyle = valid ? '#10B981' : '#EF4444';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(worldMx, worldMy, bp.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      // 13B. Optional 400x400m World Streaming Debug Overlay (toggleable from HUD / Monitor)
      if (engine.worldStreamingManager.isDebugOverlayEnabled()) {
        const predKeys = new Set(engine.worldStreamingManager.getPredictiveKeys());
        for (const quad of engine.worldStreamingManager.getAllQuadrants()) {
          if (
            quad.maxX < camX ||
            quad.minX > camX + w ||
            quad.maxY < camY ||
            quad.minY > camY + h
          ) {
            continue;
          }
          ctx.strokeStyle = predKeys.has(quad.sectorKey)
            ? 'rgba(56, 189, 248, 0.7)'
            : quad.phase === 'READY'
              ? 'rgba(16, 185, 129, 0.55)'
              : 'rgba(245, 158, 11, 0.45)';
          ctx.lineWidth = 2;
          ctx.strokeRect(quad.minX, quad.minY, 400, 400);

          ctx.fillStyle = 'rgba(248, 250, 252, 0.78)';
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'left';
          ctx.fillText(
            `${quad.sectorKey} [${quad.phase}] · ${quad.regionName}`,
            quad.minX + 12,
            quad.minY + 22
          );
        }

        const vel = engine.worldStreamingManager.getVelocityVector();
        if (vel.speed > 15) {
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(player.x, player.y);
          ctx.lineTo(player.x + vel.vx * 1.4, player.y + vel.vy * 1.4);
          ctx.stroke();
        }
      }

      engine.worldStreamingManager.reportRenderFrameStats(culledObstacles, drawnEntities);

      ctx.restore();

      // 14. Regional Biome Lighting, Day/Night & Weather Atmospheric Overlay
      const regionAtmo = engine.worldStreamingManager.getActiveRegionAtmosphere();
      ctx.fillStyle = regionAtmo.tintColorRgba;
      ctx.fillRect(0, 0, w, h);

      const phase = engine.dayNightManager.getCurrentPhase();
      const darknessAlpha =
        phase === 'NIGHT' ? 0.48 : phase === 'DUSK' ? 0.25 : phase === 'DAWN' ? 0.16 : 0;
      if (darknessAlpha > 0) {
        ctx.fillStyle = `rgba(6, 10, 18, ${darknessAlpha})`;
        ctx.fillRect(0, 0, w, h);
      }

      const weather = engine.weatherManager.getCurrentCondition();
      if (weather === 'FOG') {
        const fogAlpha = Math.min(0.24, 0.06 + regionAtmo.fogBias * 0.4);
        ctx.fillStyle = `rgba(148, 163, 184, ${fogAlpha.toFixed(2)})`;
        ctx.fillRect(0, 0, w, h);
      } else if (weather === 'RAIN' || weather === 'STORM') {
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.22)';
        ctx.lineWidth = 1;
        const dropCount = weather === 'STORM' ? 85 : 40;
        ctx.beginPath();
        for (let i = 0; i < dropCount; i++) {
          const rx = ((i * 97 + nowMs * 0.4) % w);
          const ry = ((i * 53 + nowMs * 0.9) % h);
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 6, ry + 16);
        }
        ctx.stroke();
      }

      // 15. Dynamic Tactical Aiming Reticle (Gameplay Only)
      if (engine.inputManager.getContext() === 'GAMEPLAY' && mouseRef.current.x > 0 && mouseRef.current.y > 0) {
        const rx = mouseRef.current.x;
        const ry = mouseRef.current.y;
        const gap =
          player.movementState === 'CROUCH_IDLE' || player.movementState === 'CROUCH_WALK'
            ? 4
            : player.movementState === 'SPRINT' || player.movementState === 'AIRBORNE_JUMP'
              ? 12
              : player.movementState === 'WALK'
                ? 8
                : 6;
        const arm = 7;
        ctx.save();
        ctx.strokeStyle = engine.playerManager.isReloading()
          ? 'rgba(245, 158, 11, 0.85)'
          : player.equippedWeaponId
            ? 'rgba(248, 250, 252, 0.85)'
            : 'rgba(148, 163, 184, 0.7)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(rx - gap - arm, ry);
        ctx.lineTo(rx - gap, ry);
        ctx.moveTo(rx + gap, ry);
        ctx.lineTo(rx + gap + arm, ry);
        ctx.moveTo(rx, ry - gap - arm);
        ctx.lineTo(rx, ry - gap);
        ctx.moveTo(rx, ry + gap);
        ctx.lineTo(rx, ry + gap + arm);
        ctx.stroke();

        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(rx, ry, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyQuickSlot);
    };
  }, [engine, settings.graphics.resolutionScale, settings.language]);

  const getScaledPos = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / Math.max(1, rect.width);
    const scaleY = canvas.height / Math.max(1, rect.height);
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={(e) => {
        const pos = getScaledPos(e.clientX, e.clientY);
        mouseRef.current.x = pos.x;
        mouseRef.current.y = pos.y;
      }}
      onMouseDown={(e) => {
        const pos = getScaledPos(e.clientX, e.clientY);
        mouseRef.current.x = pos.x;
        mouseRef.current.y = pos.y;
        if (e.button === 2) {
          engine.buildingManager.setActiveBlueprintId(null);
          return;
        }
        if (e.button === 0) {
          const activeBpId = engine.buildingManager.getActiveBlueprintId();
          if (activeBpId && canvasRef.current) {
            const player = engine.playerManager.getState();
            const worldX = player.x - canvasRef.current.width / 2 + pos.x;
            const worldY = player.y - canvasRef.current.height / 2 + pos.y;
            engine.buildingManager.placeStructure(activeBpId, worldX, worldY);
            engine.buildingManager.setActiveBlueprintId(null);
          } else {
            mouseRef.current.down = true;
            engine.combatManager.tryPlayerFire(Date.now());
          }
        }
      }}
      onMouseUp={() => {
        mouseRef.current.down = false;
      }}
      onMouseLeave={() => {
        mouseRef.current.down = false;
      }}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        if (!touch) return;
        const pos = getScaledPos(touch.clientX, touch.clientY);
        mouseRef.current.x = pos.x;
        mouseRef.current.y = pos.y;
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (!touch) return;
        const pos = getScaledPos(touch.clientX, touch.clientY);
        mouseRef.current.x = pos.x;
        mouseRef.current.y = pos.y;
      }}
      onContextMenu={(e) => e.preventDefault()}
      className="block w-full h-full cursor-none select-none touch-none"
    />
  );
};
