// import dotenv from "dotenv";
// dotenv.config(); // or dotenv.config({ path: ".env.local" });

// console.log("MONGODB_URI:", process.env.MONGODB_URI);


// import { dbConnect } from "../lib/dbConnect.js";
// import { Topic } from "../models/Topic.js";
// import { questions as quizData } from "../src/data/questions.js";



// async function seed() {
//   await dbConnect();

//   for (const [topic, questions] of Object.entries(quizData)) {
//     await Topic.findOneAndUpdate(
//       { topic },
//       { topic, questions },
//       { upsert: true, new: true }
//     );
//     console.log(`Seeded: ${topic}`);
//   }

//   console.log("✅ All topics seeded.");
//   process.exit(0);
// }

// seed().catch(console.error);


import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

console.log("MONGODB_URI:", process.env.MONGODB_URI);

import { dbConnect } from "../lib/dbConnect.js";
import { Topic } from "../models/Topic.js";
import { questions as quizData } from "../src/data/questions.js";

async function seed() {
  const uri = process.env.MONGODB_URI;
  await dbConnect(uri); // ✅ Pass it in

  for (const [topic, questions] of Object.entries(quizData)) {
    await Topic.findOneAndUpdate(
      { topic },
      { topic, questions },
      { upsert: true, new: true }
    );
    console.log(`Seeded: ${topic}`);
  }

  console.log("✅ All topics seeded.");
  process.exit(0);
}

seed().catch(console.error);
