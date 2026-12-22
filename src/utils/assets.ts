/** File name safe to commit under public/images/uploads. */
export const safeAssetName = (name: string): string => name.replace(/[^a-zA-Z0-9.-]/g, '_');
