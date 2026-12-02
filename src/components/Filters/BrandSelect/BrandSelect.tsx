import React from "react";
import s from "../BrandSelect/BrandSelect.module.css";

interface Props {
  value: string;
  brands: string[];
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const BrandSelect: React.FC<Props> = ({ value, brands, onChange }) => (
  <div className={s.wrapper}>
    <label htmlFor="brand" className={s.label}>
      Car brand
    </label>
    <select id="brand" value={value} onChange={onChange} className="field">
      <option value="">All brands</option>
      {brands.map((b) => (
        <option key={b} value={b}>
          {b}
        </option>
      ))}
    </select>
  </div>
);

export default BrandSelect;
