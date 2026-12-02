import Dropdown from "../../Dropdown/Dropdown";
import s from "../MileageRange/MileageRange.module.css";

interface MileageRangeProps {
  from: string;
  to: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
}

// Real odometer values of rental cars (km)
const mileageValues = ["10000", "20000", "30000", "40000", "50000", "60000"];
const km = (val: string) => Number(val).toLocaleString("en-US");

const MileageRange = ({ from, to, onFromChange, onToChange }: MileageRangeProps) => (
  <div className={s.wrapper}>
    <span className={s.label}>Car mileage / km</span>
    <div className={s.rangeBox}>
      <Dropdown
        value={from}
        onChange={onFromChange}
        placeholder="From"
        ariaLabel="Mileage from"
        // "From" can't be bigger than the chosen "To"
        options={mileageValues
          .filter((val) => !to || Number(val) <= Number(to))
          .map((val) => ({ value: val, label: `From ${km(val)}` }))}
      />
      <Dropdown
        value={to}
        onChange={onToChange}
        placeholder="To"
        ariaLabel="Mileage to"
        options={mileageValues
          .filter((val) => !from || Number(val) >= Number(from))
          .map((val) => ({ value: val, label: `To ${km(val)}` }))}
      />
    </div>
  </div>
);

export default MileageRange;
