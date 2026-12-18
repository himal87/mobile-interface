/* Draggable mobile theme control. Tap still switches theme; drag only repositions it. */
(function () {
  'use strict';

  const button = document.getElementById('themeToggle');
  if (!button || !window.matchMedia) return;

  const mobileQuery = window.matchMedia('(max-width: 760px), (max-height: 500px) and (hover: none) and (pointer: coarse)');
  const storageKey = 'himalArcadeThemeTogglePositionV2';
  let activePointer = null;
  let startX = 0;
  let startY = 0;
  let startLeft = 0;
  let startTop = 0;
  let dragging = false;
  let suppressClick = false;

  button.setAttribute(
    'aria-description',
    'Drag to move this theme button. Tap to switch between light and dark mode.'
  );

  function readPosition() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
      if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) {
        return saved;
      }
    } catch (error) {}
    return null;
  }

  function clampPosition(left, top) {
    const rect = button.getBoundingClientRect();
    const width = rect.width || 44;
    const height = rect.height || 44;
    const maxLeft = Math.max(8, window.innerWidth - width - 8);
    const maxTop = Math.max(8, window.innerHeight - height - 8);
    return {
      left: Math.min(maxLeft, Math.max(8, left)),
      top: Math.min(maxTop, Math.max(8, top))
    };
  }

  function setPosition(left, top, persist) {
    const point = clampPosition(left, top);
    button.style.setProperty('left', point.left + 'px', 'important');
    button.style.setProperty('top', point.top + 'px', 'important');
    button.style.setProperty('right', 'auto', 'important');
    button.style.setProperty('bottom', 'auto', 'important');

    if (persist) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(point));
      } catch (error) {}
    }
  }

  function clearInlinePosition() {
    button.style.removeProperty('left');
    button.style.removeProperty('top');
    button.style.removeProperty('right');
    button.style.removeProperty('bottom');
  }

  function syncForViewport() {
    if (!mobileQuery.matches) {
      clearInlinePosition();
      return;
    }

    const saved = readPosition();
    if (saved) {
      setPosition(saved.left, saved.top, true);
    } else {
      clearInlinePosition();
    }
  }

  function onPointerDown(event) {
    if (!mobileQuery.matches || activePointer !== null) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    activePointer = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;

    const rect = button.getBoundingClientRect();
    startLeft = rect.left;
    startTop = rect.top;
    dragging = false;

    try {
      button.setPointerCapture(event.pointerId);
    } catch (error) {}
  }

  function onPointerMove(event) {
    if (event.pointerId !== activePointer || activePointer === null) return;

    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;

    if (!dragging && Math.hypot(deltaX, deltaY) >= 6) {
      dragging = true;
      button.classList.add('is-dragging');
    }

    if (dragging) {
      event.preventDefault();
      setPosition(startLeft + deltaX, startTop + deltaY, true);
    }
  }

  function finishPointer(event) {
    if (event.pointerId !== activePointer || activePointer === null) return;

    if (dragging) {
      const rect = button.getBoundingClientRect();
      setPosition(rect.left, rect.top, true);
      suppressClick = true;
      window.setTimeout(function () { suppressClick = false; }, 500);
    }

    button.classList.remove('is-dragging');
    activePointer = null;
    dragging = false;
  }

  button.addEventListener('pointerdown', onPointerDown);
  button.addEventListener('pointermove', onPointerMove);
  button.addEventListener('pointerup', finishPointer);
  button.addEventListener('pointercancel', finishPointer);

  document.addEventListener('click', function (event) {
    if (!suppressClick) return;
    if (event.target === button || button.contains(event.target)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      suppressClick = false;
    }
  }, true);

  window.addEventListener('resize', function () {
    if (!mobileQuery.matches) return;
    const rect = button.getBoundingClientRect();
    setPosition(rect.left, rect.top, true);
  });

  if (typeof mobileQuery.addEventListener === 'function') {
    mobileQuery.addEventListener('change', syncForViewport);
  } else if (typeof mobileQuery.addListener === 'function') {
    mobileQuery.addListener(syncForViewport);
  }

  syncForViewport();
})();