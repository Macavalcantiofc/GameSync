const narratorRanges = [
  { score: "1", min: -12, max: -6 },
  { score: "2", min: -6, max: -2 },
  { score: "3", min: -2, max: 0 },
  { score: "4", min: 0, max: 2 },
  { score: "4", min: -2, max: 0 },
  { score: "3", min: 2, max: 4 },
  { score: "2", min: 4, max: 8 },
  { score: "1", min: 8, max: 12 }
];

const narratorRotationSteps = [-24, -12, -4, 8, 18, 28];

const getScoreForAngle = (angle, overlayRotation = 0) => {
  const relativeAngle = angle - overlayRotation;
  const absAngle = Math.abs(relativeAngle);
  if (absAngle <= 1) return "4";
  if (absAngle <= 3) return "3";
  if (absAngle <= 7) return "2";
  if (absAngle <= 12) return "1";
  return null;
};

const highlightLegend = (roulette, angle) => {
  const legend = roulette.parentElement.querySelector('.score-legend');
  if (!legend) return;
  const overlayRotation = Number(roulette.dataset.overlayRotation || 0);
  const score = getScoreForAngle(angle, overlayRotation);
  legend.querySelectorAll('.score-key').forEach((item) => {
    item.classList.toggle('active', item.dataset.score === score);
  });
};

const rotateNarratorOverlay = (roulette, angle) => {
  const overlay = roulette.querySelector('.narrator-overlay');
  if (!overlay) return;
  overlay.style.transform = `rotate(${angle}deg)`;
  roulette.dataset.overlayRotation = String(angle);
};

const scheduleOverlayMotion = () => {
  const roulette = document.querySelector('.narrator-roulette');
  if (!roulette) return;
  const overlay = roulette.querySelector('.narrator-overlay');
  if (!overlay) return;
  const timer = document.getElementById('overlay-timer');

  let step = 0;
  let remaining = 30;
  rotateNarratorOverlay(roulette, narratorRotationSteps[step]);
  if (timer) timer.textContent = "00:30";

  setInterval(() => {
    remaining -= 1;
    if (timer) {
      timer.textContent = `00:${String(Math.max(remaining, 0)).padStart(2, '0')}`;
    }
  }, 1000);

  setInterval(() => {
    step = (step + 1) % narratorRotationSteps.length;
    rotateNarratorOverlay(roulette, narratorRotationSteps[step]);
    remaining = 30;
    if (timer) timer.textContent = "00:30";
  }, 30000);
};

const bindInteractiveNeedles = () => {
  document.querySelectorAll('.interactive-roulette').forEach((roulette) => {
    const needle = roulette.querySelector(roulette.dataset.needle);
    if (!needle) return;

    let dragging = false;

    const updateNeedle = (event) => {
      const rect = roulette.getBoundingClientRect();
      const pivotX = rect.left + rect.width / 2;
      const pivotY = rect.bottom;
      const dx = event.clientX - pivotX;
      const dy = pivotY - event.clientY;
      let angle = Math.atan2(dx, dy) * 180 / Math.PI;
      angle = Math.max(-82, Math.min(82, angle));
      needle.style.transform = `translateX(-50%) rotate(${angle}deg)`;
      if (roulette.classList.contains('narrator-roulette')) {
        highlightLegend(roulette, angle);
      }
    };

    roulette.addEventListener('pointerdown', (event) => {
      dragging = true;
      roulette.classList.add('dragging');
      roulette.setPointerCapture(event.pointerId);
      updateNeedle(event);
    });

    roulette.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      updateNeedle(event);
    });

    const stopDragging = (event) => {
      if (!dragging) return;
      dragging = false;
      roulette.classList.remove('dragging');
      if (event.pointerId !== undefined) {
        roulette.releasePointerCapture(event.pointerId);
      }
    };

    roulette.addEventListener('pointerup', stopDragging);
    roulette.addEventListener('pointercancel', stopDragging);
    roulette.addEventListener('lostpointercapture', () => {
      dragging = false;
      roulette.classList.remove('dragging');
    });
  });
};

bindInteractiveNeedles();
scheduleOverlayMotion();
