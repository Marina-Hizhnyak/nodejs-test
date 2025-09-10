import fs from "node:fs/promises";
import { PATH_DB } from "../constants/products.js";

export const getTotalPrice = async () => {
  const dataBase = await fs.readFile(PATH_DB, "utf-8");
  const parseDB = JSON.parse(dataBase);

  let total = 0;
  for (const product of parseDB) {
    total += Number(product.price);
  }

  return total;
};

console.log(await getTotalPrice());