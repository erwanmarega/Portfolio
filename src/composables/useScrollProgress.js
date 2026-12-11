import { onMounted, onUnmounted, ref } from "vue";

/**
 * Scroll-driven progress for one element, written as the CSS custom property
 * `--p` (0 → 1) on that element and exposed as a ref.
 *
 * mode "pin":     for a tall section with a sticky child. 0 when the section
 *                 top reaches the viewport top, 1 when its bottom reaches the
 *                 viewport bottom (the moment the sticky child releases).
 * mode "through": 0 when the element top enters at the viewport bottom,
 *                 1 when its bottom leaves at the viewport top.
 *
 * Listens only while the element is on screen (IntersectionObserver), updates
 * at most once per frame. Under prefers-reduced-motion nothing is attached,
 * `reduced` is true and the progress stays at `staticValue` (default 1, the
 * "finished" state), so components can render their final picture.
 */
export function useScrollProgress(target, { mode = "pin", staticValue = 1, onUpdate } = {}) {
  const progress = ref(0);
  const reduced = ref(false);

  let frame = 0;
  let observer = null;
  let listening = false;

  function write(p) {
    progress.value = p;
    target.value?.style.setProperty("--p", p.toFixed(4));
    onUpdate?.(p);
  }

  function update() {
    frame = 0;
    const el = target.value;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    let p;
    if (mode === "through") {
      p = (vh - rect.top) / (rect.height + vh);
    } else {
      const span = rect.height - vh;
      p = span > 0 ? -rect.top / span : rect.top <= 0 ? 1 : 0;
    }
    write(Math.min(1, Math.max(0, p)));
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function listen(on) {
    if (on === listening) return;
    listening = on;
    const method = on ? "addEventListener" : "removeEventListener";
    window[method]("scroll", schedule, { passive: true });
    window[method]("resize", schedule, { passive: true });
    if (on) schedule();
  }

  onMounted(() => {
    const el = target.value;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      reduced.value = true;
      write(staticValue);
      return;
    }
    update();
    if (typeof IntersectionObserver === "undefined") return listen(true);
    observer = new IntersectionObserver(([entry]) => {
      listen(entry.isIntersecting);
      // Settle on 0 or 1 when the element leaves quickly between two frames.
      if (!entry.isIntersecting) update();
    });
    observer.observe(el);
  });

  onUnmounted(() => {
    observer?.disconnect();
    listen(false);
    if (frame) cancelAnimationFrame(frame);
  });

  return { progress, reduced };
}
