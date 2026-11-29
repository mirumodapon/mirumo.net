export const assetPlaceholder = (index: number) => `__MIRUMO_MD_ASSET_${index}__`

export const assetPattern = /__MIRUMO_MD_ASSET_(\d+)__/g

export function isRelativeAsset(src: string): boolean {
  return !/^(?:[a-z][a-z\d+.-]*:|\/|#)/i.test(src)
}
