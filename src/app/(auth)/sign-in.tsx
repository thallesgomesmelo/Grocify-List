import { useAuth } from "@clerk/expo";
import { AuthView } from "@clerk/expo/native";
import { useRouter } from "expo-router";
import { useEffect } from "react";

export default function Page() {
  const router = useRouter();
  const { isSignedIn } = useAuth({ treatPendingAsSignedOut: false });

  useEffect(() => {
    if (isSignedIn) {
      router.replace("/(home)");
    }
  }, [isSignedIn, router]);

  return <AuthView mode="signInOrUp" />;
}
