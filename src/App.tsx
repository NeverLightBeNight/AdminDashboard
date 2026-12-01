import { useState, type ChangeEvent } from "react";
import LandingDashboard from "./components/LandingDashBoard/LandingDashboard";
import { clients } from "./data/clients";

const App = () => {
  const [searchValue, setSearchValue] = useState<string>("");

  const inputFc = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(() => e.target.value);
  };

  const query = searchValue.trim().toLowerCase();
  const queryDigits = query.replace(/\D/g, "");

  const filteredClients = clients.filter((client) => {
    if (!query) return true;

    const matchName = client.name.toLowerCase().includes(query);
    const phoneDigits = client.phone.replace(/\D/g, "");

    const matchPhone = queryDigits !== "" && phoneDigits.includes(queryDigits);

    return matchName || matchPhone;
  });
  return (
    <>
      <LandingDashboard />
      <div className="container">
        <div className="dashboard">
          <div className="dashboard__search--clients">
            <input
              type="search"
              placeholder="Поиск по имени или телефону..."
              className="dashboard__search--input"
              onChange={inputFc}
            />

            <ul className="dashboard__search--list">
              {clients.length === 0 && (
                <p className="dashboard__info--clients-p">
                  Не один клиент еще не записан
                </p>
              )}
              {filteredClients.map((client) => (
                <li key={client.id} className="dashboard__search--list--item">
                  <div className="dashboard__search--list--info">
                    <h2 className="dashboard__search--list--item-name">
                      {client.name}
                    </h2>
                    <p className="dashboard__search--list--item-phone">
                      {client.phone}
                    </p>
                  </div>

                  <p className="dashboard__search--list--item-status">
                    Активен
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="dashboard__info--clients">
            <p className="dashboard__info--clients-p">
              {clients.length === 0 && "Не один клиент еще не записан"}
            </p>
            <p className="dashboard__info--clients-p">Выберите клиента</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
