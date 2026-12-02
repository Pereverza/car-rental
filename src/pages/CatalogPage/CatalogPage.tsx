import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../Hooks/hooks";
import { fetchCars, resetCars } from "../../redux/Slice/carsSlice";
import Filters, { type FilterValues } from "../../components/Filters/Filters";
import CarList from "../../components/CarList/CarList";
import LoadMoreButton from "../../components/LoadMoreButton/LoadMoreButton";
import Loader from "../../components/Loader/Loader";
import { sanitizeFilters } from "../../Utils/sanitizeFilters";
import { getBrands } from "../../services/api";
import { CATEGORIES } from "../../data/cars";

import s from "./CatalogPage.module.css";

type CatalogFilters = FilterValues & { category?: string };

// All brands from the catalog, so the list does not shrink after filtering
const brands = getBrands();

const CatalogPage = () => {
  const dispatch = useAppDispatch();
  const { items: cars, totalPages, totalCars, isLoading } = useAppSelector(
    (state) => state.cars
  );

  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<CatalogFilters>({});

  useEffect(() => {
    dispatch(fetchCars({ ...sanitizeFilters(filters), page: page.toString() }));
  }, [dispatch, page, filters]);

  const applyFilters = (next: CatalogFilters) => {
    dispatch(resetCars());
    setPage(1);
    setFilters(next);
  };

  // Form filters keep the selected category chip
  const handleFormFilter = (formValues: FilterValues) =>
    applyFilters({ ...formValues, category: filters.category });

  const handleCategory = (category?: string) =>
    applyFilters({ ...filters, category });

  const handleLoadMore = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  return (
    <div className={`container ${s.catalogPage}`}>
      <div className={s.heading}>
        <div>
          <h1 className={s.title}>Car catalog</h1>
          <p className={s.subtitle}>Pick-up in Tirana, Rinas Airport, Durrës, Vlorë, Saranda and Shkodër</p>
        </div>
      </div>

      <Filters onFilter={handleFormFilter} brands={brands} />

      <div className={s.toolbar}>
        <div className={s.chips} role="group" aria-label="Car class">
          <button
            type="button"
            className={`${s.chip} ${!filters.category ? s.chipActive : ""}`}
            onClick={() => handleCategory(undefined)}
          >
            All
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`${s.chip} ${filters.category === category ? s.chipActive : ""}`}
              onClick={() => handleCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        {!isLoading && (
          <p className={s.count} aria-live="polite">
            Found: <strong>{totalCars}</strong> {totalCars === 1 ? "car" : "cars"}
          </p>
        )}
      </div>

      {cars.length === 0 && !isLoading && (
        <p className={s.empty}>No cars match these filters. Try a higher price or another brand.</p>
      )}

      <div className={s.cardList}>
        <CarList cars={cars} />
      </div>

      {isLoading && <Loader />}

      <LoadMoreButton
        onClick={handleLoadMore}
        visible={!isLoading && page < totalPages && cars.length > 0}
      />
    </div>
  );
};

export default CatalogPage;
