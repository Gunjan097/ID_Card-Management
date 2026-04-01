import { celebrate, Joi, Segments } from "celebrate";

export const createSchoolValidator = celebrate({
  [Segments.BODY]: Joi.object({
    schoolName: Joi.string().min(2).max(120).required(),
    address: Joi.string().allow("", null),
    phoneNumber: Joi.string().allow("", null),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
  }),
});
