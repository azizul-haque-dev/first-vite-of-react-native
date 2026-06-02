import { clsx } from "clsx";
import { styled } from "nativewind";
import React from "react";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);

const SafeArea = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <SafeAreaView className={clsx("flex-1", className)}>
      {children}
    </SafeAreaView>
  );
};

export default SafeArea;
