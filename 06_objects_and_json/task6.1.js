const sodiumMod = {
    name: 'Sodium',
    loader: 'Fabric',
    version: '1.21',
    isClientOnly: true
};

const { name, loader, minRam = 4 } = sodiumMod;
console.log(`${name}, ${loader}, ${minRam}`);

const updatedSodium = {
    ...sodiumMod,
    version: '1.21.4',
    verified: true
};

console.log(sodiumMod.version);
console.log(updatedSodium.version);