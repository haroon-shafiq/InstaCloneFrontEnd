import { AuthForm } from "@/components/auth/AuthForm"
import { Auth } from "@/constants/Enums"
const page = () => {
  return (
    <div>
        <AuthForm isAuthView={Auth.AuthViewSignUp}/>
    </div>
  )
}

export default page
