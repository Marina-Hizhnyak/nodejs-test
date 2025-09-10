import { PATH_DB } from "../constants/products.js";
import fs from "node:fs/promises";

const groupProductsByCategories = async () => {
  const data = await fs.readFile(PATH_DB, "utf-8");
  const parsedData = JSON.parse(data);

  const grouped = {};

  for (const product of parsedData) {
    const category = product.category;
    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(product.name);
  }

  return grouped;
};

console.log(await groupProductsByCategories());