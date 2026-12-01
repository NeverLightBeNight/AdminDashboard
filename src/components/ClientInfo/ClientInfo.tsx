import { useState, type ChangeEvent } from "react";
import type { IClient } from "../../types/t-clients";
import { plans } from "../../data/plans";
import { getMembershipStatus } from "../../utils/membershipStatus";
import { formatDate, getToday } from "../../utils/date";
import classes from "./clientInfo.module.css";

interface IClientInfoProps {
  client: IClient;
  onSell: (clientId: number, planId: number) => void;
  onToggleVisit: (clientId: number) => void;
}

const ClientInfo = ({ client, onSell, onToggleVisit }: IClientInfoProps) => {
  const { id, name, phone, membership, visits } = client;
  const [planId, setPlanId] = useState<number | null>(null);

  const status = getMembershipStatus(client);
  const canSell: boolean = status !== "Активен";
  const sortedVisits: string[] = [...visits].sort().reverse();
  const currentPlan = plans.find((p) => p.id === membership?.planId);
  const visitedToday: boolean = visits.includes(getToday());
  const canVisit: boolean = status === "Активен";

  const handlePlan = (e: ChangeEvent<HTMLSelectElement>): void => {
    setPlanId(e.target.value ? Number(e.target.value) : null);
  };

  const handleSell = (): void => {
    if (planId === null) return;
    onSell(id, planId);
    setPlanId(null);
  };

  return (
    <div className={classes.card}>
      <div className={classes.header}>
        <div className={classes.titleRow}>
          <h2 className={classes.name}>{name}</h2>
          <span className={classes.status} data-status={status}>
            {status}
          </span>
        </div>
        <p className={classes.phone}>{phone}</p>
      </div>

      {membership ? (
        <div className={classes.list}>
          <div className={classes.row}>
            <span className={classes.label}>Тариф</span>
            <span className={classes.value}>
              {currentPlan ? currentPlan.title : membership.planId}
            </span>
          </div>
          <div className={classes.row}>
            <span className={classes.label}>Действует до</span>
            <span className={classes.value}>
              {formatDate(membership.endDate)}
            </span>
          </div>
          <div className={classes.row}>
            <span className={classes.label}>Осталось посещений</span>
            <span className={classes.value}>
              {membership.visitsLeft === null
                ? "без ограничений"
                : membership.visitsLeft}
            </span>
          </div>
        </div>
      ) : (
        <p className={classes.empty}>Абонемента нет</p>
      )}

      <button
        type="button"
        className={classes.button}
        disabled={!visitedToday && !canVisit}
        onClick={() => onToggleVisit(id)}
      >
        {visitedToday ? "Отменить посещение" : "Отметить посещение"}
      </button>

      {canSell ? (
        <div className={classes.sell}>
          <select
            className={classes.select}
            value={planId ?? ""}
            onChange={handlePlan}
          >
            <option value="">Выберите тариф</option>
            {plans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.title} — {plan.days} дн. — {plan.price} ₽
              </option>
            ))}
          </select>
          <button
            type="button"
            className={classes.button}
            disabled={planId === null}
            onClick={handleSell}
          >
            Продать абонемент
          </button>
        </div>
      ) : (
        <p className={classes.empty}>
          Абонемент действует, новый продать нельзя
        </p>
      )}

      <div className={classes.history}>
        <div className={classes.historyHeader}>
          <span className={classes.label}>История посещений</span>
          <span className={classes.badge}>{visits.length}</span>
        </div>

        {sortedVisits.length === 0 ? (
          <p className={classes.empty}>Посещений пока не было</p>
        ) : (
          <ul className={classes.visits}>
            {sortedVisits.map((date) => (
              <li key={date} className={classes.visit}>
                {formatDate(date)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ClientInfo;