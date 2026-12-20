let launchAttempt = 0;
const installedMods = ['Sodium', 'Iris'];

launchAttempt++;
installedMods.push('Lithium');

console.log(launchAttempt);
console.log(installedMods);

// TypeError cannot reassign to const array
// installedMods = ['JEI'];
// console.log(installedMods);