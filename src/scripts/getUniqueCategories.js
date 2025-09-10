import { PATH_DB } from "../constants/products.js";
import fs from "node:fs/promises";

const getUniqueCategories = async () => {
  const data = await fs.readFile(PATH_DB);
  const parsedData = JSON.parse(data);

  return parsedData.reduce((acc, { category }) => {
    if (!acc.includes(category)) {
      acc.push(category);
    }
    return acc;
  }, []);

};

console.log(await getUniqueCategories());