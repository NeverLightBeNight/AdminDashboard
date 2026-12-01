import LandingDashboard from "./components/LandingDashBoard/LandingDashboard";
import { clients } from "./data/clients";

const App = () => {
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
            />

            <ul className="dashboard__search--list">
              {clients.length === 0 && <p className="dashboard__info--clients-p">Не один клиент еще не записан</p>}
              {clients.map((client) => (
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
            <p className="dashboard__info--clients-p">{clients.length === 0 && 'Не один клиент еще не записан'}</p>
            <p className="dashboard__info--clients-p">Выберите клиента</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
