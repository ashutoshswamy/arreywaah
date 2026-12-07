/** Wheel slices, in clockwise order from the top. `weight` is the odds (relative). Edit these to change what's on offer. */
export const prizes = [
  { label: "5% off", win: true, weight: 30 },
  { label: "Free consultation", win: true, weight: 20 },
  { label: "10% off", win: true, weight: 25 },
  { label: "Better luck next time", win: false, weight: 10 },
  { label: "15% off", win: true, weight: 10 },
  { label: "20% off", win: true, weight: 5 },
] as const;
