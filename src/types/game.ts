export type GameCategory = "main" | "spinoff" | "remaster";

export type StoreProvider = "steam" | "ubisoft" | "playstation" | "xbox";

export type SubscriptionService = "Ubisoft+" | "Xbox Game Pass" | "PS Plus Extra";

export interface StoreLink {
  provider: StoreProvider;
  label: string;
  url: string;
  editionNote?: string;
}

export interface GameAvailability {
  status: "available" | "legacy" | "arcade" | "vr-venue";
  note?: string;
  stores: StoreLink[];
  subscriptions?: SubscriptionService[];
}

export interface GameTheme {
  accent: string;
  secondary: string;
  glow: string;
}

export interface GameSpecs {
  developer: string;
  publisher: string;
  engine: string;
  setting: string;
  protagonist: string;
  antagonist: string;
  metacritic?: string;
}

export interface GameScreenshot {
  src?: string;
  alt: string;
  caption?: string;
  placeholder?: boolean;
  credit?: {
    author: string;
    url: string;
    platform?: "Steam" | "Xbox" | "PlayStation";
  };
}

export interface GameSectionListItem {
  title: string;
  content: string;
}

export interface GameSection {
  title: string;
  isSpoiler?: boolean;
  paragraphs?: string[];
  list?: GameSectionListItem[];
  relatedLink?: {
    title: string;
    href: string;
  };
}

export interface GameCharacter {
  name: string;
  role: string;
  quote?: string;
  bio: string;
  videoSlug?: string;
  videoPosition?: string;
  videoScale?: number;
  videoPlaybackRate?: number;
}

export interface GameSpotlight {
  src: string;
  badge: string;
  title: string;
  subtitle: string;
  alt: string;
}

export interface GameItem {
  id: number;
  uid: string;
  title: string;
  year: number;
  release: string;
  category: GameCategory;
  cover: string;
  hasAltLogo: boolean;
  villainImage?: string;
  villainName?: string;
  spotlight?: GameSpotlight;
  trailer?: string;
  platforms: string[];
  hasSongs: boolean;
  songsGameId?: string;
  theme: GameTheme;
  specs: GameSpecs;
  availability: GameAvailability;
  description: string;
  screenshots: GameScreenshot[];
  sections: GameSection[];
}

export type PlaylistType = "ost" | "radio" | "dlc" | "region" | "single" | "film";

export interface SongPlaylist {
  id: string;
  gamePlaylist: string;
  gameId: string;
  type: PlaylistType;
  spotify?: string;
  deezer?: string;
  youtube?: string;
  amazonMusic?: string;
  tidal?: string;
  appleMusic?: string;
}
