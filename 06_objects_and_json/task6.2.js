const sodium = {
    name: 'Sodium',
    loader: 'Fabric',
    author: { nickname: 'jellysquid3', verified: true }
};

const customMod = {
    name: 'mod',
    loader: 'Forge'
};

function getModSummary(mod) {
    if (!mod?.name) {
        return 'Invalid mod';
    }
    const author = mod.author?.nickname ?? 'unknown author';

    return `[${mod.loader}] ${mod.name} by ${author}`;
}

console.log(getModSummary(sodium));
console.log(getModSummary(customMod));
console.log(getModSummary(null));
console.log(getModSummary({}));