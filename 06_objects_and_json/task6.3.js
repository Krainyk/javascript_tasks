const modpack = {
    title: 'Vanilla Plus',
    loader: 'Fabric',
    mods: ['Sodium', 'Iris', 'Lithium']
};
const modpackJSON = JSON.stringify(modpack);
console.log(modpackJSON, typeof modpackJSON);

const parsedPack = JSON.parse(modpackJSON);
parsedPack.mods.push('Zoomify');
console.log(parsedPack.mods);
console.log(modpack.mods);