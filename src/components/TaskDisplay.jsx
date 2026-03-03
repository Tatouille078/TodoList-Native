import { useState } from "react"
import { Pressable, ScrollView, Text, TextInput, View } from "react-native"

const TaskDisplay = ({ task, toggleTask, editTask, changeEditStateTask, eraseTask }) => {

    const [input, setInput] = useState("")

    const handleInput = (save) => {
        if (save) {
            editTask(task.id, input)
        }
        changeEditStateTask(task.id)
        setInput("")
    }

    const handleEdit = () => {
        setInput(task.title)
        changeEditStateTask(task.id)
    }

    return (
        <View style={{ display: "flex", flexDirection: "row", gap: 12, alignItems: "center", marginVertical: 4 }}>
            <Text style={{ fontSize: 14 }}>{task.id}</Text>
            {task.isEditing ?
                <>
                    <Pressable style={{ display: "flex", flexDirection: "row", gap: 6, alignItems: "center" }} onPress={() => handleInput(false)}>
                        <Text style={{ borderWidth: 1, borderRadius: 8, borderColor: "#ff8f8f", backgroundColor: "#ffdfdf", paddingVertical: 3, paddingHorizontal: 6, display: "flex", justifyContent: "center", alignItems: "center", fontSize: 14, textAlign: "center" }}>Annuler</Text>
                    </Pressable>
                    <Pressable style={{ display: "flex", flexDirection: "row", gap: 6, alignItems: "center" }} onPress={() => handleInput(true)}>
                        <Text style={{ borderWidth: 1, borderRadius: 8, borderColor: "#8fff93", backgroundColor: "#e1ffdf", paddingVertical: 3, paddingHorizontal: 6, display: "flex", justifyContent: "center", alignItems: "center", fontSize: 14, textAlign: "center" }}>Save</Text>
                    </Pressable>
                    <TextInput placeholder='Modifier tache...' style={{ borderWidth: 1, borderColor: "#ddd", paddingHorizontal: 8, borderRadius: 10, width: 180, height: 40 }} onChangeText={text => setInput(text)} value={input}></TextInput>
                </> :
                <>
                    <Pressable style={{ display: "flex", flexDirection: "row", gap: 6, alignItems: "center" }} onPress={() => handleEdit()}>
                        <Text style={{ borderWidth: 1, borderRadius: 8, borderColor: "#ffcd8f", backgroundColor: "#ffeedf", paddingVertical: 3, paddingHorizontal: 6, display: "flex", justifyContent: "center", alignItems: "center", fontSize: 14, textAlign: "center" }}>Edit</Text>
                    </Pressable>
                    <Pressable style={{ display: "flex", flexDirection: "row", gap: 6, alignItems: "center" }} onPress={() => eraseTask(task.id)}>
                        <Text style={{ borderWidth: 1, borderRadius: 8, borderColor: "#ff8f8f", backgroundColor: "#ffdfdf", paddingVertical: 3, paddingHorizontal: 6, display: "flex", justifyContent: "center", alignItems: "center", fontSize: 14, textAlign: "center" }}>Delete</Text>
                    </Pressable>
                    <Pressable style={{ display: "flex", flexDirection: "row", gap: 6, alignItems: "center" }} onPress={() => toggleTask(task.id)}>
                        <Text style={{ height: 28, width: 28, borderWidth: 1, borderRadius: 8, borderColor: "#ddd", display: "flex", justifyContent: "center", alignItems: "center", textAlign: "center", fontSize: 16 }}>{task.completed ? "x" : ""}</Text>
                    </Pressable>
                    <ScrollView horizontal style={{ maxWidth: 200 }}>
                        <Text style={{ color: task.completed ? "#12690b" : "black" }}>{task.title}</Text>
                    </ScrollView>
                </>
            }
        </View>
    )
}

export default TaskDisplay