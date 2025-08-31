import joi from "joi";

export const validateUserId = (userId) => {
  const Schema = joi.object({
    _id: joi.string().hex().length(24).required(), // MongoDB ObjectId
  });

  return Schema.validateAsync(userId);
};

export const validateUserData = (userData) => {
  const Schema = joi.object({
    email: joi.string().email().optional(),
    fullName: joi.string().min(3).max(50).optional(),
    phoneNumber: joi
      .string()
      .pattern(/^[0-9]{10}$/) // exactly 10 digits
      .optional(),
    address: joi.array().items(joi.string()).optional(), // multiple addresses allowed
  });

  return Schema.validateAsync(userData);
};
