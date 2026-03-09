const getSecurityToken = ()=>{
    const dated = new Date();
    const isoFormat = dated.toISOString();
    return btoa(isoFormat);
}

export {
    getSecurityToken
};