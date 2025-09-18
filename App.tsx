import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import TabNavigator from "./src/navigation/TabNavigator";
import { WorkoutProvider } from "./src/context/WorkoutContext";

export default function App() {
  return (
    <WorkoutProvider>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </WorkoutProvider>
  );
}
