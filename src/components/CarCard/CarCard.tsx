import { type FC } from "react";
import { Link } from "react-router-dom";
import { BsFuelPump, BsGeoAlt, BsPeople } from "react-icons/bs";
import { TbManualGearbox } from "react-icons/tb";
import type { Car } from "../../redux/Slice/carsSlice";
import { toggleFavorite } from "../../redux/Slice/favoritesSlice";
import { useAppDispatch, useAppSelector } from "../../Hooks/hooks";
import HeartIcon from "../HeartIcon/HeartIcon";
import CarPhoto from "../CarPhoto/CarPhoto";
import Price from "../Price/Price";
import s from "./CarCard.module.css";

interface CarCardProps {
  car: Car;
}

const CarCard: FC<CarCardProps> = ({ car }) => {
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector((state) => state.favorites.includes(car.id));
  const city = car.address.split(",")[1]?.trim();

  return (
    <article className={s.card}>
      <div className={s.media}>
        <CarPhoto car={car} className={s.photo} />
        <span className={s.category}>{car.category}</span>
        <button
          type="button"
          className={`${s.favoriteButton} ${isFavorite ? s.favoriteActive : ""}`}
          onClick={() => dispatch(toggleFavorite(car.id))}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
        >
          <HeartIcon active={isFavorite} size={18} />
        </button>
      </div>

      <div className={s.body}>
        <div className={s.titleRow}>
          <h3 className={s.title}>
            {car.brand} <span className={s.model}>{car.model}</span>
          </h3>
          <span className={s.year}>{car.year}</span>
        </div>

        <p className={s.location}>
          <BsGeoAlt aria-hidden="true" />
          {city} · {car.rentalCompany}
        </p>

        <ul className={s.specs}>
          <li>
            <TbManualGearbox aria-hidden="true" />
            {car.transmission}
          </li>
          <li>
            <BsFuelPump aria-hidden="true" />
            {car.fuel}
          </li>
          <li>
            <BsPeople aria-hidden="true" />
            {car.seats} seats
          </li>
        </ul>

        <div className={s.footer}>
          <p className={s.price}>
            <Price eur={Number(car.rentalPrice)} className={s.amount} />
            <span className={s.per}>/ day</span>
          </p>
          <Link to={`/catalog/${car.id}`} className={s.button}>
            Details
          </Link>
        </div>
      </div>
    </article>
  );
};

export default CarCard;
