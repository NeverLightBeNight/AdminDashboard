import type { IClient } from "../../types/t-clients";
import classes from "./clientInfo.module.css";

interface IClientInfoProps {
  client: IClient;
}

const formatDate = (iso: string): string => {
  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}`;
};

const ClientInfo = ({ client }: IClientInfoProps) => {
  const { name, phone, membership, visits } = client;

  const sortedVisits: string[] = [...visits].sort().reverse();

  return (
    <div className={classes.card}>
      <div className={classes.header}>
        <h2 className={classes.name}>{name}</h2>
        <p className={classes.phone}>{phone}</p>
      </div>

      {membership ? (
        <div className={classes.list}>
          <div className={classes.row}>
            <span className={classes.label}>Тариф</span>
            <span className={classes.value}>{membership.planId}</span>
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