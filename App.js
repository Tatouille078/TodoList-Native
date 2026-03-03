import { StyleSheet, Text, View, Pressable, ScrollView, TextInput } from 'react-native';
import { useState } from 'react';
import Header from './src/components/Header'
import TaskList from './src/components/TaskList'

export default function App() {

  const [taskList, setTaskList] = useState([])
  const [input, setInput] = useState("")
  const [id, setId] = useState(0)

  const handleSubmit = () => {
    setTaskList(prev => [...prev, { title: input, id: id, completed: false, isEditing: false }])
    setId(prev => prev + 1)
    setInput("")
  }

  const toggleTask = (id) => {
    setTaskList(prev => prev.map( task =>
      task.id === id ? { ...task, completed: !task.completed} : task
    ))
  }

  const editTask = (id, text) => {
    setTaskList(prev => prev.map( task =>
      task.id === id ? { ...task, title: text} : task
    ))
  }

  const changeEditStateTask = (id) => {
    setTaskList(prev => prev.map( task =>
      task.id === id ? { ...task, isEditing: !task.isEditing} : task
    ))
  }

  const eraseTask = (id) => {
    setTaskList(prev => prev.filter( task =>
      task.id != id
    ))
  }

  return (
    <>
      <Header />
      <ScrollView>
        <View style={styles.container}>
          <Text style={{ fontSize: 32, fontWeight: 'bold' }}>TodoList</Text>
          <View style={styles.flex}>
            <Text style={{ fontSize: 16 }}>Nouvelle tache : </Text>
            <TextInput placeholder='Nouvelle tache...' style={styles.input} onChangeText={text => setInput(text)} value={input}></TextInput>
            <Pressable onPress={() => handleSubmit()}>
              <Text>+ Ajouter</Text>
            </Pressable>
          </View>
          <TaskList taskList={taskList} toggleTask={toggleTask} editTask={editTask} changeEditStateTask={changeEditStateTask} eraseTask={eraseTask} />
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    gap: 24,
    marginTop: 32,
    marginHorizontal: 16,
    marginBottom: 48,
  },
  flex: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 8,
    borderRadius: 10,
    width: 180,
    height: 40
  }
});
