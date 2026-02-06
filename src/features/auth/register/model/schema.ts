import { z } from 'zod'

export const registerSchema = z
  .object({
    full_name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    email: z
      .string()
      .email('Correo electrónico inválido')
      .refine((email) => email.toLowerCase().endsWith('@puce.edu.ec'), {
        message: 'Solo se permiten correos institucionales @puce.edu.ec',
      }),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
    confirm_password: z.string(),
    faculty_id: z.string().min(1, 'Selecciona una facultad'),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: 'Las contraseñas no coinciden',
    path: ['confirm_password'],
  })

export type RegisterFormData = z.infer<typeof registerSchema>
