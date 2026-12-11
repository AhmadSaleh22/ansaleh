import data from './showcase-media.json'

/**
 * Size of each showcase image, the colour along its top edge (for the phone's status bar), and whether a
 * full-page capture was cut short. Written by the asset script.
 */
export type MediaInfo = { w: number; h: number; tint: string; dark: boolean; capped?: boolean }

export const media = data as Record<string, MediaInfo>
