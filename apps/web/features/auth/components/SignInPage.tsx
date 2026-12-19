"use client";

import { useSearchParams } from "next/navigation";
import { Seo } from "@/components/Seo";
import { TextLink } from "@/components/TextLink";
import { SignInForm } from "./SignInForm";

type Props = {
  type: "signin" | "signup";
  defaultEmail?: string;
};

export const SignInPage = ({ type }: Props) => {
  const searchParams = useSearchParams();
  const defaultEmail = searchParams.get("g") ?? undefined;

  return (
    <div className="flex flex-col gap-4 h-dvh justify-center items-center">
      <Seo
        title={
          type === "signin"
            ? "Sign In"
            : "Create an account"
        }
      />
      <div className="flex flex-col p-8 rounded-lg gap-6 bg-gray-1">
        <div className="flex flex-col gap-4">
          <h2>
            {type === "signin"
              ? "Sign In"
              : "Create an account"
            }
          </h2>
          {type === "signin" ? (
            <p>
              Don't have an account? {" "}
              <TextLink href="/register">
                Sign up for free
              </TextLink>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <TextLink href="/signin">
                Sign in
              </TextLink>
            </p>
          )}
        </div>

        <SignInForm defaultEmail={defaultEmail} />
      </div>
    </div>
  );
};
