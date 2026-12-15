import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerStartScreen:{
        flex: 1,
        backgroundColor: colors.guacamoleGreen,
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: 68,
        paddingBottom: 38,
        paddingHorizontal: 24
    },
    topTagline:{
        fontSize: 12,
        letterSpacing: 1.4,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.tortillaCream,
        opacity: 0.9
    },
    centerContent:{
        alignItems: "center",
        gap: 14,
        paddingHorizontal: 12
    },
    logoBox:{
        width: 84,
        height: 84,
        borderRadius: 24,
        backgroundColor: colors.tortillaCream,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 4
    },
    logoIcon:{
        width: 46,
        height: 46
    },
    titleBrand:{
        fontSize: 32,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.white
    },
    textWelcome:{
        fontSize: 14,
        lineHeight: 21,
        fontFamily: fonts.fontBody,
        color: colors.tortillaCream,
        textAlign: "center",
        opacity: 0.92
    },
    buttonsGroup:{
        width: "100%",
        gap: 12
    }
})
