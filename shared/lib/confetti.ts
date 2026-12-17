export async function launchPhaseConfetti() {
  const { default: confetti } = await import("canvas-confetti");
  confetti({
    particleCount: 90,
    spread: 70,
    origin: { y: 0.7 },
    colors: ["#6366f1", "#818cf8", "#a78bfa", "#ffffff"],
  });
}
