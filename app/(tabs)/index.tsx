import SafeArea from "@/components/common/SafeArea";
import "@/global.css";
import { Link } from "expo-router";
import { Text } from "react-native";

export default function Index() {
  return (
    <SafeArea className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link
        href="/onboarding"
        className="mt-4 rounded bg-primary px-4 py-2 text-white"
      >
        Get Started
      </Link>
      <Link
        href="/(auth)/sign-in"
        className="mt-4 rounded bg-primary px-4 py-2 text-white"
      >
        sign in
      </Link>
      <Link
        className="mt-4 rounded bg-primary px-4 py-2 text-white"
        href="/subscription/insights"
      >
        {" "}
        Link to Insights
      </Link>
      <Link
        className="mt-4 rounded bg-primary px-4 py-2 text-white"
        href={{ pathname: "/subscription/[id]", params: { id: "claude cod" } }}
      >
        {" "}
        Link to claude code
      </Link>
    </SafeArea>
  );
}
