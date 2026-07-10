export interface Brand {
  id: string;

  name: string;

  slug: string;

  logo: string;

  website?: string;

  country?: string;

  description?: string;

  featured?: boolean;
}