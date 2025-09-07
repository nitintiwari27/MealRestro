import React from "react";

// Layout
import CheckoutLayout from "../layouts/Checkout.layout";

const Checkout = () => {
  return <div>Checkout</div>;
};

const CheckoutWithLayout = CheckoutLayout(Checkout);

export default CheckoutWithLayout;
