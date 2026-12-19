// First variant
// const hasJava = true;
// const ramGb = 6;
// const hasConflicts = false;
//
// if (hasJava && ramGb >= 4 && !hasConflicts) {
//     const statusMessage = 'Your mods successfully loaded.';
//     console.log(statusMessage);
// } else {
//     console.log('Launch failed');
// }

//Second variant
const hasJava = true;
const ramGb = 6;
const hasConflicts = false;

const canLaunch = hasJava && ramGb >= 4 && !hasConflicts;
console.log(canLaunch);