import Dropdown from "../../Dropdown/Dropdown";
import s from "../BrandSelect/BrandSelect.module.css";

interface Props {
  value: string;
  brands: string[];
  onChange: (value: string) => void;
}

const BrandSelect = ({ value, brands, onChange }: Props) => (
  <div className={s.wrapper}>
    <label htmlFor="brand" className={s.label}>
      Car brand
    </label>
    <Dropdown
      id="brand"
      value={value}
      onChange={onChange}
      placeholder="All brands"
      options={brands.map((b) => ({ value: b, label: b }))}
    />
  </div>
);

export default BrandSelect;
