/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Chicken' | 'Rice' | 'Snacks' | 'Drinks' | 'Combos';
  image: string;
  isBestSeller?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  coordinates: { lat: number; lng: number };
}
