export { default as Home } from './Home';
export { default as Auth } from './Auth';
export { default as Orders } from './Orders';
export { default as Tables } from './Tables';   

import butterChicken from '../assets/images/butter-chicken-4.jpg';
import palakPaneer from '../assets/images/Saag-Paneer-1.jpg';

export const popularDishes = [
  { id: 1, image: butterChicken, name: 'Butter Chicken', numberOfOrders: 250 },
  { id: 2, image: palakPaneer, name: 'Palak Paneer', numberOfOrders: 190 },
  { id: 3, image: butterChicken, name: 'Butter Chicken', numberOfOrders: 300 },
  { id: 4, image: butterChicken, name: 'Butter Chicken', numberOfOrders: 250 },
  { id: 5, image: palakPaneer, name: 'Palak Paneer', numberOfOrders: 190 },
  { id: 6, image: butterChicken, name: 'Butter Chicken', numberOfOrders: 300 },
  { id: 7, image: butterChicken, name: 'Butter Chicken', numberOfOrders: 250 },
  { id: 8, image: palakPaneer, name: 'Palak Paneer', numberOfOrders: 190 },
  { id: 9, image: butterChicken, name: 'Butter Chicken', numberOfOrders: 300 },
  { id: 10, image: butterChicken, name: 'Butter Chicken', numberOfOrders: 250 },
  { id: 11, image: palakPaneer, name: 'Palak Paneer', numberOfOrders: 190 },
  { id: 12, image: butterChicken, name: 'Butter Chicken', numberOfOrders: 300 },
];

export const tables = [
  { id: 1, name: "Table 1", status: "Booked", initial: "AM" },
  { id: 2, name: "Table 2", status: "Available", initial: "MB" },
  { id: 3, name: "Table 3", status: "Booked", initial: "JS" },
  { id: 4, name: "Table 4", status: "Available", initial: "HR" },
  { id: 5, name: "Table 5", status: "Booked", initial: "PL" },
  { id: 6, name: "Table 6", status: "Available", initial: "RT" },
  { id: 7, name: "Table 7", status: "Booked", initial: "LC" },
  { id: 8, name: "Table 8", status: "Available", initial: "DP" },
  { id: 9, name: "Table 9", status: "Booked", initial: "NK" },
  { id: 10, name: "Table 10", status: "Available", initial: "SB" },
  { id: 11, name: "Table 11", status: "Available", initial: "TH" },
];
