import axios from "axios";
import { cars } from "../data/cars";
import type { Car } from "../redux/Slice/carsSlice";

/* ---------- Fleet (local demo data with the same shape as a real API) ---------- */

const PAGE_SIZE = 8;

export interface CarsResponse {
  cars: Car[];
  totalCars: number;
  page: number;
  totalPages: number;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchCarsAPI = async (
  params: Record<string, string | number>
): Promise<CarsResponse> => {
  await delay(250); // keeps the loader visible, like a real request

  const page = Number(params.page) || 1;
  const brand = params.brand?.toString();
  const category = params.category?.toString();
  const maxPrice = Number(params.rentalPrice) || Infinity;
  const mileageFrom = Number(params.mileageFrom) || 0;
  const mileageTo = Number(params.mileageTo) || Infinity;

  const filtered = cars.filter(
    (car) =>
      (!brand || car.brand === brand) &&
      (!category || car.category === category) &&
      Number(car.rentalPrice) <= maxPrice &&
      car.mileage >= mileageFrom &&
      car.mileage <= mileageTo
  );

  const start = (page - 1) * PAGE_SIZE;

  return {
    cars: filtered.slice(start, start + PAGE_SIZE),
    totalCars: filtered.length,
    page,
    totalPages: Math.ceil(filtered.length / PAGE_SIZE),
  };
};

export const getBrands = (): string[] =>
  [...new Set(cars.map((car) => car.brand))].sort();

export const getCarById = (id: string): Car | undefined =>
  cars.find((car) => car.id === id);

/* ---------- Wikipedia API: real photos of each car model ---------- */

export interface CarPhoto {
  src: string;
  /** File name on Wikimedia Commons, used for the photo credit link */
  file: string;
}

interface WikiPage {
  title: string;
  thumbnail?: { source: string };
  pageimage?: string;
}

interface WikiResponse {
  query: {
    normalized?: { from: string; to: string }[];
    redirects?: { from: string; to: string }[];
    pages: Record<string, WikiPage>;
  };
}

export const fetchCarPhotosAPI = async (
  titles: string[]
): Promise<Record<string, CarPhoto>> => {
  const { data } = await axios.get<WikiResponse>("https://en.wikipedia.org/w/api.php", {
    params: {
      action: "query",
      prop: "pageimages",
      piprop: "thumbnail|name",
      pithumbsize: 960,
      redirects: 1,
      format: "json",
      origin: "*", // allows the request from the browser (CORS)
      titles: titles.join("|"),
    },
  });

  // Wikipedia may rename a title (normalize or redirect): map it back to ours
  const original: Record<string, string> = {};
  titles.forEach((t) => (original[t] = t));
  data.query.normalized?.forEach(({ from, to }) => (original[to] = original[from] ?? from));
  data.query.redirects?.forEach(({ from, to }) => (original[to] = original[from] ?? from));

  const photos: Record<string, CarPhoto> = {};
  Object.values(data.query.pages).forEach((page) => {
    if (page.thumbnail && page.pageimage) {
      photos[original[page.title] ?? page.title] = {
        src: page.thumbnail.source,
        file: page.pageimage,
      };
    }
  });
  return photos;
};

/* ---------- Exchange rates API: live prices in EUR, USD, ALL, UAH ---------- */

export interface RatesResponse {
  rates: Record<string, number>;
  updated: string;
}

export const fetchRatesAPI = async (): Promise<RatesResponse> => {
  const { data } = await axios.get("https://open.er-api.com/v6/latest/EUR");
  if (data.result !== "success") throw new Error("Rates are not available");
  return { rates: data.rates, updated: data.time_last_update_utc };
};
