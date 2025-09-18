import React, { createContext, useContext, useEffect, useState } from "react";

type SetType = {
  reps: string;
  rir?: string;
  weight: string;
};

type ExerciseType = {
  name: string;
  sets: SetType[];
};

type WorkoutType = {
  id: string;
  date: string;
  exercises: ExerciseType[];
};

type WorkoutContextType = {
  workouts: WorkoutType[];
  addWorkout: (workout: Omit<WorkoutType, "id">) => Promise<void>;
  refreshWorkouts: () => Promise<void>;
};

const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

export const WorkoutProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [workouts, setWorkouts] = useState<WorkoutType[]>([]);

  // Load from JSON Server
  const refreshWorkouts = async () => {
    try {
      const res = await fetch("http://10.0.2.2:3001/workouts")
;
      const data = await res.json();
      setWorkouts(data);
    } catch (err) {
      console.error("Error fetching workouts:", err);
    }
  };

  // Add workout to JSON Server
  const addWorkout = async (workout: Omit<WorkoutType, "id">) => {
    try {
      const res = await fetch("http://10.0.2.2:3001/workouts"
, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(workout),
      });
      const saved = await res.json();
      setWorkouts((prev) => [...prev, saved]); // local update too
    } catch (err) {
      console.error("Error adding workout:", err);
    }
  };

  useEffect(() => {
    refreshWorkouts();
  }, []);

  return (
    <WorkoutContext.Provider value={{ workouts, addWorkout, refreshWorkouts }}>
      {children}
    </WorkoutContext.Provider>
  );
};

export const useWorkout = () => {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw new Error("useWorkout must be used inside a WorkoutProvider");
  }
  return context;
};









// import React, { createContext, useContext, useState } from "react";

// type SetType = {
//   reps: string;
//   rir: string;
//   weight: string;
// };

// type ExerciseType = {
//   name: string;
//   sets: SetType[];
// };

// type WorkoutType = {
//   id: string;
//   date: string;
//   exercises: ExerciseType[];
// };

// type WorkoutContextType = {
//   workouts: WorkoutType[];
//   addWorkout: (workout: WorkoutType) => void;
// };

// const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

// export const WorkoutProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [workouts, setWorkouts] = useState<WorkoutType[]>([]);

//   const addWorkout = (workout: WorkoutType) => {
//     setWorkouts((prev) => [...prev, workout]);
//   };

//   return (
//     <WorkoutContext.Provider value={{ workouts, addWorkout }}>
//       {children}
//     </WorkoutContext.Provider>
//   );
// };

// export const useWorkout = () => {
//   const context = useContext(WorkoutContext);
//   if (!context) {
//     throw new Error("useWorkout must be used inside a WorkoutProvider");
//   }
//   return context;
// };






































































// forget the code you gave, this is the screen: 

// import React, { useState } from "react"; import {   View,   Text,   StyleSheet,   FlatList,   TouchableOpacity,   Modal,   TextInput,   Button,   ScrollView, } from "react-native"; import { useWorkout } from "../context/WorkoutContext";  export default function WorkoutsScreen() {   const { workouts, addWorkout } = useWorkout();    const [modalVisible, setModalVisible] = useState(false);   const [exercises, setExercises] = useState<any[]>([]);   const [expandedWorkout, setExpandedWorkout] = useState<string | null>(null);    const handleAddExercise = () => {     setExercises((prev) => [       ...prev,       { name: "", sets: [{ reps: "", rir: "", weight: "" }] },     ]);   };    const handleAddSet = (exerciseIndex: number) => {     const newExercises = [...exercises];     newExercises[exerciseIndex].sets.push({ reps: "", rir: "", weight: "" });     setExercises(newExercises);   };    const handleChangeExerciseName = (index: number, text: string) => {     const newExercises = [...exercises];     newExercises[index].name = text;     setExercises(newExercises);   };    const handleChangeSet = (     exerciseIndex: number,     setIndex: number,     field: string,     value: string   ) => {     const newExercises = [...exercises];     newExercises[exerciseIndex].sets[setIndex][field] = value;     setExercises(newExercises);   };    const handleSaveWorkout = async () => {   const cleanedExercises = exercises     .map((exercise) => ({       ...exercise,       sets: exercise.sets.filter((set: { reps: any; weight: any; }) => set.reps && set.weight),     }))     .filter((exercise) => exercise.name && exercise.sets.length > 0);    if (cleanedExercises.length === 0) return;    const newWorkout = {     date: new Date().toLocaleDateString(),     exercises: cleanedExercises,   };    await addWorkout(newWorkout);  // now goes to db.json   setExercises([]);   setModalVisible(false); };     //   const handleSaveWorkout = () => { //   if (exercises.length === 0) return;  //   // Filter sets: keep only those with reps AND weight //   const cleanedExercises = exercises //     .map((exercise) => ({ //       ...exercise, //       sets: exercise.sets.filter( //         (set: { reps: string; weight: string; }) => set.reps.trim() !== "" && set.weight.trim() !== "" //       ), //     })) //     // Drop exercises that have no valid sets or no name //     .filter((exercise) => exercise.name.trim() !== "" && exercise.sets.length > 0);  //   if (cleanedExercises.length === 0) { //     // nothing valid to save //     return; //   }  //   const newWorkout = { //     id: Date.now().toString(), //     date: new Date().toLocaleDateString(), //     exercises: cleanedExercises, //   };  //   addWorkout(newWorkout); //   setExercises([]); //   setModalVisible(false); // };       const renderWorkoutCard = ({ item }: any) => {     const isExpanded = expandedWorkout === item.id;      return (       <TouchableOpacity         style={styles.card}         onPress={() =>           setExpandedWorkout(isExpanded ? null : item.id)         }       >         <Text style={styles.cardTitle}>{item.date}</Text>         {isExpanded && (           <View style={styles.cardContent}>             {item.exercises.map((exercise: any, i: number) => (               <View key={i} style={styles.exerciseBlock}>                 <Text style={styles.exerciseTitle}>{exercise.name}</Text>                 {exercise.sets.map((set: any, j: number) => (                   <Text key={j} style={styles.setText}>                     Set {j + 1}: {set.reps} reps @ {set.weight}kg (RIR {set.rir})                   </Text>                 ))}               </View>             ))}           </View>         )}       </TouchableOpacity>     );   };    return (     <View style={styles.container}>       <FlatList         data={workouts}         keyExtractor={(item) => item.id}         renderItem={renderWorkoutCard}         contentContainerStyle={{ paddingBottom: 100 }}       />        {/* Floating + Button */}       <TouchableOpacity         style={styles.fab}         onPress={() => setModalVisible(true)}       >         <Text style={styles.fabText}>+</Text>       </TouchableOpacity>        {/* Modal to Add Workout */}       <Modal visible={modalVisible} animationType="slide">         <ScrollView style={styles.modalContent}>           <Text style={styles.modalTitle}>Add Workout</Text>            {exercises.map((exercise, exerciseIndex) => (             <View key={exerciseIndex} style={styles.exerciseForm}>               <TextInput                 placeholder="Exercise name"                 style={styles.input}                 value={exercise.name}                 onChangeText={(text) =>                   handleChangeExerciseName(exerciseIndex, text)                 }               />               {exercise.sets.map((set: any, setIndex: number) => (                 <View key={setIndex} style={styles.setForm}>                   <TextInput                     placeholder="Reps"                     style={styles.setInput}                     value={set.reps}                     keyboardType="numeric"                     onChangeText={(text) =>                       handleChangeSet(exerciseIndex, setIndex, "reps", text)                     }                   />                   <TextInput                     placeholder="Weight (kg)"                     style={styles.setInput}                     value={set.weight}                     keyboardType="numeric"                     onChangeText={(text) =>                       handleChangeSet(exerciseIndex, setIndex, "weight", text)                     }                   />                   <TextInput                     placeholder="RIR"                     style={styles.setInput}                     value={set.rir}                     keyboardType="numeric"                     onChangeText={(text) =>                       handleChangeSet(exerciseIndex, setIndex, "rir", text)                     }                   />                 </View>               ))}               <Button                 title="Add Set"                 onPress={() => handleAddSet(exerciseIndex)}               />             </View>           ))}            <Button title="Add Exercise" onPress={handleAddExercise} />           <Button title="Save Workout" onPress={handleSaveWorkout} />           <Button             title="Cancel"             color="red"             onPress={() => setModalVisible(false)}           />         </ScrollView>       </Modal>     </View>   ); }  const styles = StyleSheet.create({   container: { flex: 1, backgroundColor: "#f9f9f9", padding: 10 },   card: {     backgroundColor: "white",     padding: 15,     borderRadius: 10,     marginBottom: 10,     elevation: 3,   },   cardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },   cardContent: { marginTop: 10 },   exerciseBlock: { marginBottom: 10 },   exerciseTitle: { fontSize: 16, fontWeight: "600", marginBottom: 5 },   setText: { fontSize: 14, marginLeft: 10 },    fab: {     position: "absolute",     bottom: 20,     right: 20,     backgroundColor: "#007AFF",     width: 60,     height: 60,     borderRadius: 30,     alignItems: "center",     justifyContent: "center",     elevation: 5,   },   fabText: { color: "white", fontSize: 30, fontWeight: "bold" },    modalContent: { flex: 1, padding: 20 },   modalTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },   exerciseForm: { marginBottom: 20, backgroundColor: "#fff", padding: 10, borderRadius: 8 },   input: {     borderWidth: 1,     borderColor: "#ccc",     padding: 8,     marginBottom: 10,     borderRadius: 5,   },   setForm: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },   setInput: {     borderWidth: 1,     borderColor: "#ccc",     padding: 8,     borderRadius: 5,     flex: 1,     marginHorizontal: 5,   }, });   


// this is context: import React, { createContext, useContext, useEffect, useState } from "react";

// type SetType = {
//   reps: string;
//   rir?: string;
//   weight: string;
// };

// type ExerciseType = {
//   name: string;
//   sets: SetType[];
// };

// type WorkoutType = {
//   id: string;
//   date: string;
//   exercises: ExerciseType[];
// };

// type WorkoutContextType = {
//   workouts: WorkoutType[];
//   addWorkout: (workout: Omit<WorkoutType, "id">) => Promise<void>;
//   refreshWorkouts: () => Promise<void>;
// };

// const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

// export const WorkoutProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [workouts, setWorkouts] = useState<WorkoutType[]>([]);

//   // Load from JSON Server
//   const refreshWorkouts = async () => {
//     try {
//       const res = await fetch("http://10.0.2.2:3001/workouts")
// ;
//       const data = await res.json();
//       setWorkouts(data);
//     } catch (err) {
//       console.error("Error fetching workouts:", err);
//     }
//   };

//   // Add workout to JSON Server
//   const addWorkout = async (workout: Omit<WorkoutType, "id">) => {
//     try {
//       const res = await fetch("http://10.0.2.2:3001/workouts"
// , {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(workout),
//       });
//       const saved = await res.json();
//       setWorkouts((prev) => [...prev, saved]); // local update too
//     } catch (err) {
//       console.error("Error adding workout:", err);
//     }
//   };

//   useEffect(() => {
//     refreshWorkouts();
//   }, []);

//   return (
//     <WorkoutContext.Provider value={{ workouts, addWorkout, refreshWorkouts }}>
//       {children}
//     </WorkoutContext.Provider>
//   );
// };

// export const useWorkout = () => {
//   const context = useContext(WorkoutContext);
//   if (!context) {
//     throw new Error("useWorkout must be used inside a WorkoutProvider");
//   }
//   return context;
// };


// now implement the autocomplete drop down/ name input feature 