import { Pressable, Text } from "react-native"
import { styles } from "./style"

export const ButtonSecondary = ({ title, onPress }) => {
    return(
        <Pressable style={styles.btnSecondary} onPress={onPress}>
            <Text style={styles.txtBtnSecondary}>{title}</Text>
        </Pressable>
    )
}
