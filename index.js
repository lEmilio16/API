const express = require('express');
const app = express();
const port = 3000;
const insertEncodingsRoute = require("./routes/Encondings");


app.get('/', (req, res) => {
  res.send('Hello World, esta es la api!');
});

app.use("/encodings", insertEncodingsRoute);

app.listen(port, () => {
    console.log("Servidor activo")
});