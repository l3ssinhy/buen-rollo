import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerNav:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        backgroundColor: colors.white,
        borderTopWidth: 1,
        borderTopColor: colors.borderLight,
        paddingTop: 8,
        paddingBottom: 14,
        paddingHorizontal: 8
    },
    navItem:{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 3
    },
    navIcon:{
        width: 20,
        height: 20
    },
    navText:{
        fontSize: 11,
        fontFamily: fonts.fontBody,
        color: colors.textMuted
    },
    navTextActive:{
        fontSize: 11,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.guacamoleGreen
    },
    centerButtonWrapper:{
        width: 64,
        alignItems: "center",
        justifyContent: "center"
    },
    centerButton:{
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: colors.guacamoleGreen,
        borderWidth: 4,
        borderColor: colors.white,
        alignItems: "center",
        justifyContent: "center",
        marginTop: -24,
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.14,
        shadowRadius: 4
    },
    centerIcon:{
        width: 22,
        height: 22
    }
})
