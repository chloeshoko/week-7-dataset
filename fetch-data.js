import fs from "fs";
import path from "node:path";


const url = "https://data.cityofnewyork.us/resource/if26-z6xq.json";
const response = await fetch(url);
const dropoffLocations = await response.json();

console.log(`Fetched ${dropoffLocations.length} dropoff locations.`);

const dataDir = path.join("src", "lib", "data");
fs.mkdirSync(dataDir, { recursive: true });

const outputPath = path.join(dataDir, "DropoffLocation.json");
fs.writeFileSync(outputPath, JSON.stringify(dropoffLocations, null, 2));
console.log(`Saved to ${outputPath}`);