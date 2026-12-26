const installedMods = ['Fabric API', 'Sodium', 'Iris', 'Lithium'];
const isCoreDependency = (modName, dependencies = 'Fabric API') => modName === dependencies;

const onSuccess = (modName) => console.log(`${modName} has been successfully deleted.`);
const onError = (modName, reason) => console.error(modName, reason);

function deleteMod(modName, onSuccess, onError) {
    if (!modName) {
        onError('Unknown', 'Cannot delete empty space');
        return;
    }
    if (!installedMods.includes(modName)) {
        onError(modName, 'No such mod');
        return;
    }
    if (isCoreDependency(modName)) {
        onError(modName, 'Dependencies mod cannot be deleted');
        return;
    }
    onSuccess(modName);
}

deleteMod('Sodium', onSuccess, onError);
deleteMod('Iris', (modName) => console.log(`${modName} has been successfully moved to the bin.`), onError);
deleteMod('Lithium', (modName) => console.log(`${modName} has been successfully moved to the bin.`), onError);
deleteMod('', onSuccess, onError);
deleteMod('Create', onSuccess, onError);
deleteMod('Fabric API', onSuccess, onError);