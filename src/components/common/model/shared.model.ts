export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  selling_price: number | null;
  rating: number;
  color: string[] | null;
  video_url: string | null;
  created_at: string;
  images: string[] | null;
  tags: string[] | null;
  categories: string[] | null;
}

