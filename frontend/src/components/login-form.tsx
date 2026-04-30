
import { Link } from "react-router-dom"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Button } from "./ui/button"
import { ButtonPrimary, FormWrapper, InputField, LabelField } from "@/constants"
function LoginForm() {
    return (
        <div>
            <div className={FormWrapper + " mb-5"}>
                <div className="mb-5">
                    <h1 className="text-[18px] font-semibold">Welcome Back</h1>
                    <p className="text-sm text-gray-400">Enter your email and password to access your account</p>
                </div>
                <form className="space-y-4">
                    <div>
                        <Label className={LabelField}>Email</Label>
                        <Input className={InputField} type="email" placeholder="Enter Your Email" />
                    </div>
                    <div>
                        <Label className={LabelField}>Password</Label>
                        <Input className={InputField} type="password" placeholder="Enter Your Password" />
                    </div>
                    <Button className={ButtonPrimary + " w-full"}>Login</Button>
                </form>
            </div>
            <p className="text-gray-400 text-sm">Don't have a account? <Link className="hover:underline text-blue-600 font-semibold" to="/register">Register</Link></p>
        </div>
    )
}

export default LoginForm