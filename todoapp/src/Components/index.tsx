import { Button, FlatList, TextInput, View } from "react-native";
import { useState } from "react";

export default function Tasks() {
  const [task, setTask] = useState<string>("");
  const [tasks, setTasks] = useState<string[]>([]);

  const add = () => {
    setTasks([...tasks, task]);
    setTask("");
  };
  return (
    <View>
      <TextInput onChangeText={setTask} value={task} />
      <Button title="Butaum adicionar" onPress={add} />
      <FlatList data={tasks} renderItem={() => <></>} />
    </View>
  );
}
