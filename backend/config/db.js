import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://Arti:Lessismore16@my-dashboard.2nppcon.mongodb.net/artiDashboardDatabase"
    )
    .then(() => console.log("DB CONNECTED"))
    .catch((err) => console.log(err.message));
};
