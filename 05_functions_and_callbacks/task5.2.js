const formatModLabel = (modName, loader = 'Fabric') => {
    if (!modName) return 'Unknown mod';
    return `[${loader}] ${modName}`;
}
// console.log(formatModLabel());
// console.log(formatModLabel('Sodium'))
console.log(formatModLabel('Create', 'Forge'));