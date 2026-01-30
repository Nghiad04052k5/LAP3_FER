import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl">
            Create an account
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <Button variant="outline" className="w-full">
            Sign up with Google
          </Button>

          <div className="text-center text-sm text-gray-500">
            Or sign up with email
          </div>

          <Input type="text" placeholder="Full name" />
          <Input type="email" placeholder="Email address" />
          <Input type="password" placeholder="Password" />

          <Button className="w-full">Continue</Button>

          <p className="text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>

          <p className="text-xs text-center text-gray-500">
            By clicking Continue, you agree to our Terms of Service and Privacy Policy.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
