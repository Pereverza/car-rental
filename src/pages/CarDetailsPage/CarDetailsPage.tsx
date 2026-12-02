import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { BsArrowLeft, BsCheckCircle, BsFuelPump, BsGear, BsGeoAlt, BsPeople, BsSpeedometer2 } from "react-icons/bs";
import { TbManualGearbox, TbRoad } from "react-icons/tb";
import { useAppDispatch, useAppSelector } from "../../Hooks/hooks";
import { toggleFavorite } from "../../redux/Slice/favoritesSlice";
import BookingForm from "../../components/BookingForm/BookingForm";
import CarPhoto from "../../components/CarPhoto/CarPhoto";
import HeartIcon from "../../components/HeartIcon/HeartIcon";
import Price from "../../components/Price/Price";
import { formatCarId } from "../../Utils/formatCarId";
import { getCarById } from "../../services/api";

import s from "./CarDetailsPage.module.css";

const CarDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const carFromStore = useAppSelector((state) =>
    state.cars.items.find((item) => item.id === id)
  );
  // Fallback for a direct link or page refresh, when the store is still empty
  const car = carFromStore ?? (id ? getCarById(id) : undefined);
  const isFavorite = useAppSelector((state) => (id ? state.favorites.includes(id) : false));

  useEffect(() => {
    if (car) document.title = `${car.brand} ${car.model} — RentalCar Albania`;
    window.scrollTo(0, 0);
  }, [car]);

  if (!car) {
    return (
      <div className={`container ${s.notFound}`}>
        <p>Sorry, this car was not found.</p>
        <Link to="/catalog" className="btn-primary">
          Back to catalog
        </Link>
      </div>
    );
  }

  const specs = [
    { icon: <TbManualGearbox />, label: "Transmission", value: car.transmission },
    { icon: <BsFuelPump />, label: "Fuel", value: car.fuel },
    { icon: <BsPeople />, label: "Seats", value: car.seats },
    { icon: <BsGear />, label: "Engine", value: car.engineSize },
    { icon: <BsSpeedometer2 />, label: "Consumption", value: car.fuelConsumption },
    { icon: <TbRoad />, label: "Mileage", value: `${car.mileage.toLocaleString("en-US")} km` },
  ];

  return (
    <div className={`container ${s.page}`}>
      <Link to="/catalog" className={s.back}>
        <BsArrowLeft aria-hidden="true" /> Back to catalog
      </Link>

      <div className={s.layout}>
        <div className={s.leftColumn}>
          <div className={s.photoWrap}>
            <CarPhoto car={car} className={s.photo} showCredit />
          </div>

          <section className={s.block}>
            <h2 className={s.blockTitle}>Specifications</h2>
            <ul className={s.specGrid}>
              {specs.map(({ icon, label, value }) => (
                <li key={label} className={s.spec}>
                  <span className={s.specIcon}>{icon}</span>
                  <span className={s.specLabel}>{label}</span>
                  <span className={s.specValue}>{value}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={s.block}>
            <h2 className={s.blockTitle}>Equipment</h2>
            <ul className={s.checkList}>
              {[...car.accessories, ...car.functionalities].map((item) => (
                <li key={item}>
                  <BsCheckCircle className={s.checkIcon} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className={s.rightColumn}>
          <div className={s.summary}>
            <div className={s.badges}>
              <span className={s.category}>{car.category}</span>
              <span className={s.carId}>{formatCarId(car.id)}</span>
            </div>

            <div className={s.titleRow}>
              <h1 className={s.title}>
                {car.brand} <span className={s.model}>{car.model}</span>
              </h1>
              <button
                type="button"
                className={`${s.favorite} ${isFavorite ? s.favoriteActive : ""}`}
                onClick={() => dispatch(toggleFavorite(car.id))}
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                aria-pressed={isFavorite}
              >
                <HeartIcon active={isFavorite} size={20} />
              </button>
            </div>

            <p className={s.meta}>
              <BsGeoAlt aria-hidden="true" />
              {car.address} · {car.year} · {car.rentalCompany}
            </p>

            <p className={s.price}>
              <Price eur={Number(car.rentalPrice)} className={s.amount} />
              <span className={s.per}>/ day</span>
            </p>

            <p className={s.description}>{car.description}</p>

            <h2 className={s.blockTitle}>Rental conditions</h2>
            <ul className={s.checkList}>
              {car.rentalConditions.map((cond) => (
                <li key={cond}>
                  <BsCheckCircle className={s.checkIcon} aria-hidden="true" />
                  {cond}
                </li>
              ))}
            </ul>
          </div>

          <BookingForm car={car} />
        </aside>
      </div>
    </div>
  );
};

export default CarDetailsPage;
