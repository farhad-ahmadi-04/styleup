"use client";

import handleErrorAuth from "@/actions/auth/handleErrorAuth";
import signinUser from "@/actions/auth/signinUser";
import signupUser from "@/actions/auth/signupUser";
import VerificationSignup from "@/components/auth/verificationSignup";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Mode = "signup" | "signin";

/**
 * Renders the email and password authentication form.
 *
 * Lets users switch between signing up and signing in, submitting credentials,
 * displaying status messages, and showing the signup confirmation component
 * when email verification is required.
 *
 * @returns The authentication card, or the signup confirmation component.
 */
export default function Authentication() {
  const [mode, setMode] = useState("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [verification, setVerification] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setLoading(true);

    try {
      if (mode === "signup") {
        const { data, error } = await signupUser({ email, password });
        if (error) return setStatus(handleErrorAuth(error));

        if (data.session) return router.replace("/");

        if (data.user?.identities?.length === 0) {
          return setStatus("این ایمیل قبلاً ثبت شده است، لطفاً وارد شوید");
        }

        setVerification(true);
      } else {
        const { error } = await signinUser({ email, password });
        if (error) return setStatus(handleErrorAuth(error));
        router.replace("/");
      }
    } catch {
      setStatus("مشکلی پیش آمده، دوباره امتحان کنید");
    } finally {
      setLoading(false);
    }
  }

  if (verification) {
    return <VerificationSignup />;
  }

  return (
    <Card className="md:w-5/12">
      <CardHeader className="flex justify-between items-center">
        <CardTitle>{mode === "signup" ? "ثبت نام" : "ورود به حساب"}</CardTitle>

        <CardAction>
          {(["signup", "signin"] as Mode[]).map((option) => (
            <Button
              key={option}
              type="button"
              aria-pressed={mode === option}
              disabled={loading}
              onClick={() => setMode(option)}
              variant={mode === option ? "outline" : "ghost"}
              className={`transition cursor-pointer ${
                mode === option
                  ? "bg-amber-500 text-white hover:bg-amber-400 hover:text-white"
                  : ""
              }`}
            >
              {option === "signup" ? "ثبت نام" : "ورود"}
            </Button>
          ))}
        </CardAction>
      </CardHeader>

      <CardContent className="mt-6 space-y-4">
        <form onSubmit={handleSubmit} className="space-y-2">
          <div>
            <label htmlFor="email">ایمیل</label>
            <Input
              id="email"
              type="email"
              disabled={loading}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder="you@gmail.com"
            />
          </div>
          <div>
            <label htmlFor="password">رمز</label>
            <Input
              id="password"
              type="password"
              disabled={loading}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
              placeholder="حداقل 6 کاراکتر"
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="bg-amber-500 hover:bg-amber-400 w-full mt-4"
          >
            {mode === "signup" ? "ایجاد حساب" : "ورود"}
          </Button>
        </form>
      </CardContent>
      <CardFooter>
        {status && (
          <p className="text-red-400 text-sm" role="status" aria-live="polite">
            {status}
          </p>
        )}
      </CardFooter>
    </Card>
  );
}
