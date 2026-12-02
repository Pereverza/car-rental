import Dropdown from "../../Dropdown/Dropdown";
import { useMoney } from "../../Price/Price";
import s from "../PriceSelect/PriceSelect.module.css";

interface PriceSelectProps {
  value: string;
  onChange: (value: string) => void;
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
      <Dropdown
        id="price"
        value={value}
        onChange={onChange}
        placeholder="Any price"
        options={prices.map((price) => ({ value: price, label: `Up to ${money(Number(price))}` }))}
      />
    </div>
  );
};

export default PriceSelect;
