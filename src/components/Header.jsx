import { useState } from "react"
import { Pressable, Text, View } from "react-native"

const DoubleSquare = () => {
    
    const [date, setDate] = useState(new Date)

    return (
        <View style={{ position: "fixed", height: "100px", borderBottomWidth: 2, borderBottomColor: "#ddd", paddingTop: 40, paddingBottom: 12, display: "flex", width: "100vw", alignItems: "center" }}>
            <Text style={{fontSize: 32}}>{date.toDateString()}</Text>
        </View>
    )
}

export default DoubleSquare