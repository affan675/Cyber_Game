document.addEventListener('DOMContentLoaded', () => {
  // --- TERMINAL LOG GENERATOR ---
  const logOutput = document.getElementById('log-output');
  const ips = ['192.168.1.1', '10.0.0.5', '172.16.0.2', '8.8.8.8', '1.1.1.1', '203.0.113.42'];
  const threats = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  const actions = [
    'Port scan detected',
    'Brute force attempt blocked',
    'SQL injection prevented',
    'DDoS packet flood mitigated',
    'Anomaly traffic detected',
    'Intrusion attempt neutralized'
  ];

  function addLogEntry() {
    const ip = ips[Math.floor(Math.random() * ips.length)];
    const threat = threats[Math.floor(Math.random() * threats.length)];
    const action = actions[Math.floor(Math.random() * actions.length)];
    const time = new Date().toLocaleTimeString('en-US', { hour12: false });
    const entry = document.createElement('p');
    entry.className = 'log-entry';
    entry.innerHTML = `<span class="timestamp">[${time}]</span> <span class="threat ${threat.toLowerCase()}">${threat}</span> ${action} from ${ip}`;
    logOutput.appendChild(entry);
    logOutput.scrollTop = logOutput.scrollHeight;
  }

  setInterval(addLogEntry, 2200);
  addLogEntry(); // initial entry

  // --- DEFENSE MODE TOGGLE (class on body) ---
  const toggle = document.getElementById('defense-mode-toggle');
  toggle.addEventListener('change', () => {
    document.body.classList.toggle('defense-active', toggle.checked);
  });

  // --- MAGNETIC GLOW TRACKING ON DASHBOARD CARDS ---
  const glowCards = document.querySelectorAll('.magnetic-glow');
  
  function updateGlowPosition(e, card) {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  }

  glowCards.forEach(card => {
    card.addEventListener('mousemove', (e) => updateGlowPosition(e, card));
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--mouse-x', '50%');
      card.style.setProperty('--mouse-y', '50%');
    });
  });
});