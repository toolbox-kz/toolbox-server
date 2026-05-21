import express from "express";
import cors from "cors";
import toolRoutes from "../admin-tool/tool.routes";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/tools", toolRoutes);


app.listen(8000, () => {
  console.log("server running on port 8000");
});