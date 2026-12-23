const onSuccess = (name) => console.log(`Mod ${name} ready for the launch`);
const onError = (name) => console.log(`Mod ${name} failed for the launch`);

function checkModLaunch(modName, ramGb, onSuccess, onError) {
    if (ramGb >= 4) {
        onSuccess(modName);
    } else {
        onError(modName);
    }
}

checkModLaunch('Iris', 2, onSuccess, onError);