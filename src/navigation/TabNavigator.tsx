import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import WorkoutsScreen from "../screens/WorkoutScreen";
import AnalyticsScreen from "../screens/AnalyticsScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Workouts" component={WorkoutsScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
    </Tab.Navigator>
  );
}








// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import WorkoutsScreen from '../screens/WorkoutScreen';
// import AnalyticsScreen from '../screens/AnalyticsScreen';

// export type RootTabParamList = {
//   Workouts: undefined;
//   Analytics: undefined;
// };

// const Tab = createBottomTabNavigator<RootTabParamList>();

// export default function TabNavigator() {
//   return (
//     <Tab.Navigator>
//       <Tab.Screen name="Workouts" component={WorkoutsScreen} />
//       <Tab.Screen name="Analytics" component={AnalyticsScreen} />
//     </Tab.Navigator>
//   );
// }
