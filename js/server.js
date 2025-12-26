const app = require("express")();
const grpc_client = require("./grpc_client");

const PORT = 3000;  

app.get("/", (req, res) => {
  res.send("Hello from Express server!");
}   );


// REST → gRPC proxy
app.get("/add", async (req, res) => {
  try {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    if (Number.isNaN(a) || Number.isNaN(b)) {
      return res.status(400).json({ error: "Invalid numbers" });
    }

    const result = await grpc_client.add(a, b);
    res.json({ result });
  } catch (err) {
    console.error("gRPC error:", err);
    res.status(500).json({ error: "gRPC service unavailable" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
}   );