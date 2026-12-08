export type RevealMode = 'lotus-bloom' | 'wipe-gold' | 'gong-chime' | 'bodhi-release';

export interface CeremonyItem {
  id: string;
  title: string;
  subtitle: string;
  dateNumber: string;
  monthYear: string;
  fullDate: string;
  timeText: string;
  venueLine: string;
  venueSubLine: string;
  quote: string;
  description: string;
  revealMode: RevealMode;
  revealTitle: string;
  revealSubtitle: string;
  revealHint: string;
  videoCaptions?: string[];
  showMapButton?: boolean;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  category: string;
}

export interface FamilySideInfo {
  title: string;
  parentsNames: string;
  grandparentsLine: string;
  eldersAndSiblings: string;
  residenceLine: string;
}

export interface WeddingThemeConfig {
  primaryMaroon: string;
  saffronAccent: string;
  antiqueGold: string;
  warmIvory: string;
  softCream: string;
  deepBrown: string;
  enableFloatingBodhi: boolean;
  enableGoldenParticles: boolean;
}

export interface WeddingMusicConfig {
  enabled: boolean;
  sourceType: 'buddhist-flute-synth' | 'custom-url';
  customAudioUrl: string;
  trackLabel: string;
  volume: number;
}

export interface WeddingData {
  heroHeading: string;
  blessingLine: string;
  paliBlessing: string;
  brideShortName: string;
  groomShortName: string;
  brideFullName: string;
  groomFullName: string;
  brideBio: string;
  groomBio: string;
  brideLineage: string;
  groomLineage: string;
  bridePortrait: string;
  groomPortrait: string;
  coupleHeroImage: string;
  heroBackdropImage: string;
  entranceDoorsImage: string;
  venueImage: string;
  buddhaImage?: string;
  ambedkarImage?: string;
  weddingDateISO: string;
  weddingDateDisplay: string;
  weddingDayDisplay: string;
  ceremonyTimeDisplay: string;
  ceremonyTimeNote: string;
  venueName: string;
  venueAddress: string;
  homeGatheringAddress: string;
  city: string;
  googleMapsUrl: string;
  mapEmbedQuery: string;
  inviteMessage: string;
  marathiInviteHeading: string;
  marathiInviteBody: string;
  eldersBlessingsLine: string;
  hashtag: string;
  thankYouHeading: string;
  thankYouMessage: string;
  hostsPrimary: string;
  hostsSecondary: string;
  countdownCompletedMessage: string;
  brideFamily: FamilySideInfo;
  groomFamily: FamilySideInfo;
  ceremonies: CeremonyItem[];
  gallery: GalleryPhoto[];
  music: WeddingMusicConfig;
  theme: WeddingThemeConfig;
}
