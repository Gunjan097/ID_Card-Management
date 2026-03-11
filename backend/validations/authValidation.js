import { celebrate, Joi, Segments } from "celebrate";

export const loginValidator = celebrate({
  [Segments.BODY]: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
  }),
});

export const createAdminValidator = celebrate({
  [Segments.BODY]: Joi.object({
    username: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
    permissions: Joi.object({
      manageSchools: Joi.boolean().default(false),
      exportData: Joi.boolean().default(false),
    }).optional(),
  }),
});
