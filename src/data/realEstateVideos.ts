export interface RealEstateVideoItem {
  id: string;
  indexLabel: string;
  youtubeId: string;
  youtubeUrl: string;
  title: string;
  category: string;
  description: string;
}

export const REAL_ESTATE_VIDEOS: readonly RealEstateVideoItem[] = [
  {
    id: 'real-estate-01',
    indexLabel: '01',
    youtubeId: '7DKlSdu2Ybk',
    youtubeUrl: 'https://youtu.be/7DKlSdu2Ybk',
    title: 'Real Estate Showcase 01',
    category: 'Property Film · Listing Highlight',
    description:
      'Cinematic property presentation designed to capture spatial flow, natural light, and buyer attention.',
  },
  {
    id: 'real-estate-02',
    indexLabel: '02',
    youtubeId: 'd54Fmx8zFlo',
    youtubeUrl: 'https://youtu.be/d54Fmx8zFlo',
    title: 'Real Estate Showcase 02',
    category: 'Architectural Tour · Walkthrough',
    description:
      'Guided interior and exterior tour highlighting architectural proportions, finishes, and atmosphere.',
  },
  {
    id: 'real-estate-03',
    indexLabel: '03',
    youtubeId: 'r_q7qVFFkv0',
    youtubeUrl: 'https://youtu.be/r_q7qVFFkv0',
    title: 'Real Estate Showcase 03',
    category: 'Visual Reel · Market Feature',
    description:
      'Clean, fast-paced visual cut tailored for modern real estate campaigns, landing pages, and social reach.',
  },
  {
    id: 'real-estate-04',
    indexLabel: '04',
    youtubeId: '9S2Ur3QdT9s',
    youtubeUrl: 'https://youtu.be/9S2Ur3QdT9s',
    title: 'Real Estate Showcase 04',
    category: 'Luxury Residence · Visual Story',
    description:
      'Editorial real estate reel pairing smooth camera movement with crisp pacing for premium property marketing.',
  },
];
