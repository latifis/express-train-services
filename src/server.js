const app = require("./app");
const port = 3000;
const { sendError } = require("./utils/response.utils");

const routes = require("./routes/index.routes");

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api", routes);
app.all("/*splat", (req, res) => {
  sendError(res, { message: "Route not found", statusCode: 404 });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
