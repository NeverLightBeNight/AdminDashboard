import { useState, type ChangeEvent } from "react";
import LandingDashboard from "./components/LandingDashBoard/LandingDashboard";
import { clients } from "./data/clients";
import Search from "./components/Search";
import Warn from "./components/Warn";
import ClientInfo from "./components/ClientInfo/ClientInfo";
import type { IClient } from "./types/t-clients";
import { getMembershipStatus } from "./utils/membershipStatus";

const App = () => {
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
                <li className="dashboard__info--clients-p">
                  Ничего не найдено
                </li>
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
            {selectedClient ? <ClientInfo client={selectedClient} /> : <Warn />}
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
