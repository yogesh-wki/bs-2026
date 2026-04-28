import { z } from "zod"

export const loginSchema = z.object({
    email: z.pipe(
        z.string().email("Invalid email address"),
        z.string().min(1, { message: "Email is requerid" })
    ),
    password: z.string().min(8, { message: "8 letter is requerid" })
})
export type LoginFormValue = z.infer<typeof loginSchema>

export const loginDefaultValue: LoginFormValue = {
    email: "",
    password: ""
}