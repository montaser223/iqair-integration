export const isParsable = (object: string): boolean=>{
    try {
        JSON.parse(object);
        return true;
    } catch (error) {
        return false;
    }
}