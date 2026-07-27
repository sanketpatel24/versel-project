import { createRequire } from "module";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);

let countriesData;
try {
  countriesData = require("../src/data/countries.json");
} catch (e) {
  try {
    const fs = require("fs");
    const filePath = path.join(__dirname, "..", "src", "data", "countries.json");
    const raw = fs.readFileSync(filePath, "utf8");
    countriesData = JSON.parse(raw);
  } catch (err) {
    countriesData = { error: true, msg: "Failed to load countries data", data: [] };
  }
}

export default function handler(req, res) {
  try {
    res.setHeader("Access-Control-Allow-Credentials", true);
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET,OPTIONS,PATCH,DELETE,POST,PUT"
    );
    res.setHeader(
      "Access-Control-Allow-Headers",
      "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
    );

    if (req.method === "OPTIONS") {
      res.status(200).end();
      return;
    }

    res.status(200).json(countriesData);
  } catch (err) {
    res.status(500).json({
      error: true,
      message: err.message,
    });
  }
}
