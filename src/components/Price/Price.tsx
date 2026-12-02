import { useAppSelector } from "../../Hooks/hooks";
import type { Currency } from "../../redux/Slice/currencySlice";

export const formatMoney = (amount: number, currency: Currency) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);

/** Converts a price from EUR into the currency chosen in the header */
export const useMoney = () => {
  const { currency, rates } = useAppSelector((state) => state.currency);
  return (eur: number) => formatMoney(eur * rates[currency], currency);
};

interface PriceProps {
  eur: number;
  className?: string;
}

const Price = ({ eur, className }: PriceProps) => {
  const money = useMoney();
  return <span className={className}>{money(eur)}</span>;
};

export default Price;
