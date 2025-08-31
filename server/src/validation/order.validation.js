import joi from "joi";

export const validateOrderDetails = (orderData) => {
  const Schema = joi.object({
    orderDetails: joi
      .array()
      .items(
        joi.object({
          food: joi.string().hex().length(24).required(), // food _id
          quantity: joi.number().min(1).required(),
          paymentMode: joi.string().valid("COD", "CARD", "UPI").optional(),
          status: joi
            .string()
            .valid("Pending", "Completed", "Cancelled")
            .optional(),
        })
      )
      .required(),
  });

  return Schema.validateAsync(orderData);
};
