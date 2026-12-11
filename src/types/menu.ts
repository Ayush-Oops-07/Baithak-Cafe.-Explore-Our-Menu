export type MenuCategoryId =
  | 'mocktails'
  | 'milkshakes'
  | 'cold-coffee'
  | 'tea-coffee'
  | 'snacks'
  | 'maggi'
  | 'sandwich'
  | 'pizza';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
  addon?: {
    id: string;
    label: string;
    price: number;
  };
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  price?: number;
  sizes?: {
    small: number;
    large: number;
  };
  description: string;
  image: string;
  addon?: {
    id: string;
    label: string;
    price: number;
  };
  isSignature?: boolean;
  tag?: string;
}

export interface CartItem {
  cartKey: string;
  itemId: string;
  name: string;
  category: MenuCategoryId;
  image: string;
  size?: 'Small' | 'Large';
  addonLabel?: string;
  addonPrice: number;
  unitPrice: number;
  quantity: number;
}

export type OrderType = 'dine-in' | 'takeaway' | 'delivery';
