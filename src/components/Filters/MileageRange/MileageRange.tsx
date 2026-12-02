import { type ChangeEvent } from "react";
import s from "../MileageRange/MileageRange.module.css";

interface MileageRangeProps {
  from: string;
  to: string;
  onFromChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  onToChange: (e: ChangeEvent<HTMLSelectElement>) => void;
}

// Real odometer values of rental cars (km)
const mileageValues = ["10000", "20000", "30000", "40000", "50000", "60000"];

const MileageRange = ({ from, to, onFromChange, onToChange }: MileageRangeProps) => {
  return (
    <div className={s.wrapper}>
      <span className={s.label}>Car mileage / km</span>
      <div className={s.rangeBox}>
        <select
          value={from}
          onChange={onFromChange}
          className={`field ${s.left}`}
          aria-label="Mileage from"
        >
          <option value="">From</option>
          {mileageValues.map((val) => (
            <option key={`from-${val}`} value={val}>
              From {Number(val).toLocaleString("en-US")}
            </option>
          ))}
        </select>

        <select
          value={to}
          onChange={onToChange}
          className={`field ${s.right}`}
          aria-label="Mileage to"
        >
          <option value="">To</option>
          {mileageValues.map((val) => (
            <option key={`to-${val}`} value={val}>
              To {Number(val).toLocaleString("en-US")}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default MileageRange;
