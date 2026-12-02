import { Link } from "react-router-dom";
import { useAppSelector } from "../../Hooks/hooks";
import CarCard from "../../components/CarCard/CarCard";
import { cars } from "../../data/cars";
import s from "./FavoritesPage.module.css";

const FavoritesPage = () => {
  const favorites = useAppSelector((state) => state.favorites);
  // Take cars from the full catalog, not only from the loaded page
  const favoriteCars = cars.filter((car) => favorites.includes(car.id));

  return (
    <div className={`container ${s.favoritesPage}`}>
      <h1 className={s.title}>Your favorite cars</h1>

      {favoriteCars.length === 0 ? (
        <div className={s.empty}>
          <p>You have not saved any cars yet. Tap the heart on a car to keep it here.</p>
          <Link to="/catalog" className="btn-primary">
            Browse the catalog
          </Link>
        </div>
      ) : (
        <div className={s.cardList}>
          {favoriteCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
