export const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 50, scale: .92 }, whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: .2 }, transition: { type: "spring" as const, bounce: .35, delay: (i % 4) * .08 },
});
