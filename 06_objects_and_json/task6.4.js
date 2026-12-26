const rawModJson = '{"name":"Iris","loader":"Fabric","version":"1.21"}';
const brokenModJson = '{}';

function upgradeModFromJson(jsonString, newVersion) {
    const mod = JSON.parse(jsonString);
    if (!mod?.name) {
        return null;
    }

    const { loader = 'Unknown' } = mod;
    const author = mod.author?.nickname ?? 'Community';

    const updatedMod = {
        ...mod,
        loader,
        authorName: author,
        version: newVersion,
        isUpdated: true
    };
    return updatedMod;
}

console.log(upgradeModFromJson(rawModJson, '1.21.4'));
console.log(upgradeModFromJson(brokenModJson, '1.21.4'));