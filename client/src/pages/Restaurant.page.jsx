import React from "react";
import { Outlet } from "react-router-dom";

// Layout
import RestaurantLayout from "../layouts/Restaurant.layout";

const Restaurant = () => {
  return (
    <>
      <h2>Restaurant</h2>
      <Outlet />
    </>
  );
};

const RestaurantWithLayout = RestaurantLayout(Restaurant);

export default RestaurantWithLayout;
