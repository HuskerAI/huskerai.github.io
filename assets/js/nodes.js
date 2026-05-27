// Neural network animated background
// Nodes arranged in layers with data pulses flowing through connections
(function() {
  const canvas = document.getElementById('node-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height, layers, connections, pulses;

  const CONFIG = {
    layerCount: 5,
    nodesPerLayer: [4, 6, 8, 6, 3],
    nodeRadius: 4,
    edgeAlpha: 0.12,
    pulseSpeed: 1.5,
    pulseInterval: 500,
    nodeColor: { r: 208, g: 0, b: 0 },
    nodeDrift: 0.4,
    connectionProbability: 0.6
  };

  let lastPulseTime = 0;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    createNetwork();
  }

  function createNetwork() {
    layers = [];
    connections = [];
    pulses = [];

    const layerSpacing = width / (CONFIG.layerCount + 1);

    for (let l = 0; l < CONFIG.layerCount; l++) {
      const layer = [];
      const count = CONFIG.nodesPerLayer[l];
      const x = layerSpacing * (l + 1);
      const nodeSpacing = height / (count + 1);

      for (let n = 0; n < count; n++) {
        layer.push({
          x: x + (Math.random() - 0.5) * 30,
          y: nodeSpacing * (n + 1) + (Math.random() - 0.5) * 20,
          baseX: x,
          baseY: nodeSpacing * (n + 1),
          vx: (Math.random() - 0.5) * CONFIG.nodeDrift,
          vy: (Math.random() - 0.5) * CONFIG.nodeDrift,
          phase: Math.random() * Math.PI * 2,
          layer: l
        });
      }
      layers.push(layer);
    }

    // Create connections between adjacent layers
    for (let l = 0; l < CONFIG.layerCount - 1; l++) {
      for (const nodeA of layers[l]) {
        for (const nodeB of layers[l + 1]) {
          if (Math.random() < CONFIG.connectionProbability) {
            connections.push({ from: nodeA, to: nodeB });
          }
        }
      }
    }
  }

  function spawnPulse() {
    if (connections.length === 0) return;
    const conn = connections[Math.floor(Math.random() * connections.length)];
    pulses.push({
      from: conn.from,
      to: conn.to,
      progress: 0,
      speed: CONFIG.pulseSpeed + Math.random() * 0.5
    });
  }

  function update(timestamp) {
    // Spawn new pulses
    if (timestamp - lastPulseTime > CONFIG.pulseInterval) {
      if (Math.random() < 0.6) {
        spawnPulse();
      }
      lastPulseTime = timestamp;
    }

    // Update node positions (gentle drift)
    for (const layer of layers) {
      for (const node of layer) {
        node.phase += 0.01;
        node.x += node.vx;
        node.y += node.vy;

        // Drift back toward base position
        const dx = node.baseX - node.x;
        const dy = node.baseY - node.y;
        node.vx += dx * 0.001;
        node.vy += dy * 0.001;

        // Damping
        node.vx *= 0.99;
        node.vy *= 0.99;
      }
    }

    // Update pulses
    for (let i = pulses.length - 1; i >= 0; i--) {
      pulses[i].progress += pulses[i].speed / 100;
      if (pulses[i].progress > 1) {
        pulses.splice(i, 1);
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw connections
    for (const conn of connections) {
      ctx.beginPath();
      ctx.moveTo(conn.from.x, conn.from.y);
      ctx.lineTo(conn.to.x, conn.to.y);
      ctx.strokeStyle = `rgba(208, 0, 0, ${CONFIG.edgeAlpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Draw pulses traveling along connections
    for (const pulse of pulses) {
      const x = pulse.from.x + (pulse.to.x - pulse.from.x) * pulse.progress;
      const y = pulse.from.y + (pulse.to.y - pulse.from.y) * pulse.progress;
      const alpha = Math.sin(pulse.progress * Math.PI);

      // Pulse glow
      const grad = ctx.createRadialGradient(x, y, 0, x, y, 8);
      grad.addColorStop(0, `rgba(208, 0, 0, ${0.8 * alpha})`);
      grad.addColorStop(1, `rgba(208, 0, 0, 0)`);
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Pulse core
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(208, 50, 50, ${alpha})`;
      ctx.fill();
    }

    // Draw nodes
    for (const layer of layers) {
      for (const node of layer) {
        const pulse = 0.6 + 0.4 * Math.sin(node.phase);

        // Node glow
        ctx.beginPath();
        ctx.arc(node.x, node.y, CONFIG.nodeRadius * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(208, 0, 0, ${0.08 * pulse})`;
        ctx.fill();

        // Node body
        ctx.beginPath();
        ctx.arc(node.x, node.y, CONFIG.nodeRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(208, 0, 0, ${0.5 + 0.3 * pulse})`;
        ctx.fill();

        // Node highlight
        ctx.beginPath();
        ctx.arc(node.x, node.y, CONFIG.nodeRadius * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 120, 120, ${0.3 * pulse})`;
        ctx.fill();
      }
    }
  }

  function animate(timestamp) {
    update(timestamp);
    draw();
    requestAnimationFrame(animate);
  }

  function init() {
    resize();
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  init();
})();

// Mobile nav toggle (runs on all pages)
(function() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen);
    });
  }
})();
