import { faker } from "@faker-js/faker";
import { createFakeProduct } from "../utils/createFakeProduct.js";
import fs from "node:fs/promises";
import { PATH_DB } from "../constants/products.js";


export const generateProducts = async (num) => {
  const data = await fs.readFile(PATH_DB, "utf-8");
  const dataParse = JSON.parse(data);

  const products = faker.helpers.multiple(createFakeProduct, { count: num });
  const NewData = [...dataParse, ...products];
  fs.writeFile(PATH_DB, JSON.stringify(NewData, null, 2), "utf-8");
  return NewData;
};
(generateProducts(3));