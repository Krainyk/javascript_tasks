const hasEnoughRam = (ramGb, minRam = 4) => ramGb >= minRam;

console.log(hasEnoughRam(8, 10));