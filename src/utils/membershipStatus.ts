import type { IClient, MembershipStatus } from "../types/t-clients";

const getToday = (): string => {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
};

export const getMembershipStatus = (client: IClient): MembershipStatus => {
  const { membership } = client;

  if (!membership) return "Нет абонемента";
  if (membership.endDate < getToday()) return "Истёк";
  if (membership.visitsLeft === 0) return "Занятия закончились";
  return "Активен";
};