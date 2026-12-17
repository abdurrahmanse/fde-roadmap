export async function launchPhaseConfetti() {
  const { default: confetti } = await import("canvas-confetti");
  confetti({
    particleCount: 90,
    spread: 70,
    origin: { y: 0.7 },
    colors: ["#2563eb", "#38bdf8", "#06b6d4", "#10b981", "#ffffff"],
  });
}
