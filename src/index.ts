import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/index";
import logger from "./logger";
import morgan from "morgan";
import cors from "cors";
const app = express();
app.use(
  cors({
    origin: "http://localhost:3600",
  })
);
dotenv.config();
app.use(express.json());
const morganFormat = ":method :url :status :response-time ms";
app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          method: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  })
);
const PORT = process.env.PORT || 3700;

import userRouter from "./routes/userRoutes";

app.use("/api/v1/users", userRouter);

import accountRouter from "./routes/accountRoutes";

app.use("/api/v1/account", accountRouter);
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    logger.error(error);
  });
