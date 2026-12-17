import type { ReactNode } from "react";
import { ButtonAnchor, ButtonLink } from "./Button";

type Props = {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
  position: string;
};

/**
 * The "Start free" action. Goes to the lead form at /start, unless
 * APP_SIGNUP_URL is set, in which case it links straight to the app sign-up.
 */
export function StartFreeLink({ children, size = "md", className, position }: Props) {
  const signup = process.env.APP_SIGNUP_URL;
  if (signup) {
    return (
      <ButtonAnchor href={signup} size={size} className={className} data-track="trial_cta" data-position={position}>
        {children}
      </ButtonAnchor>
    );
  }
  return (
    <ButtonLink href="/start" size={size} className={className} data-track="trial_cta" data-position={position}>
      {children}
    </ButtonLink>
  );
}
