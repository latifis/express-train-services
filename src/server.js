const app = require("./app");
const port = 3000;

const routes = require("./routes/index.routes");

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api", routes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
