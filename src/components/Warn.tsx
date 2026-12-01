import { clients } from "../data/clients";

const Warn = () => {
  return (
    <>
      <p className="dashboard__info--clients-p">
        {clients.length === 0 && "Не один клиент еще не записан"}
      </p>
      <p className="dashboard__info--clients-p">Выберите клиента</p>
    </>
  );
};

export default Warn;
