import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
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
    </View>
  );
}
