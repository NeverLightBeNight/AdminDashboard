import { useState, type ChangeEvent } from "react";
import LandingDashboard from "./components/LandingDashBoard/LandingDashboard";
import { clients as initialClients } from "./data/clients";
import { plans } from "./data/plans";
import Search from "./components/Search";
import Warn from "./components/Warn";
import ClientInfo from "./components/ClientInfo/ClientInfo";
import { getMembershipStatus } from "./utils/membershipStatus";
import { addDays, getToday } from "./utils/date";
import type { IClient } from "./types/t-clients";
import type { IPlan } from "./types/t-plans";

const App = () => {
  const [clients, setClients] = useState<IClient[]>(initialClients);
  const [searchValue, setSearchValue] = useState<string>("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const inputFc = (e: ChangeEvent<HTMLInputElement>): void => {
    setSearchValue(e.target.value);
  };

  const query: string = searchValue.trim().toLowerCase();
  const queryDigits: string = query.replace(/\D/g, "");

  const filteredClients: IClient[] = clients.filter((client) => {
    if (!query) return true;

    const matchName = client.name.toLowerCase().includes(query);
    const phoneDigits = client.phone.replace(/\D/g, "");
    const matchPhone = queryDigits !== "" && phoneDigits.includes(queryDigits);

    return matchName || matchPhone;
  });

  const selectedClient: IClient | null =
    clients.find(({ id }) => id === selectedId) ?? null;

  const getClient = (id: number): void => {
    setSelectedId(id);
  };

  const sellMembership = (clientId: number, planId: number): void => {
    const plan: IPlan | undefined = plans.find(({ id }) => id === planId);
    if (!plan) return;

    setClients((prev) =>
      prev.map((client) => {
        if (client.id !== clientId) return client;
        if (getMembershipStatus(client) === "Активен") return client;

        return {
          ...client,
          membership: {
            planId: plan.id,
            endDate: addDays(getToday(), plan.days),
            visitsLeft: plan.visits,
          },
        };
      })
    );
  };

  const toggleVisit = (clientId: number): void => {
    const today = getToday();

    setClients((prev) =>
      prev.map((client) => {
        if (client.id !== clientId || !client.membership) return client;

        const { visitsLeft } = client.membership;
        const visitedToday = client.visits.includes(today);

        if (visitedToday) {
          return {
            ...client,
            visits: client.visits.filter((date) => date !== today),
            membership: {
              ...client.membership,
              visitsLeft: visitsLeft === null ? null : visitsLeft + 1,
            },
          };
        }

        if (getMembershipStatus(client) !== "Активен") return client;

        return {
          ...client,
          visits: [...client.visits, today],
          membership: {
            ...client.membership,
            visitsLeft: visitsLeft === null ? null : visitsLeft - 1,
          },
        };
      })
    );
  };

  return (
    <>
      <LandingDashboard />
      <div className="container">
        <div className="dashboard">
          <div className="dashboard__search--clients">
            <Search inputFc={inputFc} />

            <ul className="dashboard__search--list">
              {clients.length === 0 && (
                <li className="dashboard__info--clients-p">
                  Не один клиент еще не записан
                </li>
              )}
              {clients.length > 0 && filteredClients.length === 0 && (
                <li className="dashboard__info--clients-p">Ничего не найдено</li>
              )}
              {filteredClients.map((client) => {
                const status = getMembershipStatus(client);

                return (
                  <li
                    key={client.id}
                    className="dashboard__search--list--item"
                    onClick={() => getClient(client.id)}
                  >
                    <div className="dashboard__search--list--info">
                      <h2 className="dashboard__search--list--item-name">
                        {client.name}
                      </h2>
                      <p className="dashboard__search--list--item-phone">
                        {client.phone}
                      </p>
                    </div>

                    <p
                      className="dashboard__search--list--item-status"
                      data-status={status}
                    >
                      {status}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="dashboard__info--clients">
            {selectedClient ? (
              <ClientInfo
                client={selectedClient}
                onSell={sellMembership}
                onToggleVisit={toggleVisit}
              />
            ) : (
              <Warn />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default App;