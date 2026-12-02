import { useState } from "react";
import BrandSelect from "../Filters/BrandSelect/BrandSelect";
import PriceSelect from "../Filters/PriceSelect/PriceSelect";
import MileageRange from "../Filters/MileageRange/MileageRange";
import s from "../Filters/Filters.module.css";

export type FilterValues = {
  brand?: string;
  rentalPrice?: string;
  mileageFrom?: string;
  mileageTo?: string;
};

interface FiltersProps {
  onFilter: (filters: FilterValues) => void;
  brands: string[];
}

const Filters = ({ onFilter, brands }: FiltersProps) => {
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [mileageFrom, setMileageFrom] = useState("");
  const [mileageTo, setMileageTo] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilter({ brand, rentalPrice: price, mileageFrom, mileageTo });
  };

  const handleReset = () => {
    setBrand("");
    setPrice("");
    setMileageFrom("");
    setMileageTo("");
    onFilter({});
  };

  const hasValues = Boolean(brand || price || mileageFrom || mileageTo);

  return (
    <form className={s.filters} onSubmit={handleSubmit}>
      <BrandSelect
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
        brands={brands}
      />
      <PriceSelect value={price} onChange={(e) => setPrice(e.target.value)} />
      <MileageRange
        from={mileageFrom}
        to={mileageTo}
        onFromChange={(e) => setMileageFrom(e.target.value)}
        onToChange={(e) => setMileageTo(e.target.value)}
      />
      <div className={s.actions}>
        <button type="submit" className="btn-primary">
          Search
        </button>
        {hasValues && (
          <button type="button" className={s.reset} onClick={handleReset}>
            Reset
          </button>
        )}
      </div>
    </form>
  );
};

export default Filters;
