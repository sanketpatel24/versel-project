import fs from "fs";
import path from "path";

export default function handler(req, res) {
  try {
    const filePath = path.join(process.cwd(), "data", "countries.json");

    const file = fs.readFileSync(filePath, "utf8");

    const data = JSON.parse(file);

    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({
      error: true,
      message: err.message,
    });
  }
}