import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    btnSecondary:{
        backgroundColor: colors.tortillaCream,
        paddingVertical: 15,
        width: "100%",
        borderRadius: 999,
        alignItems: "center",
        justifyContent: "center"
    },
    txtBtnSecondary:{
        textAlign: "center",
        fontSize: 16,
        fontWeight: "600",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    }
})
