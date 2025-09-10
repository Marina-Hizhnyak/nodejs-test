import { PATH_DB } from "../constants/products.js";
import fs from "node:fs/promises";

const modifyProducts = async () => {
  const data = await fs.readFile(PATH_DB, "utf-8");
  const parsedData = JSON.parse(data);

  const categories = parsedData.map(({ description, ...data }) => data);
  fs.writeFile(PATH_DB, JSON.stringify(categories, null, 2), { encoding: "utf-8" });

};

modifyProducts();