import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function CardDemo({ onLoginSuccess, onClose }) {
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) return
    onLoginSuccess?.({ email: email.trim() })
    onClose?.()
  }

  const handleGoogleLogin = () => {
    onLoginSuccess?.({ email: "google.user@example.com" })
    onClose?.()
  }

  return (
    <Card className="w-full max-w-sm bg-white shadow-xl">
      <CardHeader>
        <CardTitle>{isSignUp ? "Create an account" : "Login to your account"}</CardTitle>
        <CardDescription>
          {isSignUp
            ? "Enter your email below to create your account"
            : "Enter your email below to login to your account"}
        </CardDescription>
        <CardAction>
          <Button
            type="button"
            variant="link"
            onClick={() => setIsSignUp((prev) => !prev)}
          >
            {isSignUp ? "Login" : "Sign Up"}
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form id="auth-card-form" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                {!isSignUp && (
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                )}
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" form="auth-card-form" className="w-full">
          {isSignUp ? "Sign Up" : "Login"}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleGoogleLogin}
        >
          {isSignUp ? "Sign up with Google" : "Login with Google"}
        </Button>
      </CardFooter>
    </Card>
  )
}
