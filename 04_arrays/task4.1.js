const downloadQueue = ['Sodium', 'Iris', 'Lithium'];

console.log(`First element of array is: ${downloadQueue[0]}`);
console.log(`Last element of array is: ${downloadQueue[downloadQueue.length - 1]}`);

const finishedMod = downloadQueue.shift();
console.log(`Downloaded mod is: ${finishedMod}`);

downloadQueue.push('Create');
console.log(`New mod was added to the queue ${downloadQueue.join(', ')}`);

console.log(downloadQueue.includes('Iris'));
// if (downloadQueue.includes('Iris')) {
//     console.log(true)
// } else {
//     console.log(false)
// }