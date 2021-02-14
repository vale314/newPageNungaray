const express = require("express");
const path = require("path");
const router = new express.Router();
const app = express();
const fs = require("fs");
const http = require("http");
const https = require("https");
const bodyParser = require("body-parser");
const config = require("./config/index.json");
const Photos = require("mongoose").model("Photos").connect(config.dbUri);

const forceSsl = require("express-force-ssl");
app.use(forceSsl);

var options = {
  key: fs.readFileSync("./server/www/keys/key.pem", "utf8"),
  ca: fs.readFileSync("./server/www/keys/ca.crt", "utf8"),
  cert: fs.readFileSync("./server/www/keys/crt.crt", "utf8"),
};

app.use(bodyParser.json());

router.get("/video", (req, res) => {
  const path = "./server/assets/rafa.mp4";

  const head = {
    "Accept-Ranges": "bytes",
    "Content-Type": "video/mp4",
  };

  res.writeHead(200, head);
  fs.createReadStream(path).pipe(res);
});

router.get("/showall", (req, res) => {
  new Promise((resolve, reject) => {
    Photos.find({}, (err, photos) => {
      if (err) return resolve(0);

      return resolve(photos);
    });
  }).then((a) => {
    if (a == 0) return res.status(400).json({ error: "Errror Or Null" }).end();
    return res.status(200).json(a).end();
  });
});

router.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "./dist/index.html"));
});

app.use(express.static("./dist"));
app.use("/", router);

http.createServer(app).listen(80, "0.0.0.0");
https.createServer(options, app).listen(443, "0.0.0.0");

/*app.listen(80,'0.0.0.0' ,()=>{
    console.log("Server Is Running");
})*/
