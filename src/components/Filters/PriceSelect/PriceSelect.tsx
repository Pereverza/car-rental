import { type ChangeEvent } from "react";
import { useMoney } from "../../Price/Price";
import s from "../PriceSelect/PriceSelect.module.css";

interface PriceSelectProps {
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
}

// Max price per day in EUR; shown in the currency chosen in the header
const prices = ["30", "40", "50", "60", "80", "120", "150"];

const PriceSelect = ({ value, onChange }: PriceSelectProps) => {
  const money = useMoney();

  return (
    <div className={s.wrapper}>
      <label htmlFor="price" className={s.label}>
        Price / day
      </label>
      <select id="price" name="price" value={value} onChange={onChange} className="field">
        <option value="">Any price</option>
        {prices.map((price) => (
          <option key={price} value={price}>
            Up to {money(Number(price))}
          </option>
        ))}
      </select>
    </div>
  );
};

export default PriceSelect;
