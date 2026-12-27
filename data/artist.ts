export type ArtistProfile = {
  brand: string;
  /** Optional real name — leave empty until artist fills it in */
  fullName?: string;
  /** Optional city — leave empty until artist fills it in */
  city?: string;
  /** Short verified introduction */
  lead: string;
  /** Additional verified paragraphs */
  paragraphs: string[];
  /** Optional photo of the artist (place in /public/about/ and specify path) */
  portraitImage?: { src: string; alt: string; width: number; height: number };
  /** Optional photo of the studio (place in /public/about/ and specify path) */
  studioImage?: { src: string; alt: string; width: number; height: number };
};

/**
 * Editable artist profile.
 * Contains only verified facts from the project — no invented biography, age, awards or counts.
 * Optional fields stay hidden on the page until filled in.
 */
export const artistProfile: ArtistProfile = {
  brand: "Artbufin",
  fullName: undefined,
  city: undefined,
  lead: "Авторские картины маслом на холсте и цифровые иллюстрации на заказ.",
  paragraphs: [
    "В живописи меня интересуют тихие сцены, живой свет и фактура масляной краски — от камерных интерьеров и портретов до городских отражений.",
    "В цифровом направлении я создаю портреты, персонажей, сюжетные иллюстрации и скетчи. Готовая работа передаётся в электронном формате.",
  ],
  portraitImage: undefined,
  studioImage: undefined,
};
