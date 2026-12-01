import type { IClient, MembershipStatus } from "../types/t-clients";
import { getToday } from "./date";

export const getMembershipStatus = (client: IClient): MembershipStatus => {
  const { membership } = client;

  if (!membership) return "Нет абонемента";
  if (membership.endDate < getToday()) return "Истёк";
  if (membership.visitsLeft === 0) return "Занятия закончились";
  return "Активен";
};