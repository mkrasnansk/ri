"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import z from "zod";
import { ButtonIcon } from "../ButtonIcon";
import AuthFeedbackMessage from "./AuthFeedBackMessage";

export const signInWithEmailSchema = z.object({
  email: z.string().email(),
});
// default next-auth error messages mapped for each error type.
const errors = {
  Signin: "Skúste sa prihlásiť s iným účtom.",
  OAuthSignin: "Skúste sa prihlásiť s iným účtom.",
  OAuthCallback: "Skúste sa prihlásiť s iným účtom.",
  OAuthCreateAccount: "Skúste sa prihlásiť s iným účtom.",
  EmailCreateAccount: "Skúste sa prihlásiť s iným účtom.",
  Callback: "Skúste sa prihlásiť s iným účtom.",
  OAuthAccountNotLinked:
    "Na overenie vašej identity sa prihláste tým istým účtom, ktorý ste pôvodne použili.",
  EmailSignin: "E-mail sa nepodarilo odoslať.",
  CredentialsSignin:
    "Prihlásenie zlyhalo. Skontrolujte, či sú zadané údaje správne.",
  SessionRequired: "Pre prístup na túto stránku sa prosím prihláste.",
  default: "Nie je možné sa prihlásiť.",
};

const SigninPage = () => {
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();

  const handleSignOut = () => {
    signOut();
  };
  const callbackUrl = searchParams.get("callbackUrl");
  const errorType = searchParams.get("error");

  const [isLoading, setIsLoading] = useState({
    google: false,
  });

  const error = errorType && (errors[errorType] ?? errors.default);

  const handleSignIn = useCallback(
    (type) => async () => {
      setIsLoading((prev) => ({ ...prev, [type]: true }));

      await signIn(type, {
        callbackUrl: callbackUrl || "/",
      });

      setIsLoading((prev) => ({ ...prev, [type]: false }));
    },
    [callbackUrl]
  );

  return (
    <div className="relative w-full ">
      {/* <MetaTags title="Sign in" description="Sign in to your account" /> */}
      <div className="flex  justify-center ">
        <div className="flex flex-col gap-2 w-full max-w-md ">
          {session && (
            <div className="text-sm text-center text-brand">
              Ste prihlásený ako {session.user.name}.
            </div>
          )}
          <div className="flex justify-center">
            <AuthFeedbackMessage
              message={error ? error : session ? session.user.email : ""}
            />
          </div>
          {session && session.role === 34 && (
            <div className="text-sm text-center text-secondary-500 mb-4">
              <p>Ste administrátor.</p>
            </div>
          )}
          <div className="flex w-full flex-col gap-3">
            {!session ? (
              <ButtonIcon
                press={handleSignIn("google")}
                className="border-2 text-[#bcff00] rounded-md p-4 flex justify-center"
              >
                <FcGoogle size={20} />
                prihlasit sa cez google
              </ButtonIcon>
            ) : (
              <ButtonIcon
                press={handleSignOut}
                className="border-2 text-red-600 rounded-md p-4 flex justify-center "
              >
                <FcGoogle size={20} />
                odhlasit sa
              </ButtonIcon>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SigninPage;

export async function getServerSideProps({ req, res }) {
  const session = await getServerAuthSession({ req, res });

  // If the user is already logged in, redirect.
  if (session) {
    return { redirect: { destination: "/" } };
  }

  // Could return the providers as an array if we wanted.
  // const providers = await getProviders();

  return {
    props: {},
  };
}
