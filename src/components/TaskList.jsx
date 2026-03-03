import { ScrollView, Text, View } from "react-native"
import TaskDisplay from "./TaskDisplay"

const TaskList = ({ taskList = [], toggleTask, editTask, changeEditStateTask, eraseTask }) => {

    return (
        <View style={{ display: "flex", gap: 8 }}>
            {taskList.length > 0 &&
                <>
                    <Text style={{ fontSize: 16 }}>Liste :</Text>
                    <ScrollView style={{ borderWidth: 1, padding: 8, borderColor: "#ddd", borderRadius: 10 }}>
                        {
                            taskList.map(task => (
                                <TaskDisplay key={task.id} task={task} toggleTask={toggleTask} editTask={editTask} changeEditStateTask={changeEditStateTask} eraseTask={eraseTask} />
                            ))
                        }
                    </ScrollView>
                </>
            }
        </View>
    )
}

export default TaskList