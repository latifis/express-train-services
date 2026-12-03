const app = require("./app");
const port = 3000;

const routes = require("./routes/index.routes");

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api", routes);
app.all("/*splat", (req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
