// Visible excerpt transcribed from the video’s src/App.tsx panel.
// The original source is not fully legible; this preserves the readable
// transition sequence shown on screen.
type MotionState = { on: boolean; main: number; handle: number };
type MotionRefs = {
  side: HTMLElement;
  main: HTMLElement;
  handle: HTMLElement;
  arrow: HTMLElement;
  labels: HTMLElement[];
  tops: Map<HTMLElement, number>;
};
const RAIL_D = 0.35;

function animateRail(m: MotionState, refs: MotionRefs, wide: number, cut: string, tw: object) {
  const { side, main, handle, arrow, labels, tops } = refs;

  // the panel keeps its wide box while its edge travels
  gsap.set(side, { width: wide });
  gsap.fromTo(side, { clipPath: clip(m.on ? 0 : cut) },
    { clipPath: clip(m.on ? cut : 0), ...tw });

  // the page and the handle glide with the edge
  gsap.fromTo(main, { x: m.main - left(main) }, { x: 0, ...tw });
  gsap.fromTo(handle, { x: m.handle - left(handle) }, { x: 0, ...tw });
  gsap.fromTo(arrow, { rotation: m.on ? 0 : 180 },
    { rotation: m.on ? 180 : 0, ...tw });

  // whatever moved up or down follows by y
  tops.forEach((top, el) => {
    const dy = top - el.getBoundingClientRect().top;
    if (Math.abs(dy) > .5) gsap.fromTo(el, { y: dy }, { y: 0, ...tw });
  });

  gsap.fromTo(labels, { opacity: 0, x: -10 }, {
    opacity: 1, x: 0, duration: .45, delay: RAIL_D * .35, stagger: .012
  });
}

// The video panel shows this transition excerpt; helper definitions such as
// clip() and left(), state wiring and the full original App.tsx are not visible.
