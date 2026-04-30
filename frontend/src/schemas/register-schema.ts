import { z } from "zod"
export const registerSchema = z.object({
    fullName: z.string().min(1, { message: "Full name is requerid" }),
    email: z.pipe(
        z.string().min(1, { message: "Email is requeired" }),
        z.string().email("Invalid email address")
    ),
    password: z.string().min(8, { message: "8 letter is requerid" }),
    phone: z.string().min(10, { message: "10 letter is requerid" })
})
export type RegisterFormValue = z.infer<typeof registerSchema>
export const registerDefaultValue: RegisterFormValue = {
    fullName: "",
    email: "",
    password: "",
    phone: ""
}