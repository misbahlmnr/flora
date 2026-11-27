export interface StageFrame {
  role: "featured" | "thumb";
  left: number;
  top: number;
  width: number;
  height: number;
  opacity: number;
  zIndex: number;
  imageWidth: number;
  imageHeight: number;
  imageTop: number;
}

function mobileMetrics(stageWidth: number) {
  const featuredWidth = Math.min(stageWidth * 0.62, 230);
  const featuredHeight = 280;
  const featuredTop = 50;
  const gap = 12;
  const thumbStart = featuredWidth + gap;
  const thumbWidth = Math.min(118, Math.max(92, stageWidth - thumbStart - 8));
  const thumbHeight = 156;

  return {
    featuredWidth,
    featuredHeight,
    featuredTop,
    featuredImageTop: -42,
    gap,
    thumbStart,
    thumbWidth,
    thumbHeight,
    thumbTop: featuredTop + featuredHeight - thumbHeight,
    height: featuredTop + featuredHeight,
  };
}

export function stageHeight(stageWidth: number): number {
  if (stageWidth < 640) return mobileMetrics(stageWidth).height;

  return 295;
}

export function stageFrames(
  count: number,
  active: number,
  stageWidth: number,
): StageFrame[] {
  if (stageWidth < 640) {
    const metrics = mobileMetrics(stageWidth);

    return Array.from({ length: count }, (_, index) => {
      const position = (index - active + count) % count;

      if (position === 0) {
        return {
          role: "featured",
          left: 0,
          top: metrics.featuredTop,
          width: metrics.featuredWidth,
          height: metrics.featuredHeight,
          opacity: 1,
          zIndex: 25,
          imageWidth: metrics.featuredWidth * 0.72,
          imageHeight: 150,
          imageTop: metrics.featuredImageTop,
        };
      }

      const slot = position - 1;
      const left =
        metrics.thumbStart + slot * (metrics.thumbWidth + metrics.gap);
      const imageHeight = metrics.thumbHeight * 0.78;

      return {
        role: "thumb",
        left,
        top: metrics.thumbTop,
        width: metrics.thumbWidth,
        height: metrics.thumbHeight,
        opacity: left > stageWidth - 20 ? 0.35 : 1,
        zIndex: 20 - slot,
        imageWidth: metrics.thumbWidth * 0.72,
        imageHeight,
        imageTop: -imageHeight * 0.22,
      };
    });
  }

  const tablet = stageWidth >= 640 && stageWidth < 1024;
  const featuredWidth = tablet ? 250 : 272;
  const featuredHeight = 355;
  const featuredTop = -68;
  const thumbStart = tablet ? 280 : 325;
  const gap = 20;
  const thumbWidth = (stageWidth - thumbStart - gap * 3) / 4;
  const thumbHeight = 185;
  const thumbTop = 98;

  return Array.from({ length: count }, (_, index) => {
    const position = (index - active + count) % count;

    if (position === 0) {
      const imageHeight = featuredHeight * 0.62;

      return {
        role: "featured",
        left: 0,
        top: featuredTop,
        width: featuredWidth,
        height: featuredHeight,
        opacity: 1,
        zIndex: 25,
        imageWidth: featuredWidth * 0.72,
        imageHeight,
        imageTop: -imageHeight * 0.34,
      };
    }

    const slot = position - 1;
    const left = thumbStart + slot * (thumbWidth + gap);
    const imageHeight = thumbHeight * 0.78;

    return {
      role: "thumb",
      left,
      top: thumbTop,
      width: thumbWidth,
      height: thumbHeight,
      opacity: left > stageWidth - 20 ? 0.35 : 1,
      zIndex: 20 - slot,
      imageWidth: thumbWidth * 0.72,
      imageHeight,
      imageTop: -imageHeight * 0.24,
    };
  });
}

function setBlock(element: HTMLElement | null, visible: boolean) {
  if (!element) return;

  element.style.opacity = visible ? "1" : "0";
  element.style.pointerEvents = visible ? "auto" : "none";
  element.style.transform = visible ? "translateY(0)" : "translateY(8px)";
  element.inert = !visible;
}

export function initPlantStage(root: HTMLElement) {
  if (root.dataset.ready === "true") return;

  const stage = root.querySelector<HTMLElement>("[data-plant-stage]");
  const cards = [...root.querySelectorAll<HTMLElement>("[data-plant-card]")];
  if (!stage || cards.length === 0) return;

  root.dataset.ready = "true";
  stage.inert = false;

  let active = 0;
  let startX = 0;
  let dragging = false;
  let moved = false;

  const counter = root.querySelector<HTMLElement>("[data-slide-counter]");
  const dots = [
    ...root.querySelectorAll<HTMLButtonElement>("[data-slide-dot]"),
  ];

  function render() {
    const width = stage?.clientWidth ?? 0;
    if (!stage || width === 0) return;

    stage.style.height = `${stageHeight(width)}px`;
    const frames = stageFrames(cards.length, active, width);

    cards.forEach((card, index) => {
      const frame = frames[index];
      if (!frame) return;

      card.classList.toggle("is-featured", frame.role === "featured");
      card.style.zIndex = String(frame.zIndex);
      card.style.opacity = String(frame.opacity);
      card.style.left = `${frame.left}px`;
      card.style.top = `${frame.top}px`;
      card.style.width = `${frame.width}px`;
      card.style.height = `${frame.height}px`;

      const visual = card.querySelector<HTMLElement>("[data-visual]");
      if (visual) {
        visual.style.width = `${frame.imageWidth}px`;
        visual.style.height = `${frame.imageHeight}px`;
        visual.style.top = `${frame.imageTop}px`;
      }

      setBlock(
        card.querySelector<HTMLElement>("[data-featured]"),
        frame.role === "featured",
      );
      setBlock(
        card.querySelector<HTMLElement>("[data-thumb]"),
        frame.role === "thumb",
      );
    });

    if (counter) counter.textContent = `${active + 1} / ${cards.length}`;
    dots.forEach((dot, index) => {
      if (index === active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  function go(next: number) {
    active = (next + cards.length) % cards.length;
    render();
  }

  cards.forEach((card, index) => {
    card.addEventListener("click", (event) => {
      if (moved) {
        event.preventDefault();
        return;
      }

      const target = event.target;
      if (target instanceof Element && target.closest("a")) return;
      if (index !== active) {
        go(index);
        return;
      }

      const href = card.dataset.href;
      if (href) window.location.assign(href);
    });
  });

  stage.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;

    const target = event.target;
    if (target instanceof Element && target.closest("a, button")) return;

    dragging = true;
    moved = false;
    startX = event.clientX;
    stage.setPointerCapture(event.pointerId);
  });

  stage.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    if (Math.abs(event.clientX - startX) > 12) moved = true;
  });

  stage.addEventListener("pointerup", (event) => {
    if (!dragging) return;

    dragging = false;
    const diff = event.clientX - startX;
    if (Math.abs(diff) > 45) go(active + (diff < 0 ? 1 : -1));
    window.setTimeout(() => {
      moved = false;
    }, 50);
  });

  stage.addEventListener("pointercancel", () => {
    dragging = false;
    moved = false;
  });

  root
    .querySelector("[data-slide-prev]")
    ?.addEventListener("click", () => go(active - 1));
  root
    .querySelector("[data-slide-next]")
    ?.addEventListener("click", () => go(active + 1));
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => go(index));
  });

  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(active + 1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(active - 1);
    }
  });

  window.addEventListener("resize", render);
  render();
}
