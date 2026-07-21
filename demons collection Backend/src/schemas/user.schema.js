const Joi = require('joi')

const userSchema = Joi.object({
    nombre:Joi.string().trim().min(3).max(20).pattern(/^(?=.*\p{L})[\p{L}\p{N}]+$/u).required().messages({
        'string.min': 'nombre-min',
        'string.max': 'nombre-max',
        'any.required': 'nombre-requerido',
        'string.pattern.base':'nombre-caracteres'

    }),
    email: Joi.string().email().required().messages({
        'string.email': 'email-invalido',
        'any.required': 'email-requerido'
    }),
    password: Joi.string().min(6).max(20).required().messages({
        'string.min': 'password-min',
        'string.max': 'password-max',
        'any.required': 'password-requerido'
    })
})

const loginSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'email-invalido',
        'any.required': 'email-requerido'
    }),
    password: Joi.string().min(6).max(20).required().messages({
        'string.min': 'password-min',
        'string.max': 'password-max',
        'any.required': 'password-requerido'
        
    })
})

const updateSchema = Joi.object({
    nombre:Joi.string().trim().min(3).max(20).pattern(/^(?=.*\p{L})[\p{L}\p{N}]+$/u).messages({
        'string.min': 'nombre-min',
        'string.max': 'nombre-max',
        'string.pattern.base':'nombre-caracteres'
    }),

    email: Joi.string().email().messages({
        'string.email': 'email-invalido',
    }),

    passwordActual: Joi.string().min(6).max(20).messages({
        'string.min': 'password-min',
        'string.max': 'password-max',
    }),

    passwordNueva: Joi.string().min(6).max(20).messages({
        'string.min': 'password-min',
        'string.max': 'password-max', 
    })
})

module.exports = { userSchema, loginSchema, updateSchema}
