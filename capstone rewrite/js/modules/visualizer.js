export function createVisualizer(container) {
  let bars = [];
  let frameId = null;

  function build(count = 24) {
    if (!container) return;

    container.innerHTML = "";
    bars = [];

    for (let index = 0; index < count; index += 1) {
      const bar = document.createElement("span");
      bar.className = "music-visualizer-bar";
      container.appendChild(bar);
      bars.push(bar);
    }
  }

  function stop() {
    if (frameId) {
      cancelAnimationFrame(frameId);
      frameId = null;
    }

    bars.forEach((bar) => {
      bar.style.transform = "scaleY(0.12)";
      bar.style.opacity = "0.2";
    });
  }

  function start(analyser, frequencyData, shouldAnimate) {
    if (!analyser || !frequencyData || !bars.length || frameId) return;

    const animate = () => {
      if (!shouldAnimate()) {
        stop();
        return;
      }

      analyser.getByteFrequencyData(frequencyData);

      const bucketSize = Math.max(
        1,
        Math.floor(frequencyData.length / bars.length)
      );

      bars.forEach((bar, index) => {
        const startIndex = index * bucketSize;
        let total = 0;

        for (let offset = 0; offset < bucketSize; offset += 1) {
          total += frequencyData[startIndex + offset] || 0;
        }

        const average = total / bucketSize;
        const normalized = average / 255;

        bar.style.transform = `scaleY(${Math.max(0.18, normalized * 1.8)})`;
        bar.style.opacity = String(0.3 + normalized * 0.6);
      });

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
  }

  return {
    build,
    start,
    stop,
  };
}