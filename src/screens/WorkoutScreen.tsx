import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Button,
  ScrollView,
} from "react-native";
import { useWorkout } from "../context/WorkoutContext";

export default function WorkoutsScreen() {
  const { workouts, addWorkout } = useWorkout();

  const [modalVisible, setModalVisible] = useState(false);
  const [exercises, setExercises] = useState<any[]>([]);
  const [expandedWorkout, setExpandedWorkout] = useState<string | null>(null);

  const handleAddExercise = () => {
    setExercises((prev) => [
      ...prev,
      { name: "", sets: [{ reps: "", rir: "", weight: "" }] },
    ]);
  };

  const handleAddSet = (exerciseIndex: number) => {
    const newExercises = [...exercises];
    newExercises[exerciseIndex].sets.push({ reps: "", rir: "", weight: "" });
    setExercises(newExercises);
  };

  const handleChangeExerciseName = (index: number, text: string) => {
    const newExercises = [...exercises];
    newExercises[index].name = text;
    setExercises(newExercises);
  };

  const handleChangeSet = (
    exerciseIndex: number,
    setIndex: number,
    field: string,
    value: string
  ) => {
    const newExercises = [...exercises];
    newExercises[exerciseIndex].sets[setIndex][field] = value;
    setExercises(newExercises);
  };



const handleSaveWorkout = async () => {
  const cleanedExercises = exercises
    .map((exercise) => ({
      ...exercise,
      sets: exercise.sets.filter((set: { reps: any; weight: any; }) => set.reps && set.weight),
    }))
    .filter((exercise) => exercise.name && exercise.sets.length > 0);

  if (cleanedExercises.length === 0) return;

  const newWorkout = {
    date: new Date().toLocaleDateString(),
    exercises: cleanedExercises,
  };

  await addWorkout(newWorkout);  // now goes to db.json
  setExercises([]);
  setModalVisible(false);
};




//   const handleSaveWorkout = () => {
//   if (exercises.length === 0) return;

//   // Filter sets: keep only those with reps AND weight
//   const cleanedExercises = exercises
//     .map((exercise) => ({
//       ...exercise,
//       sets: exercise.sets.filter(
//         (set: { reps: string; weight: string; }) => set.reps.trim() !== "" && set.weight.trim() !== ""
//       ),
//     }))
//     // Drop exercises that have no valid sets or no name
//     .filter((exercise) => exercise.name.trim() !== "" && exercise.sets.length > 0);

//   if (cleanedExercises.length === 0) {
//     // nothing valid to save
//     return;
//   }

//   const newWorkout = {
//     id: Date.now().toString(),
//     date: new Date().toLocaleDateString(),
//     exercises: cleanedExercises,
//   };

//   addWorkout(newWorkout);
//   setExercises([]);
//   setModalVisible(false);
// };




  const renderWorkoutCard = ({ item }: any) => {
    const isExpanded = expandedWorkout === item.id;

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          setExpandedWorkout(isExpanded ? null : item.id)
        }
      >
        <Text style={styles.cardTitle}>{item.date}</Text>
        {isExpanded && (
          <View style={styles.cardContent}>
            {item.exercises.map((exercise: any, i: number) => (
              <View key={i} style={styles.exerciseBlock}>
                <Text style={styles.exerciseTitle}>{exercise.name}</Text>
                {exercise.sets.map((set: any, j: number) => (
                  <Text key={j} style={styles.setText}>
                    Set {j + 1}: {set.reps} reps @ {set.weight}kg (RIR {set.rir})
                  </Text>
                ))}
              </View>
            ))}
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id}
        renderItem={renderWorkoutCard}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Floating + Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* Modal to Add Workout */}
      <Modal visible={modalVisible} animationType="slide">
        <ScrollView style={styles.modalContent}>
          <Text style={styles.modalTitle}>Add Workout</Text>

          {exercises.map((exercise, exerciseIndex) => (
            <View key={exerciseIndex} style={styles.exerciseForm}>
              <TextInput
                placeholder="Exercise name"
                style={styles.input}
                value={exercise.name}
                onChangeText={(text) =>
                  handleChangeExerciseName(exerciseIndex, text)
                }
              />
              {exercise.sets.map((set: any, setIndex: number) => (
                <View key={setIndex} style={styles.setForm}>
                  <TextInput
                    placeholder="Reps"
                    style={styles.setInput}
                    value={set.reps}
                    keyboardType="numeric"
                    onChangeText={(text) =>
                      handleChangeSet(exerciseIndex, setIndex, "reps", text)
                    }
                  />
                  <TextInput
                    placeholder="Weight (kg)"
                    style={styles.setInput}
                    value={set.weight}
                    keyboardType="numeric"
                    onChangeText={(text) =>
                      handleChangeSet(exerciseIndex, setIndex, "weight", text)
                    }
                  />
                  <TextInput
                    placeholder="RIR"
                    style={styles.setInput}
                    value={set.rir}
                    keyboardType="numeric"
                    onChangeText={(text) =>
                      handleChangeSet(exerciseIndex, setIndex, "rir", text)
                    }
                  />
                </View>
              ))}
              <Button
                title="Add Set"
                onPress={() => handleAddSet(exerciseIndex)}
              />
            </View>
          ))}

          <Button title="Add Exercise" onPress={handleAddExercise} />
          <Button title="Save Workout" onPress={handleSaveWorkout} />
          <Button
            title="Cancel"
            color="red"
            onPress={() => setModalVisible(false)}
          />
        </ScrollView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9", padding: 10 },
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  cardContent: { marginTop: 10 },
  exerciseBlock: { marginBottom: 10 },
  exerciseTitle: { fontSize: 16, fontWeight: "600", marginBottom: 5 },
  setText: { fontSize: 14, marginLeft: 10 },

  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: "#007AFF",
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
  fabText: { color: "white", fontSize: 30, fontWeight: "bold" },

  modalContent: { flex: 1, padding: 20 },
  modalTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  exerciseForm: { marginBottom: 20, backgroundColor: "#fff", padding: 10, borderRadius: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 10,
    borderRadius: 5,
  },
  setForm: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  setInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 5,
    flex: 1,
    marginHorizontal: 5,
  },
});











//base 2


// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   Button,
//   FlatList,
//   StyleSheet,
//   TouchableOpacity,
//   Modal,
// } from "react-native";

// type Set = {
//   reps: string;
//   rir: string;
//   weight: string;
// };

// type Exercise = {
//   name: string;
//   sets: Set[];
// };

// type Workout = {
//   id: string;
//   date: string;
//   exercises: Exercise[];
// };

// export default function WorkoutsScreen() {
//   const [workouts, setWorkouts] = useState<Workout[]>([]);
//   const [exerciseName, setExerciseName] = useState("");
//   const [reps, setReps] = useState("");
//   const [rir, setRir] = useState("");
//   const [weight, setWeight] = useState("");
//   const [expandedId, setExpandedId] = useState<string | null>(null);
//   const [modalVisible, setModalVisible] = useState(false);

//   const addWorkout = () => {
//     if (!exerciseName || !reps || !rir || !weight) return;

//     const today = new Date().toDateString();

//     const newSet: Set = { reps, rir, weight };
//     const newExercise: Exercise = { name: exerciseName, sets: [newSet] };
//     const newWorkout: Workout = {
//       id: Date.now().toString(),
//       date: today,
//       exercises: [newExercise],
//     };

//     setWorkouts([...workouts, newWorkout]);

//     // reset
//     setExerciseName("");
//     setReps("");
//     setRir("");
//     setWeight("");
//     setModalVisible(false);
//   };

//   const toggleExpand = (id: string) => {
//     setExpandedId(expandedId === id ? null : id);
//   };

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={workouts}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <TouchableOpacity
//             style={styles.card}
//             onPress={() => toggleExpand(item.id)}
//             activeOpacity={0.8}
//           >
//             <Text style={styles.date}>{item.date}</Text>
//             {expandedId === item.id && (
//               <View style={styles.cardContent}>
//                 {item.exercises.map((ex, idx) => (
//                   <View key={idx} style={styles.exercise}>
//                     <Text style={styles.exerciseName}>{ex.name}</Text>
//                     {ex.sets.map((s, i) => (
//                       <Text key={i} style={styles.set}>
//                         Set {i + 1}: {s.reps} reps, RIR {s.rir}, {s.weight} kg
//                       </Text>
//                     ))}
//                   </View>
//                 ))}
//               </View>
//             )}
//           </TouchableOpacity>
//         )}
//       />

//       {/* Floating + Button */}
//       <TouchableOpacity
//         style={styles.fab}
//         onPress={() => setModalVisible(true)}
//       >
//         <Text style={styles.fabText}>+</Text>
//       </TouchableOpacity>

//       {/* Add Workout Modal */}
//       <Modal
//         animationType="slide"
//         transparent={true}
//         visible={modalVisible}
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.title}>Add Workout</Text>

//             <TextInput
//               style={styles.input}
//               placeholder="Exercise Name"
//               value={exerciseName}
//               onChangeText={setExerciseName}
//             />

//             <TextInput
//               style={styles.input}
//               placeholder="Weight (kg)"
//               value={weight}
//               onChangeText={setWeight}
//               keyboardType="numeric"
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="Reps"
//               value={reps}
//               onChangeText={setReps}
//               keyboardType="numeric"
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="RIR"
//               value={rir}
//               onChangeText={setRir}
//               keyboardType="numeric"
//             />
            

//             <Button title="Save Workout" onPress={addWorkout} />
//             <Button
//               title="Cancel"
//               color="red"
//               onPress={() => setModalVisible(false)}
//             />
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 10, backgroundColor: "#f8f8f8" },
//   card: {
//     backgroundColor: "#fff",
//     padding: 15,
//     marginVertical: 8,
//     borderRadius: 8,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   date: { fontSize: 16, fontWeight: "bold" },
//   cardContent: { marginTop: 10 },
//   exercise: { marginTop: 8 },
//   exerciseName: { fontSize: 14, fontWeight: "600" },
//   set: { marginLeft: 10, fontSize: 13, color: "#333" },
//   fab: {
//     position: "absolute",
//     bottom: 20,
//     right: 20,
//     backgroundColor: "#007bff",
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     justifyContent: "center",
//     alignItems: "center",
//     elevation: 5,
//   },
//   fabText: { fontSize: 30, color: "#fff" },
//   modalOverlay: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "rgba(0,0,0,0.5)",
//   },
//   modalContent: {
//     width: "85%",
//     backgroundColor: "#fff",
//     padding: 20,
//     borderRadius: 10,
//     elevation: 5,
//   },
//   title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 8,
//     marginBottom: 10,
//     borderRadius: 5,
//   },
// });




//base 1







// import React, { useState } from "react";
// import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";

// type Set = {
//   reps: string;
//   rir: string;
//   weight: string; // 👈 new
// };

// type Exercise = {
//   name: string;
//   sets: Set[];
// };

// type Workout = {
//   id: string;
//   date: string;
//   exercises: Exercise[];
// };

// export default function WorkoutsScreen() {
//   const [workouts, setWorkouts] = useState<Workout[]>([]);
//   const [exerciseName, setExerciseName] = useState("");
//   const [reps, setReps] = useState("");
//   const [rir, setRir] = useState("");
//   const [weight, setWeight] = useState(""); // 👈 new

//   const addWorkout = () => {
//     const today = new Date().toDateString();

//     const newSet: Set = { reps, rir, weight };
//     const newExercise: Exercise = { name: exerciseName, sets: [newSet] };
//     const newWorkout: Workout = {
//       id: Date.now().toString(),
//       date: today,
//       exercises: [newExercise],
//     };

//     setWorkouts([...workouts, newWorkout]);

//     // reset inputs
//     setExerciseName("");
//     setReps("");
//     setRir("");
//     setWeight("");
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Add Workout</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Exercise Name"
//         value={exerciseName}
//         onChangeText={setExerciseName}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Weight"
//         value={weight}
//         onChangeText={setWeight}
//         keyboardType="numeric"
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Reps"
//         value={reps}
//         onChangeText={setReps}
//         keyboardType="numeric"
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="RIR"
//         value={rir}
//         onChangeText={setRir}
//         keyboardType="numeric"
//       />
      

//       <Button title="Add Workout" onPress={addWorkout} />

//       <FlatList
//         data={workouts}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <View style={styles.workout}>
//             <Text style={styles.date}>{item.date}</Text>
//             {item.exercises.map((ex, idx) => (
//               <View key={idx} style={styles.exercise}>
//                 <Text style={styles.exerciseName}>{ex.name}</Text>
//                 {ex.sets.map((s, i) => (
//                   <Text key={i} style={styles.set}>
//                     Set {i + 1}: {s.reps} reps, RIR {s.rir}, {s.weight} kg
//                   </Text>
//                 ))}
//               </View>
//             ))}
//           </View>
//         )}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20 },
//   title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 8,
//     marginBottom: 10,
//     borderRadius: 5,
//   },
//   workout: { marginTop: 20, padding: 10, borderWidth: 1, borderColor: "#ccc", borderRadius: 5 },
//   date: { fontSize: 16, fontWeight: "bold" },
//   exercise: { marginTop: 10 },
//   exerciseName: { fontSize: 14, fontWeight: "600" },
//   set: { marginLeft: 10 },
// });
