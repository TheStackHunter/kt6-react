import mongoose from "mongoose";

export default async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Успешное подключение к базе данных");
  } catch (err) {
    console.log("Ошибка при подключении к БД: " + err);
    process.exit(1);
  }
}