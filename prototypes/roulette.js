const narratorRotationSteps = [-24, -12, -4, 8, 18, 28];
const overlayMoveDurationMs = 3600;
const tipAlignmentOffset = 1.2;
const scoreArcRanges = [
  { score: "4", min: 0, max: 1.0 },
  { score: "3", min: 1.0, max: 3.0 },
  { score: "2", min: 3.0, max: 7.0 },
  { score: "1", min: 7.0, max: 13.0 }
];

const normalizeAngle = (angle) => {
  let normalized = angle % 360;
  if (normalized > 180) normalized -= 360;
  if (normalized < -180) normalized += 360;
  return normalized;
};

const getScoreForAngle = (angle, overlayRotation = 0) => {
  const relativeAngle = normalizeAngle((angle - tipAlignmentOffset) - overlayRotation);
  const absAngle = Math.abs(relativeAngle);

  for (const range of scoreArcRanges) {
    if (absAngle >= range.min && absAngle <= range.max) {
      return range.score;
    }
  }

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
  let visibleRotation = narratorRotationSteps[step];
  let countdownInterval = null;

  rotateNarratorOverlay(roulette, visibleRotation);
  if (timer) timer.textContent = "00:30";

  const updateCurrentHighlight = () => {
    const needle = roulette.querySelector('.needle-secret');
    const currentNeedleAngle = Number(needle?.dataset.angle || 14);
    highlightLegend(roulette, currentNeedleAngle);
  };

  const startCountdown = () => {
    remaining = 30;
    if (timer) timer.textContent = "00:30";
    countdownInterval = window.setInterval(() => {
      remaining -= 1;
      if (timer) {
        timer.textContent = `00:${String(Math.max(remaining, 0)).padStart(2, '0')}`;
      }

      if (remaining <= 0) {
        window.clearInterval(countdownInterval);
        countdownInterval = null;

        step = (step + 1) % narratorRotationSteps.length;
        const logicalTarget = narratorRotationSteps[step];
        const animatedTarget = visibleRotation + 360 + (logicalTarget - (visibleRotation % 360));
        rotateNarratorOverlay(roulette, animatedTarget);
        visibleRotation = animatedTarget;

        window.setTimeout(() => {
          overlay.classList.add('resetting');
          visibleRotation = logicalTarget;
          rotateNarratorOverlay(roulette, logicalTarget);
          requestAnimationFrame(() => {
            overlay.classList.remove('resetting');
          });
          updateCurrentHighlight();
          startCountdown();
        }, overlayMoveDurationMs);
      }
    }, 1000);
  };

  updateCurrentHighlight();
  startCountdown();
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
      needle.dataset.angle = String(angle);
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
