import { useEffect, useState } from "react";
import { useAppSelector } from "../../Hooks/hooks";
import type { Car } from "../../redux/Slice/carsSlice";
import s from "./CarPhoto.module.css";

interface Props {
  car: Car;
  className?: string;
  showCredit?: boolean;
}

/** "Škoda Fabia" -> "skoda-fabia" (name of the local copy in public/cars) */
const slug = (title: string) =>
  title
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Real photo of the model, loaded from the Wikipedia API.
 * If Wikimedia does not answer (rate limit, blocker, offline),
 * a local copy of the same photo from /public/cars is shown instead.
 */
const CarPhoto = ({ car, className = "", showCredit = false }: Props) => {
  const photo = useAppSelector((state) => state.photos.byTitle[car.wikiTitle]);
  const status = useAppSelector((state) => state.photos.status);

  const localSrc = `/cars/${slug(car.wikiTitle)}.jpg`;
  const apiFailed = status === "error" || (status === "done" && !photo);

  const [src, setSrc] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    if (photo) setSrc(photo.src);
    else if (apiFailed) setSrc(localSrc);
  }, [photo, apiFailed, localSrc]);

  const handleError = () => {
    if (src !== localSrc) {
      setSrc(localSrc); // Wikimedia failed: switch to the local copy
    } else {
      setBroken(true); // both failed: show the model name
    }
  };

  return (
    <div className={`${s.frame} ${className}`}>
      {!loaded && !broken && <div className={s.shimmer} />}
      {broken && (
        <div className={s.fallback}>
          {car.brand} {car.model}
        </div>
      )}
      {src && !broken && (
        <img
          src={src}
          alt={`${car.brand} ${car.model}`}
          className={`${s.img} ${loaded ? s.visible : ""}`}
          onLoad={() => setLoaded(true)}
          onError={handleError}
          loading="lazy"
        />
      )}
      {showCredit && (
        <a
          className={s.credit}
          href={
            photo
              ? `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.file)}`
              : `https://en.wikipedia.org/wiki/${encodeURIComponent(car.wikiTitle)}`
          }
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
