import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Header from "../../components/Header/Header";
import { useAppDispatch } from "../../Hooks/hooks";
import { fetchCarPhotos } from "../../redux/Slice/photosSlice";
import { fetchRates } from "../../redux/Slice/currencySlice";
import { cars } from "../../data/cars";
import s from "./AppLayout.module.css";

const AppLayout = () => {
  const dispatch = useAppDispatch();

  // Load real data from public APIs once, when the app starts
  useEffect(() => {
    dispatch(fetchCarPhotos(cars.map((car) => car.wikiTitle)));
    dispatch(fetchRates());
  }, [dispatch]);

  return (
    <>
      <Header />
      <main className={s.main}>
        <Outlet />
      </main>
      <footer className={s.footer}>
        <div className="container">
          <p>
            Demo project. Car photos:{" "}
            <a href="https://commons.wikimedia.org" target="_blank" rel="noopener noreferrer">
              Wikimedia Commons
            </a>{" "}
            via the Wikipedia API · Exchange rates:{" "}
            <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer">
              ExchangeRate-API
            </a>{" "}
            · Fleet and prices are sample data based on the Albanian rental market.
          </p>
        </div>
      </footer>
    </>
  );
};

export default AppLayout;
