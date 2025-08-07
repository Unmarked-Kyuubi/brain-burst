// models/Topic.js
import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  choices: [String],
  answer: { type: String, required: true },
  explanation: { type: String, required: true },
});

const topicSchema = new mongoose.Schema({
  topic: { type: String, required: true, unique: true },
  questions: [questionSchema],
});

export const Topic = mongoose.models.Topic || mongoose.model("Topic", topicSchema);
