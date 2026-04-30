/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, StoreLocation } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'refuel-max',
    name: 'Refuel Max',
    description: '1 Piece of Spicy Fried Chicken, Spicy Rice or Jollof Rice, and a 35cl Drink.',
    price: 2500,
    category: 'Combos',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800',
    isBestSeller: true,
  },
  {
    id: 'chicken-chips',
    name: 'Chicken & Chips',
    description: '2 Pieces of our signature Crispy Fried Chicken served with regular fries.',
    price: 3200,
    category: 'Chicken',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800',
    isBestSeller: true,
  },
  {
    id: 'pot-lovers',
    name: "Pot Lovers' Meal",
    description: '8 Pieces of chicken, 2 large sides of rice, and 4 drinks. Perfect for the family.',
    price: 12500,
    category: 'Combos',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'jollof-rice-chicken',
    name: 'Jollof Rice & Chicken',
    description: 'Iconic Nigerian Jollof Rice served with a piece of spicy fried chicken.',
    price: 2200,
    category: 'Rice',
    image: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?auto=format&fit=crop&q=80&w=800',
    isBestSeller: true,
  },
  {
    id: 'spicy-rice',
    name: 'Spicy Fried Rice',
    description: 'Our special spicy fried rice recipe. Full of flavor and heat.',
    price: 1800,
    category: 'Rice',
    image: 'https://images.unsplash.com/photo-1512058560366-c80b0426c6f4?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'chicken-pie',
    name: 'Classic Chicken Pie',
    description: 'Golden flaky crust filled with succulent chicken and vegetables.',
    price: 800,
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1628191010210-a59771599553?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'movenpick-ice-cream',
    name: 'Ice Cream Cup',
    description: 'Vanilla or Chocolate creamy delight.',
    price: 1200,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'coke-35cl',
    name: 'Coca-Cola 35cl',
    description: 'Refreshing classic cola.',
    price: 500,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800',
  }
];

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: 'ikeja-city-mall',
    name: 'Ikeja City Mall',
    address: 'Obafemi Awolowo Way, Alausa, Ikeja',
    city: 'Lagos',
    phone: '+234 801 234 5678',
    coordinates: { lat: 6.6119, lng: 3.3592 },
  },
  {
    id: 'victoria-island',
    name: 'Victoria Island',
    address: 'Adetokunbo Ademola St, Victoria Island',
    city: 'Lagos',
    phone: '+234 801 234 5679',
    coordinates: { lat: 6.4281, lng: 3.4219 },
  },
  {
    id: 'abuja-central',
    name: 'Abuja Central',
    address: 'Area 11, Garki, Central Business District',
    city: 'Abuja',
    phone: '+234 801 234 5680',
    coordinates: { lat: 9.0579, lng: 7.4951 },
  }
];
