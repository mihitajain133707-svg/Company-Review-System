import http from "http";
import app from "./app.js";

const server = http.createServer(app);
const port = process.env.PORT || 8000;
server.listen(port, () => {
  console.log(`App listening to port ${port}`);
});
