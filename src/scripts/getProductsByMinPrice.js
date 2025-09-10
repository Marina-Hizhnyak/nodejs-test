import fs from "node:fs/promises";
import { PATH_DB } from "../constants/products.js";

export const getProductsByMinPrice = async (minPrice) => {
  const database = await fs.readFile(PATH_DB, "utf-8");
  const parseDB = JSON.parse(database);

  const filterPrice = parseDB.filter(({ price }) => price >= minPrice);
  return filterPrice;
};

console.log(await getProductsByMinPrice(400));
