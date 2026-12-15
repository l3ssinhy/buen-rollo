import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerCreateProfile:{
        flex: 1,
        backgroundColor: colors.tortillaCream,
        justifyContent: "space-between",
        paddingHorizontal: 22,
        paddingTop: 50,
        paddingBottom: 30
    },
    scrollContent:{
        gap: 20,
        paddingBottom: 20
    },
    backButton:{
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        alignItems: "center",
        justifyContent: "center"
    },
    backIcon:{
        width: 18,
        height: 18
    },
    headerTexts:{
        gap: 6
    },
    title:{
        fontSize: 25,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    subtitle:{
        fontSize: 13.5,
        lineHeight: 20,
        fontFamily: fonts.fontBody,
        color: colors.textMuted
    },
    formSection:{
        gap: 14
    },
    fieldGroup:{
        gap: 6
    },
    label:{
        fontSize: 12.5,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    input:{
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        borderRadius: 14,
        paddingHorizontal: 14,
        height: 46,
        fontSize: 14,
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    selectBox:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        borderRadius: 14,
        paddingHorizontal: 14,
        height: 46
    },
    selectValue:{
        fontSize: 14,
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    chevronIcon:{
        width: 16,
        height: 16
    },
    footerSection:{
        paddingTop: 8
    }
})
