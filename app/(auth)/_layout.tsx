import React from "react";

import SafeArea from "@/components/common/SafeArea";
import { Stack } from "expo-router";

const AuthLayout = () => {
  return (
    <SafeArea className="flex-1 bg-white">
      <Stack screenOptions={{ headerShown: false }} />
    </SafeArea>
  );
};

export default AuthLayout;
