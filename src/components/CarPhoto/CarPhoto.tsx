import { useState } from "react";
import { useAppSelector } from "../../Hooks/hooks";
import type { Car } from "../../redux/Slice/carsSlice";
import s from "./CarPhoto.module.css";

interface Props {
  car: Car;
  className?: string;
  showCredit?: boolean;
}

/** Real photo of the model, loaded from the Wikipedia API */
const CarPhoto = ({ car, className = "", showCredit = false }: Props) => {
  const photo = useAppSelector((state) => state.photos.byTitle[car.wikiTitle]);
  const status = useAppSelector((state) => state.photos.status);
  const [loaded, setLoaded] = useState(false);

  const failed = status === "error" || (status === "done" && !photo);

  return (
    <div className={`${s.frame} ${className}`}>
      {!loaded && !failed && <div className={s.shimmer} />}
      {failed && (
        <div className={s.fallback}>
          {car.brand} {car.model}
        </div>
      )}
      {photo && (
        <img
          src={photo.src}
          alt={`${car.brand} ${car.model}`}
          className={`${s.img} ${loaded ? s.visible : ""}`}
          onLoad={() => setLoaded(true)}
          loading="lazy"
        />
      )}
      {showCredit && photo && (
        <a
          className={s.credit}
          href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.file)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Photo: Wikimedia Commons
        </a>
      )}
    </div>
  );
};

export default CarPhoto;
