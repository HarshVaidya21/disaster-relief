const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { spawn } = require("child_process");
const XLSX = require("xlsx");
const Disaster = require("./models/disaster");

const app = express();
app.use(cors());
app.use(express.json());



mongoose.connect("mongodb://127.0.0.1:27017/disasterDBreal1");

const workbook = XLSX.readFile("disaster_data.xlsx");
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const data = XLSX.utils.sheet_to_json(sheet);

const filteredData = data.map(row => ({
  disaster_type: row["Disaster Type"],
  magnitude:row["Magnitude"],
  subtype: row["Disaster Subtype"],
  country: row["Country"],
  location: row["Location"],
  total_affected: row["Total Affected"],
  total_deaths: row["Total Deaths"],
  latitude: row["Latitude"],
  longitude: row["Longitude"],
  year: row["Start Year"]
}));
const cleanedData = filteredData
  .filter(item =>
    item.latitude != null &&
    item.longitude != null &&
    !isNaN(item.latitude) &&
    !isNaN(item.longitude)
  )
  .map(item => ({
    ...item,
    location: item.location || "Unknown"
  }));
  const limitedData = cleanedData.slice(0, 500);
Disaster.insertMany(limitedData)
  .then(() => console.log("Inserted successfully"), {})
  .catch(err => console.log(err));

app.get("/disasters", async (req,res)=>{
   const data = await Disaster.find();
   res.json(data);
});

// we will use later
// app.post("/allocate", (req, res) => {

//     const { magnitude, alert, time } = req.body;

//     // alert weight
//     let alertWeight = 1;
//     if (alert === "red") alertWeight = 4;
//     else if (alert === "orange") alertWeight = 3;
//     else if (alert === "yellow") alertWeight = 2;

//     // simple time weight (you can improve later)
//     let timeWeight = 3;

//     // priority formula
//     const priority = (0.5 * magnitude) + alertWeight + timeWeight;

//     const python = spawn("python", [
//         "ml/predict.py",
//         magnitude,
//         timeWeight,
//         priority
//     ]);

//     python.stdout.on("data", (data) => {
//         res.json({
//             priority: priority,
//             allocation: data.toString()
//         });
//     });

// });

app.listen(5000, () => console.log("Server running on port 5000"));