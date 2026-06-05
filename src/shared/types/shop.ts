export interface ShopTheme {
  bg: string;
  surface: string;
  surface2: string;
  ink: string;
  text: string;
  ash: string;
  accent: string;
  accent2: string;
  accentSoft: string;
  mode: 'light' | 'dark';
}

export interface Shop {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  logo: string;
  address: string;
  workingHours: string;
  theme: ShopTheme;
}
