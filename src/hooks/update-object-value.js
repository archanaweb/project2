export const updateObjectValue = (obj, key, value) => {
    return { ...obj, [key]: value };
};