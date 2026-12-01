import type { IPlans } from "../types/t-plans";

export const plans: IPlans[] = [
  {
    id: 1,
    title: "Разовое",
    visits: 1,
    days: 7,
    price: 1000,
  },
  {
    id: 2,
    title: "8 занятий",
    visits: 8,
    days: 30,
    price: 6000,
  },
  {
    id: 3,
    title: "Безлимит",
    visits: null,
    days: 30,
    price: 9000,
  },
];
