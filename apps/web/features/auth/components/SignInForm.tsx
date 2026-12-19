"use client";

import { sanitizeUrl } from "@braintree/sanitize-url";
import { cn } from "@chatbot/ui/lib/cn"
import { useEffect, useState } from "react";
import { getProviders, signIn, useSession } from "next-auth/react";
import { useQueryState } from "nuqs";
import { useRouter } from "next/navigation";
import { toast } from "@/lib/toast";
import Link from "next/link";
import { TextLink } from "@/components/TextLink";
type Props = {
  defaultEmail?: string;
  className?: string;
};

export const SignInForm = ({
    defaultEmail,
    className,
}: Props) => {
    const router = useRouter();
    const [authError, setAuthError] = useQueryState("error");
    const [redirectPath] = useQueryState("redirectPath");
    const { status } = useSession();
    const [authLoading, setAuthLoading] = useState(false);
    const [isLoadingProviders, setIsLoadingProviders] = useState(true);

    const [emailValue, setEmailValue] = useState(defaultEmail ?? "");

    const [providers, setProviders] =
        useState<Awaited<ReturnType<typeof getProviders>>>();

    const hasNoAuthProvider = 
        !isLoadingProviders && Object.keys(providers ?? {}).length === 0;

    useEffect(() => {
        if (status === "authenticated") {
            router.replace(redirectPath ? sanitizeUrl(redirectPath) : "/typebots");
            return;
        }
        (async () => {
            const providers = await getProviders();
            setProviders(providers ?? undefined);
            setIsLoadingProviders(false);
        })();
    }, [status, router]);

    useEffect(() => {
        if (authError === "ip-banned") {
        toast({
            type: "info",
            description:
            "Your account has suspicious activity and is being reviewed by our team. Feel free to contact us.",
        });
        }
    }, [authError]);

    if (hasNoAuthProvider)
        return (
            <p>
                You need to{" "}
                <TextLink
                    href="https://docs.typebot.com/self-hosting/configuration"
                    isExternal
                >
                    configure at least one auth provider (Email, Google, GitHub, Facebook or Azure AD).
                </TextLink>
            </p>
        )
    return (
        <div className={cn("flex flex-col gap-6 w-[330px]")}>
            
        </div>
    )
}