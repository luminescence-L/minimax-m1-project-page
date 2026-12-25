(() => {
  const root = document.getElementById('method');
  if (!root) return;

  const blocks = Array.from(root.querySelectorAll('.cycle-block[data-layer]'));
  const caption = root.querySelector('[data-step-caption]');
  const toggleBtn = root.querySelector('[data-action="toggle"]');
  const resetBtn = root.querySelector('[data-action="reset"]');
  if (!blocks.length || !toggleBtn || !resetBtn) return;

  const STEP_MS = 850;
  let currentIndex = -1;
  let timerId = null;

  const clearHighlight = () => {
    blocks.forEach((el) => el.classList.remove('is-active'));
  };

  const renderStep = (index) => {
    clearHighlight();
    if (index < 0 || index >= blocks.length) return;
    const target = blocks[index];
    target.classList.add('is-active');
    if (caption) {
      caption.textContent = target.getAttribute('data-note') || '';
    }
  };

  const stop = () => {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
    toggleBtn.textContent = '播放';
  };

  const start = () => {
    stop();
    toggleBtn.textContent = '暂停';
    if (currentIndex < 0) {
      currentIndex = 0;
      renderStep(currentIndex);
    }
    timerId = window.setInterval(() => {
      currentIndex = (currentIndex + 1) % blocks.length;
      renderStep(currentIndex);
    }, STEP_MS);
  };

  toggleBtn.addEventListener('click', () => {
    if (timerId !== null) {
      stop();
    } else {
      start();
    }
  });

  resetBtn.addEventListener('click', () => {
    stop();
    currentIndex = -1;
    clearHighlight();
    if (caption) {
      caption.textContent =
        '已重置：第 1–7 层为 Lightning Attention（线性状态），第 8 层为 Softmax Attention（全局锚定）。';
    }
  });
})();
