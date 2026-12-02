import { type FC, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { toast } from "react-toastify";
import { useMoney } from "../Price/Price";
import type { Car } from "../../redux/Slice/carsSlice";
import s from "./BookingForm.module.css";

const DAY = 24 * 60 * 60 * 1000;

interface Props {
  car: Car;
}

const BookingForm: FC<Props> = ({ car }) => {
  const money = useMoney();
  const [formData, setFormData] = useState({ name: "", email: "", comment: "" });
  const [[startDate, endDate], setDates] = useState<[Date | null, Date | null]>([null, null]);

  const pricePerDay = Number(car.rentalPrice);
  // Same pick-up and return day still counts as one rental day
  const days =
    startDate && endDate
      ? Math.max(1, Math.round((endDate.getTime() - startDate.getTime()) / DAY))
      : 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!startDate || !endDate) {
      toast.error("Please choose pick-up and return dates.");
      return;
    }

    toast.success(
      `Thank you, ${formData.name}! ${car.brand} ${car.model} is reserved for ${days} ${
        days === 1 ? "day" : "days"
      }. We will email you at ${formData.email}.`
    );

    setFormData({ name: "", email: "", comment: "" });
    setDates([null, null]);
  };

  return (
    <form onSubmit={handleSubmit} className={s.form}>
      <div>
        <h2 className={s.title}>Book this car</h2>
        <p className={s.subtitle}>No payment now: you pay at pick-up.</p>
      </div>

      <div className={s.fields}>
        <input
          className="field"
          type="text"
          name="name"
          placeholder="Your name"
          value={formData.name}
          onChange={handleChange}
          autoComplete="name"
          required
        />
        <input
          className="field"
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          autoComplete="email"
          required
        />
        <DatePicker
          selectsRange
          startDate={startDate}
          endDate={endDate}
          onChange={(dates) => setDates(dates)}
          minDate={new Date()}
          monthsShown={1}
          placeholderText="Pick-up date – return date"
          className="field"
          dateFormat="dd.MM.yyyy"
          calendarStartDay={1}
        />
        <textarea
          className={`field ${s.textarea}`}
          name="comment"
          placeholder="Comment (flight number, child seat...)"
          value={formData.comment}
          onChange={handleChange}
        />
      </div>

      <div className={s.summary} aria-live="polite">
        {days > 0 ? (
          <>
            <span>
              {days} {days === 1 ? "day" : "days"} × {money(pricePerDay)}
            </span>
            <strong className={s.total}>{money(days * pricePerDay)}</strong>
          </>
        ) : (
          <span>Choose dates to see the total price</span>
        )}
      </div>

      <button type="submit" className="btn-primary">
        Book now
      </button>
    </form>
  );
};

export default BookingForm;
