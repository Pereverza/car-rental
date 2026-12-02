import { Link } from "react-router-dom";
import { BsAirplane, BsShieldCheck, BsGeoAlt } from "react-icons/bs";
import CarCard from "../../components/CarCard/CarCard";
import { useMoney } from "../../components/Price/Price";
import { cars } from "../../data/cars";
import s from "./HomePage.module.css";

const featured = ["Volkswagen Golf", "Dacia Duster", "Toyota RAV4", "Mercedes-Benz C-Class"]
  .map((title) => cars.find((car) => car.wikiTitle === title))
  .filter((car) => car !== undefined);

const cheapest = Math.min(...cars.map((car) => Number(car.rentalPrice)));

const perks = [
  {
    icon: <BsAirplane />,
    title: "Pick-up at Rinas Airport",
    text: "Your car is waiting at Tirana International Airport, 24/7.",
  },
  {
    icon: <BsShieldCheck />,
    title: "Free cancellation",
    text: "Change your plans up to 48 hours before pick-up at no cost.",
  },
  {
    icon: <BsGeoAlt />,
    title: "Cross the border",
    text: "Green Card for Montenegro, Kosovo and North Macedonia on request.",
  },
];

const HomePage = () => {
  const money = useMoney();

  return (
    <>
      <section className={s.hero}>
        <div className={`container ${s.heroInner}`}>
          <span className={s.kicker}>
            <span className={s.dot} /> {cars.length} cars available today
          </span>
          <h1 className={s.title}>
            Rent a car in <span className={s.glow}>Albania</span>
          </h1>
          <p className={s.subtitle}>
            From Tirana Airport to the Riviera and the Albanian Alps. Clear prices from{" "}
            <strong>{money(cheapest)}</strong> per day, shown in EUR, USD, ALL or UAH.
          </p>
          <div className={s.actions}>
            <Link to="/catalog" className="btn-primary">
              View catalog
            </Link>
            <a href="#popular" className="btn-ghost">
              Popular cars
            </a>
          </div>
        </div>
      </section>

      <section className="container">
        <ul className={s.perks}>
          {perks.map(({ icon, title, text }) => (
            <li key={title} className={s.perk}>
              <span className={s.perkIcon}>{icon}</span>
              <div>
                <h2 className={s.perkTitle}>{title}</h2>
                <p className={s.perkText}>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="popular" className={`container ${s.popular}`}>
        <div className={s.sectionHead}>
          <h2 className={s.sectionTitle}>Popular this season</h2>
          <Link to="/catalog" className={s.allLink}>
            All {cars.length} cars →
          </Link>
        </div>
        <div className={s.grid}>
          {featured.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>
    </>
  );
};

export default HomePage;
