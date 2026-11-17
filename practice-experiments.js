export function initPracticeExperiment(root, { motionDisabled = () => false } = {}) {
  const win = root.ownerDocument.defaultView;
  const controller = new AbortController();
  const { signal } = controller;
  const outputs = new Map(Array.from(
    root.querySelectorAll('output[data-experiment-value]'),
    output => [output.dataset.experimentValue, output]
  ));

  for (const control of root.querySelectorAll('input[type="range"][data-experiment-control]')) {
    const key = control.dataset.experimentControl;
    const unit = control.dataset.experimentUnit ?? '';
    const output = outputs.get(key);
    const render = () => {
      const value = control.valueAsNumber;
      if (!Number.isFinite(value)) return;
      root.style.setProperty(`--${key}`, `${value}${unit}`);
      if (output) output.value = `${value}${output.dataset.experimentUnit ?? unit}`;
    };
    control.addEventListener('input', render, { signal });
    render();
  }

  const stage = root.querySelector('[data-experiment-pointer]');
  if (!stage) return () => controller.abort();

  const canHover = win.matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = win.matchMedia('(prefers-reduced-motion: reduce)');
  const enabled = () => canHover.matches && !reduced.matches && !motionDisabled();
  let frame = 0;
  let clientX = 0;
  let clientY = 0;

  const resetPointer = () => {
    win.cancelAnimationFrame(frame);
    frame = 0;
    stage.style.removeProperty('--pointer-x');
    stage.style.removeProperty('--pointer-y');
  };
  const relativePosition = (position, start, size) =>
    Math.max(-1, Math.min(1, (position - start) / size * 2 - 1));

  stage.addEventListener('pointermove', event => {
    if (!enabled() || event.pointerType === 'touch') return;
    clientX = event.clientX;
    clientY = event.clientY;
    if (frame) return;
    frame = win.requestAnimationFrame(() => {
      frame = 0;
      if (!enabled()) return;
      const { left, top, width, height } = stage.getBoundingClientRect();
      if (!width || !height) return;
      stage.style.setProperty('--pointer-x', relativePosition(clientX, left, width));
      stage.style.setProperty('--pointer-y', relativePosition(clientY, top, height));
    });
  }, { signal, passive: true });
  stage.addEventListener('pointerleave', resetPointer, { signal });
  stage.addEventListener('pointercancel', resetPointer, { signal });
  canHover.addEventListener('change', resetPointer, { signal });
  reduced.addEventListener('change', resetPointer, { signal });

  const motionPreference = new MutationObserver(() => {
    if (!enabled()) resetPointer();
  });
  motionPreference.observe(root.ownerDocument.body, { attributeFilter: ['class'] });

  return () => {
    controller.abort();
    motionPreference.disconnect();
    resetPointer();
  };
}
