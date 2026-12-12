/**
 * models.js
 * Shared procedural 3D A-Frame model builders for all 4 AR-CS Flashcards.
 * Used identically by both ar.html (WebAR markers) and preview.html (No-Camera 3D Preview)
 * so there is zero duplicated 3D code and zero external .glb file dependencies.
 */

const ANIM_EVENTS = 'pauseEvents: pause-anim; resumeEvents: resume-anim';

/**
 * Card 0: OSI 7-Layer Model
 * 7 color-coded stacked 3D slabs with labels and an animated glowing data packet
 * traveling up and down to illustrate encapsulation (L7 -> L1) and decapsulation (L1 -> L7).
 */
function buildOsiModel() {
  const layers = [
    { num: 1, name: 'L1 Physical', color: '#ef4444' },
    { num: 2, name: 'L2 Data Link', color: '#f97316' },
    { num: 3, name: 'L3 Network', color: '#f59e0b' },
    { num: 4, name: 'L4 Transport', color: '#22c55e' },
    { num: 5, name: 'L5 Session', color: '#06b6d4' },
    { num: 6, name: 'L6 Presentation', color: '#3b82f6' },
    { num: 7, name: 'L7 Application', color: '#8b5cf6' }
  ];

  const layerMarkup = layers
    .map((layer, i) => {
      const y = (0.14 + i * 0.18).toFixed(2);
      return `
        <a-entity data-osi-layer="${layer.num}" position="0 ${y} 0">
          <a-box width="1.15" height="0.11" depth="0.62" color="${layer.color}"
            material="metalness: 0.25; roughness: 0.35"
            animation__hover="property: position; from: 0 0 0; to: 0 0.015 0; dir: alternate; loop: true; dur: ${1400 + i * 120}; easing: easeInOutSine; ${ANIM_EVENTS}">
          </a-box>
          <a-text value="${layer.name}" align="center" color="#ffffff" width="2.1"
            position="0 0 0.33" side="double"></a-text>
        </a-entity>
      `;
    })
    .join('');

  return `
    <a-entity class="model-root" scale="1 1 1" position="0 0 0"
      animation__spin="property: rotation; to: 0 360 0; loop: true; dur: 18000; easing: linear; ${ANIM_EVENTS}">
      <a-cylinder radius="0.82" height="0.05" position="0 0.025 0" color="#1e293b" material="roughness: 0.6"></a-cylinder>
      ${layerMarkup}
      <!-- Animated encapsulation / decapsulation packet moving vertically along the stack -->
      <a-sphere radius="0.085" color="#38bdf8" material="emissive: #0284c7; emissiveIntensity: 0.7"
        position="0.72 0.16 0"
        animation__flow="property: position; from: 0.72 0.16 0; to: 0.72 1.24 0; dir: alternate; loop: true; dur: 2600; easing: easeInOutQuad; ${ANIM_EVENTS}">
      </a-sphere>
      <a-cylinder radius="0.014" height="1.12" position="0.72 0.70 0" color="#64748b" material="opacity: 0.65; transparent: true"></a-cylinder>
    </a-entity>
  `;
}

/**
 * Card 1: Star Network Topology
 * Central 3D router/switch with a pulsing status LED connected to 4 workstation nodes,
 * with animated packets flowing between the hub and every node.
 */
function buildStarTopologyModel() {
  const nodes = [
    { id: 1, label: 'PC-1', x: 0.9, z: 0, rotY: -90, color: '#38bdf8' },
    { id: 2, label: 'PC-2', x: -0.9, z: 0, rotY: 90, color: '#818cf8' },
    { id: 3, label: 'PC-3', x: 0, z: 0.9, rotY: 180, color: '#34d399' },
    { id: 4, label: 'PC-4', x: 0, z: -0.9, rotY: 0, color: '#f472b6' }
  ];

  const nodesMarkup = nodes
    .map((node, i) => {
      const midX = (node.x / 2).toFixed(2);
      const midZ = (node.z / 2).toFixed(2);
      const isXAxis = node.x !== 0;
      const linkRot = isXAxis ? '0 0 90' : '90 0 0';

      return `
        <a-entity data-star-node="${node.id}">
          <!-- Dedicated link cable -->
          <a-cylinder radius="0.018" height="0.86" position="${midX} 0.18 ${midZ}" rotation="${linkRot}" color="#94a3b8"></a-cylinder>
          <!-- Workstation node -->
          <a-entity position="${node.x} 0.22 ${node.z}" rotation="0 ${node.rotY} 0">
            <a-box width="0.28" height="0.22" depth="0.22" color="${node.color}" material="metalness: 0.2; roughness: 0.35"></a-box>
            <a-box width="0.22" height="0.14" depth="0.02" position="0 0.02 0.115" color="#0f172a"></a-box>
            <a-text value="${node.label}" align="center" color="#f8fafc" width="1.6" position="0 0.23 0" side="double"></a-text>
          </a-entity>
          <!-- Animated data packet traveling between central router and node -->
          <a-sphere radius="0.055" color="#fde047" material="emissive: #eab308; emissiveIntensity: 0.7"
            position="0 0.22 0"
            animation__pkt="property: position; from: 0 0.22 0; to: ${node.x} 0.22 ${node.z}; dir: alternate; loop: true; dur: ${1400 + i * 250}; easing: easeInOutSine; ${ANIM_EVENTS}">
          </a-sphere>
        </a-entity>
      `;
    })
    .join('');

  return `
    <a-entity class="model-root" scale="1 1 1" position="0 0 0"
      animation__spin="property: rotation; to: 0 360 0; loop: true; dur: 22000; easing: linear; ${ANIM_EVENTS}">
      <a-cylinder radius="1.15" height="0.04" position="0 0.02 0" color="#1e293b" material="roughness: 0.65"></a-cylinder>
      <!-- Central Router / Switch -->
      <a-cylinder radius="0.24" height="0.28" position="0 0.18 0" color="#6366f1" material="metalness: 0.35; roughness: 0.3"></a-cylinder>
      <a-sphere radius="0.06" position="0 0.36 0" color="#22c55e" material="emissive: #22c55e; emissiveIntensity: 0.8"
        animation__pulse="property: scale; from: 0.85 0.85 0.85; to: 1.35 1.35 1.35; dir: alternate; loop: true; dur: 900; ${ANIM_EVENTS}">
      </a-sphere>
      <a-text value="ROUTER / SWITCH" align="center" color="#ffffff" width="2.0" position="0 0.54 0" side="double"></a-text>
      ${nodesMarkup}
    </a-entity>
  `;
}

/**
 * Card 2: Firewall & Packet Filtering
 * Translucent glowing firewall wall between external traffic and an internal server.
 * Green legitimate packets pass through; red malicious packets are blocked and bounced back.
 */
function buildFirewallModel() {
  return `
    <a-entity class="model-root" scale="1 1 1" position="0 0 0"
      animation__sway="property: rotation; from: 0 -18 0; to: 0 18 0; dir: alternate; loop: true; dur: 6500; easing: easeInOutSine; ${ANIM_EVENTS}">
      <a-box width="2.0" height="0.05" depth="0.95" position="0 0.025 0" color="#1e293b"></a-box>

      <!-- External / Internet Source -->
      <a-entity position="-0.78 0.32 0">
        <a-sphere radius="0.18" color="#38bdf8" material="wireframe: false; metalness: 0.2; roughness: 0.4"></a-sphere>
        <a-text value="INTERNET" align="center" color="#e0f2fe" width="1.7" position="0 0.30 0" side="double"></a-text>
      </a-entity>

      <!-- Central Firewall Barrier -->
      <a-entity position="0 0.42 0">
        <a-box width="0.10" height="0.72" depth="0.78" color="#f97316"
          material="opacity: 0.72; transparent: true; emissive: #ea580c; emissiveIntensity: 0.45"
          animation__shield="property: material.opacity; from: 0.55; to: 0.85; dir: alternate; loop: true; dur: 1200; ${ANIM_EVENTS}">
        </a-box>
        <a-text value="FIREWALL" align="center" color="#ffedd5" width="2.1" position="0 0.46 0" side="double"></a-text>
      </a-entity>

      <!-- Protected Internal Server -->
      <a-entity position="0.78 0.36 0">
        <a-box width="0.28" height="0.56" depth="0.32" color="#334155" material="metalness: 0.4; roughness: 0.3"></a-box>
        <a-box width="0.20" height="0.04" depth="0.33" position="0 0.14 0" color="#34d399"></a-box>
        <a-box width="0.20" height="0.04" depth="0.33" position="0 0.02 0" color="#34d399"></a-box>
        <a-text value="SERVER" align="center" color="#dcfce7" width="1.7" position="0 0.40 0" side="double"></a-text>
      </a-entity>

      <!-- Allowed Green Legitimate Packet (passes straight through firewall to server) -->
      <a-sphere data-packet="allow" radius="0.065" color="#22c55e"
        material="emissive: #16a34a; emissiveIntensity: 0.8"
        position="-0.62 0.44 0.16"
        animation__pass="property: position; from: -0.62 0.44 0.16; to: 0.62 0.44 0.16; loop: true; dur: 2200; easing: linear; ${ANIM_EVENTS}">
      </a-sphere>

      <!-- Blocked Red Malicious Packet (hits firewall and bounces back) -->
      <a-octahedron data-packet="block" radius="0.075" color="#ef4444"
        material="emissive: #dc2626; emissiveIntensity: 0.85"
        position="-0.62 0.24 -0.16"
        animation__reject="property: position; from: -0.62 0.24 -0.16; to: -0.10 0.24 -0.16; dir: alternate; loop: true; dur: 1100; easing: easeOutCubic; ${ANIM_EVENTS}">
      </a-octahedron>
    </a-entity>
  `;
}

/**
 * Card 3: CPU Architecture
 * Motherboard base with Control Unit (CU), ALU, Registers, and RAM connected by bus lanes,
 * with animated fetch-decode-execute signal pulses moving between components.
 */
function buildCpuModel() {
  return `
    <a-entity class="model-root" scale="1 1 1" position="0 0 0"
      animation__spin="property: rotation; to: 0 360 0; loop: true; dur: 20000; easing: linear; ${ANIM_EVENTS}">
      <!-- Motherboard PCB Base -->
      <a-box width="1.65" height="0.06" depth="1.25" position="0 0.03 0" color="#064e3b" material="roughness: 0.6"></a-box>

      <!-- Control Unit (CU) -->
      <a-entity position="-0.45 0.24 -0.25">
        <a-box width="0.52" height="0.28" depth="0.38" color="#3b82f6" material="metalness: 0.3; roughness: 0.3"></a-box>
        <a-text value="Control Unit" align="center" color="#ffffff" width="1.5" position="0 0.24 0" side="double"></a-text>
      </a-entity>

      <!-- Arithmetic Logic Unit (ALU) -->
      <a-entity position="0.45 0.24 -0.25">
        <a-box width="0.52" height="0.28" depth="0.38" color="#f59e0b" material="metalness: 0.3; roughness: 0.3"></a-box>
        <a-text value="ALU" align="center" color="#ffffff" width="1.6" position="0 0.24 0" side="double"></a-text>
      </a-entity>

      <!-- Registers -->
      <a-entity position="0 0.18 0.32">
        <a-box width="0.62" height="0.18" depth="0.26" color="#a855f7" material="metalness: 0.3; roughness: 0.3"></a-box>
        <a-text value="Registers" align="center" color="#ffffff" width="1.5" position="0 0.19 0" side="double"></a-text>
      </a-entity>

      <!-- RAM Module -->
      <a-entity position="-0.62 0.22 0.36">
        <a-box width="0.28" height="0.26" depth="0.32" color="#10b981" material="metalness: 0.25; roughness: 0.35"></a-box>
        <a-text value="RAM" align="center" color="#ffffff" width="1.5" position="0 0.22 0" side="double"></a-text>
      </a-entity>

      <!-- System Bus Traces -->
      <a-box width="0.90" height="0.02" depth="0.04" position="0 0.075 -0.25" color="#fbbf24"></a-box>
      <a-box width="0.04" height="0.02" depth="0.58" position="-0.45 0.075 0.04" color="#38bdf8"></a-box>
      <a-box width="0.04" height="0.02" depth="0.58" position="0.45 0.075 0.04" color="#34d399"></a-box>

      <!-- Fetch Pulse: RAM -> Control Unit -->
      <a-sphere radius="0.05" color="#38bdf8" material="emissive: #0284c7; emissiveIntensity: 0.85"
        position="-0.45 0.12 0.32"
        animation__fetch="property: position; from: -0.45 0.12 0.32; to: -0.45 0.12 -0.25; loop: true; dur: 1600; easing: linear; ${ANIM_EVENTS}">
      </a-sphere>

      <!-- Execute Pulse: Control Unit -> ALU -->
      <a-sphere radius="0.05" color="#fde047" material="emissive: #eab308; emissiveIntensity: 0.85"
        position="-0.45 0.12 -0.25"
        animation__exec="property: position; from: -0.45 0.12 -0.25; to: 0.45 0.12 -0.25; loop: true; dur: 1600; easing: linear; ${ANIM_EVENTS}">
      </a-sphere>
    </a-entity>
  `;
}

/**
 * Returns A-Frame HTML markup for the specified card ID (0–3).
 */
export function buildModelMarkup(cardId) {
  switch (Number(cardId)) {
    case 0:
      return buildOsiModel();
    case 1:
      return buildStarTopologyModel();
    case 2:
      return buildFirewallModel();
    case 3:
      return buildCpuModel();
    default:
      throw new RangeError(`No procedural 3D model defined for card ID: ${cardId}`);
  }
}

/**
 * Mounts a procedural 3D model inside a target A-Frame container element.
 */
export function mountModel(containerEl, cardId) {
  containerEl.innerHTML = buildModelMarkup(cardId);
  return containerEl.querySelector('.model-root');
}

/**
 * Pauses or resumes all A-Frame animations inside the given container.
 */
export function setModelPaused(containerEl, isPaused) {
  if (!containerEl) return;
  const root = containerEl.querySelector('.model-root');
  if (root && root.dataset) {
    root.dataset.paused = String(Boolean(isPaused));
  }
  const eventName = isPaused ? 'pause-anim' : 'resume-anim';
  const animatedEls = containerEl.querySelectorAll('[animation], [animation__spin], [animation__flow], [animation__hover], [animation__pkt], [animation__pulse], [animation__sway], [animation__shield], [animation__pass], [animation__reject], [animation__fetch], [animation__exec], .model-root');
  for (const el of animatedEls) {
    if (typeof el.emit === 'function') {
      el.emit(eventName, null, false);
    }
  }
}

/**
 * Applies a uniform 3D scale factor to the mounted model root.
 */
export function setModelScale(containerEl, scale) {
  if (!containerEl) return;
  const root = containerEl.querySelector('.model-root');
  if (root) {
    const s = Number(scale);
    root.setAttribute('scale', `${s} ${s} ${s}`);
  }
}
