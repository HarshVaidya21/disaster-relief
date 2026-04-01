const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { faker } = require("@faker-js/faker");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/disasterDB");

const EarthquakeSchema = new mongoose.Schema({
  place: String,
  magnitude: Number,
  time: String,
  alert: String,
  latitude: Number,
  longitude: Number
});

const Earthquake = mongoose.model("Earthquake", EarthquakeSchema);


// Generate Fake Data Route
app.get("/generate", async (req, res) => {
  await Earthquake.deleteMany();

  const fakeData = [];

  for (let i = 0; i < 10; i++) {
    fakeData.push({
      place: faker.location.city(),
      magnitude: faker.number.float({ min: 3, max: 8, precision: 0.1 }),
      time: faker.date.recent().toLocaleString(),
      alert: faker.helpers.arrayElement(["Low", "Medium", "High"]),
      latitude: faker.location.latitude(),
      longitude: faker.location.longitude()
    });
  }

  await Earthquake.insertMany(fakeData);

  res.json({ message: "Fake earthquake data generated" });
});


// Fetch data
app.get("/earthquakes", async (req, res) => {
  const data = await Earthquake.find();
  res.json(data);
});

app.listen(5000, () => console.log("Server running on port 5000"));