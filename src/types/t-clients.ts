export type MembershipStatus =
  | "Активен"
  | "Истёк"
  | "Занятия закончились"
  | "Нет абонемента";
export interface IMemberShip {
  planId: number;
  endDate: string;
  visitsLeft: number | null;
}

export interface IClient {
  id: number;
  name: string;
  phone: string;
  membership: IMemberShip | null;
  visits: string[];
  subscription?: {
    visitsLeft: number | null;  
    visitDates: string[];   
  };
}
