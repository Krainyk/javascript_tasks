function validateMod(modName, onValid) {
    if (!modName) {
        console.log('Error, empty mod name');
        return;
    }
    onValid(modName);
}

const showSuccess = (name) =>  console.log(`Mod ${name} passed validation`);

// validateMod('', showSuccess);
validateMod('Iris', (name) => console.log(`${name} was added to the collection`));