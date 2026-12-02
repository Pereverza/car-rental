import { useAppDispatch, useAppSelector } from "../../Hooks/hooks";
import { CURRENCIES, setCurrency } from "../../redux/Slice/currencySlice";
import s from "./CurrencySwitcher.module.css";

const LABELS: Record<string, string> = { EUR: "€", USD: "$", ALL: "L", UAH: "₴" };

const CurrencySwitcher = () => {
  const dispatch = useAppDispatch();
  const { currency, isLive, updated } = useAppSelector((state) => state.currency);

  const title = isLive
    ? `Live exchange rates, updated ${updated}`
    : "Approximate rates (live rates are loading)";

  return (
    <div className={s.switcher} role="group" aria-label="Currency" title={title}>
      {CURRENCIES.map((code) => (
        <button
          key={code}
          type="button"
          className={`${s.option} ${currency === code ? s.active : ""}`}
          onClick={() => dispatch(setCurrency(code))}
          aria-pressed={currency === code}
        >
          <span className={s.symbol}>{LABELS[code]}</span>
          {code}
        </button>
      ))}
      {isLive && <span className={s.live} aria-label="Live rates" />}
    </div>
  );
};

export default CurrencySwitcher;
