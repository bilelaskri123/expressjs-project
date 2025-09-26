const express = require("express");
const session = require("express-session");
const { check, body, validationResult } = require("express-validator");
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: "343ji43j4n3jn4jk3n",
    resave: false,
    saveUninitialized: true,
  })
);

app.get("/", (req, res) => {
  console.log("Request Object Properties:");
  console.log("baseUrl: " + req.baseUrl);
  console.log("body: " + req.body);
  console.log("cookies: " + req.cookies);
  console.log("hostname: " + req.hostname);
  console.log("ip: " + req.ip);
  console.log("method: " + req.method);
  console.log("originalUrl: " + req.originalUrl);
  console.log("params: " + JSON.stringify(req.params));
  console.log("path: " + req.path);
  console.log("protocol: " + req.protocol);
  console.log("query: " + JSON.stringify(req.query));
  console.log("route: " + JSON.stringify(req.route));
  console.log("secure: " + req.secure);
  console.log("signedCookies: " + req.signedCookies);
  console.log("xhr: " + req.xhr);
  console.log("Headers: " + JSON.stringify(req.headers));
  console.log("user-agent: ", req.header("user-agent"));
  console.log("host: ", req.header("host"));

  console.log("-------------------------------");
  console.log("Response Object Properties:");
  console.log("app: " + res.app);
  console.log("headersSent: " + res.headersSent);
  console.log("locals: " + JSON.stringify(res.locals));
  console.log("statusCode: " + res.statusCode);
  console.log("statusMessage: " + res.statusMessage);

  // res.send("Hello World!");
  // res.sendStatus(200);
  // res.sendStatus(404);
  // res.sendStatus(500);
  res.cookie("username", "Bilel", {
    httpOnly: true,
    expires: new Date(Date.now() + 900000),
  });
  res.type("html");
  // res.redirect("https://bee.net.tn/");
  req.session.name = "Bilel";
  console.log(req.session);

  res.status(200).send("Hello Express");
});

app.get("/download", (req, res) => {
  res.download("./express-handbook.pdf");
});

app.post(
  "/form",
  [
    body("name")
      .isLength({ min: 3 })
      .withMessage("Name must be at least 3 characters long"),
    body("email").isEmail().withMessage("Must be a valid email address"),
    body("age")
      .isNumeric({ min: 1 })
      .withMessage("Age must be a positive integer"),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      let message = errors.formatWith(({ msg }) => msg).array();

      return res.status(400).json({ errors: message });
    }

    const name = req.body.name;
    const email = req.body.email;
    const age = req.body.age;
    console.log(`Name: ${name}, Email: ${email}, Age: ${age}`);

    res.status(200).send("Form data is valid");
  }
);

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
