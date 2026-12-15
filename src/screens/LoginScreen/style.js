import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerLoginScreen:{
        flex: 1,
        backgroundColor: colors.tortillaCream,
        justifyContent: "space-between",
        paddingHorizontal: 22,
        paddingTop: 60,
        paddingBottom: 30
    },
    scrollContent:{
        gap: 24,
        paddingBottom: 20
    },
    headerSection:{
        alignItems: "center",
        gap: 6
    },
    logoBadge:{
        width: 54,
        height: 54,
        borderRadius: 16,
        backgroundColor: colors.guacamoleGreen,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 6
    },
    logoIcon:{
        width: 30,
        height: 30
    },
    titleWelcome:{
        fontSize: 26,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    subtitleWelcome:{
        fontSize: 14,
        fontFamily: fonts.fontBody,
        color: colors.textMuted
    },
    tabSwitch:{
        flexDirection: "row",
        backgroundColor: colors.white,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: colors.borderLight,
        padding: 4
    },
    tabActive:{
        flex: 1,
        backgroundColor: colors.guacamoleGreen,
        borderRadius: 999,
        paddingVertical: 11,
        alignItems: "center"
    },
    tabActiveText:{
        fontSize: 14,
        fontWeight: "600",
        fontFamily: fonts.fontTitle,
        color: colors.white
    },
    tabInactive:{
        flex: 1,
        borderRadius: 999,
        paddingVertical: 11,
        alignItems: "center"
    },
    tabInactiveText:{
        fontSize: 14,
        fontWeight: "600",
        fontFamily: fonts.fontTitle,
        color: colors.textMuted
    },
    formSection:{
        gap: 16
    },
    fieldGroup:{
        gap: 6
    },
    label:{
        fontSize: 13,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    inputBox:{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        borderRadius: 14,
        paddingHorizontal: 14,
        height: 48,
        gap: 10
    },
    inputIcon:{
        width: 18,
        height: 18
    },
    input:{
        flex: 1,
        fontSize: 14,
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    forgotText:{
        alignSelf: "flex-end",
        fontSize: 13,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.guacamoleGreen
    },
    footerSection:{
        gap: 12,
        alignItems: "center"
    },
    termsText:{
        fontSize: 11.5,
        fontFamily: fonts.fontBody,
        color: colors.textMuted,
        textAlign: "center"
    }
})
