export type Platform = 'PC' | 'PlayStation' | 'Xbox' | 'Nintendo Switch';
export type Edition = 'Standard' | 'Deluxe' | 'Ultimate';
export interface StoreOffer { store: string; storeLogo?: string; platform: Platform; edition: Edition; keyType: string; price: number; normalPrice: number; discount: number; url: string; inStock: boolean }
export interface Game { id: string; slug: string; title: string; cover: string; heroImage: string; genres: string[]; popularityRank: number; platforms: Platform[]; normalPrice: number; lowestPrice: number; discount: number; stores: StoreOffer[]; editions: Edition[]; description: string; status: 'released' }
export interface UpcomingGame extends Pick<Game, 'id'|'slug'|'title'|'cover'|'heroImage'|'description'|'platforms'> { status: 'coming-soon'; releaseDate?: string; releaseYear?: number; trending?: boolean; sourceUrl: string; verifiedAt: string }

