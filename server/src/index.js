import express from "express";
import dotenv from "dotenv";
import passport from "passport";
import session from "express-session";

// private route authorization config
import privateRouteConfig from "./config/route.config";
import googleAuthConfig from "./config/google.config";

import ConnectDB from "./database/connection";

import Auth from "./api/auth";
import Food from "./api/food";
import Restaurant from "./api/restaurant";
import User from "./api/user";
import Menu from "./api/menu";
import Order from "./api/order";
import Review from "./api/review";
import Image from "./api/image";

dotenv.config();
//adding additional passport configuration
privateRouteConfig(passport);
googleAuthConfig(passport);

const mealrestro = express();

mealrestro.use(express.json());
mealrestro.use(session({ secret: process.env.JWTSECRET }));
mealrestro.use(passport.initialize());
mealrestro.use(passport.session());

mealrestro.get("/", (req, res) => {
  res.json({
    message: "Server is running",
  });
});

//  /auth/signup
mealrestro.use("/auth", Auth);
mealrestro.use("/food", Food);
mealrestro.use("/restaurant", Restaurant);
mealrestro.use("/user", User);
mealrestro.use("/menu", Menu);
mealrestro.use("/order", Order);
mealrestro.use("/review", Review);
mealrestro.use("/image", Image);

mealrestro.listen(3001, () => {
  ConnectDB()
    .then(() => {
      console.log("server is running");
    })
    .catch((err) => {
      console.log("server is running but database connection is failed....");
      console.log(err);
    });
});
