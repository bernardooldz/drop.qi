// Confete imperativo via Web Animations API: sem dependência e sem estado React.
const PALETTE = ["#00e5ff", "#ffde59", "#00e676", "#ff66c4", "#ff9100"];

export function burstConfetti(origin: { x: number; y: number }, pieces = 36, container: HTMLElement = document.body) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  for (let i = 0; i < pieces; i++) {
    const el = document.createElement("span");
    const size = 6 + Math.random() * 8;
    const isCircle = Math.random() > 0.6;
    Object.assign(el.style, {
      position: "fixed",
      left: `${origin.x}px`,
      top: `${origin.y}px`,
      width: `${size}px`,
      height: `${isCircle ? size : size * 0.6}px`,
      background: PALETTE[i % PALETTE.length],
      border: "2px solid #000",
      borderRadius: isCircle ? "999px" : "0",
      pointerEvents: "none",
      zIndex: "100",
    });
    // Quando disparado dentro de um <dialog> modal, precisa ser montado nele para ficar na top layer.
    container.appendChild(el);

    // Leque para cima com gravidade simulada no último quadro.
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
    const distance = 90 + Math.random() * 140;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;
    const spin = (Math.random() - 0.5) * 720;

    el.animate(
      [
        { transform: "translate(-50%, -50%) rotate(0deg)", opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) rotate(${spin / 2}deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx * 1.2}px, ${dy + 220}px) rotate(${spin}deg)`, opacity: 0 },
      ],
      { duration: 1100 + Math.random() * 500, easing: "cubic-bezier(0.2, 0.7, 0.4, 1)" },
    ).onfinish = () => el.remove();
  }
}
