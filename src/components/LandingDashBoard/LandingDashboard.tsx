import classes from "./landingDashBoard.module.css";

const LandingDashboard = () => {
  return (
    <div className={classes.landing}>
      <h1 className={classes.landing__title}>
        <span className={classes.reception}>Ресепшен</span> Абонементы и посещения
      </h1>
    </div>
  );
};

export default LandingDashboard;
