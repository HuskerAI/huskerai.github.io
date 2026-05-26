// Animated network nodes background for hero section
(function() {
  const canvas = document.getElementById('node-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height, nodes, animationId;

  const CONFIG = {
    nodeCount: 50,
    connectionDistance: 150,
    nodeSpeed: 0.3,
    nodeMinRadius: 2,
    nodeMaxRadius: 4,
    nodeColor: 'rgba(208, 0, 0, 0.6)',
    edgeColor: 'rgba(208, 0, 0, 0.15)',
    pulseSpeed: 0.02
  };

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  function createNodes() {
    nodes = [];
    for (let i = 0; i < CONFIG.nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * CONFIG.nodeSpeed,
        vy: (Math.random() - 0.5) * CONFIG.nodeSpeed,
        radius: CONFIG.nodeMinRadius + Math.random() * (CONFIG.nodeMaxRadius - CONFIG.nodeMinRadius),
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function update() {
    for (const node of nodes) {
      node.x += node.vx;
      node.y += node.vy;
      node.phase += CONFIG.pulseSpeed;

      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;

      node.x = Math.max(0, Math.min(width, node.x));
      node.y = Math.max(0, Math.min(height, node.y));
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw edges
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONFIG.connectionDistance) {
          const alpha = 1 - (dist / CONFIG.connectionDistance);
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(208, 0, 0, ${0.12 * alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    for (const node of nodes) {
      const pulse = 0.5 + 0.5 * Math.sin(node.phase);
      const alpha = 0.4 + 0.4 * pulse;
      const r = node.radius * (0.9 + 0.2 * pulse);

      ctx.beginPath();
      ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(208, 0, 0, ${alpha})`;
      ctx.fill();

      // Glow
      ctx.beginPath();
      ctx.arc(node.x, node.y, r * 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(208, 0, 0, ${alpha * 0.15})`;
      ctx.fill();
    }
  }

  function animate() {
    update();
    draw();
    animationId = requestAnimationFrame(animate);
  }

  function init() {
    resize();
    createNodes();
    animate();
  }

  window.addEventListener('resize', () => {
    resize();
    createNodes();
  });

  init();

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen);
    });
  }
})();
