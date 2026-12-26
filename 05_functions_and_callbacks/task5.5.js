const installedMods = ['Sodium', 'Lithium'];

const isLoaderMatch = (modLoader, packLoader = 'Fabric') => modLoader === packLoader;
const handleError = (name, reason) => console.error(name, reason);
const onSuccess = (name) => console.log(`Mod ${name} added to pack`);

function addModToPack(modName, modLoader, onSuccess, onError) {
    if (!modName) {
        onError('Unknown', 'Empty mod name');
        return;
    }
    if (!isLoaderMatch(modLoader)) {
        onError(modName, 'Wrong mod loader');
        return;
    }
    if (installedMods.includes(modName)) {
        onError(modName, 'Already installed');
        return;
    }
    onSuccess(modName);
}

addModToPack('Iris', 'Fabric', onSuccess, handleError);
addModToPack('', 'Fabric', onSuccess, handleError);