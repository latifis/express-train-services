const app = require("./app");
const port = 3000;

const accountRoutes = require("./routes/account.routes");

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// untuk account dst
app.use("/api", accountRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
