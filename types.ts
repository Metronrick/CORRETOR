
export interface Property {
  id: number;
  title: string;
  type: 'Apartamento' | 'Casa' | 'Terreno' | 'Comercial';
  purpose: 'Venda' | 'Aluguel';
  price: number;
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  bedrooms: number;
  suites: number;
  bathrooms: number;
  area: number;
  garageSpaces: number;
  description: string;
  images: string[];
  featured: boolean;
  user_id?: string;
}

export interface Agent {
  id: number;
  name: string;
  role: string;
  imageUrl: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  imageUrl: string;
}

export interface BlogPost {
  id: number;
  title: string;
  author: string;
  date: string;
  summary: string;
  content: string;
  imageUrl: string;
}
