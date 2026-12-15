import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    cardContainer:{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.white,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.borderLight,
        padding: 12,
        gap: 12
    },
    imgProduct:{
        width: 78,
        height: 78,
        borderRadius: 14,
        resizeMode: "cover"
    },
    content:{
        flex: 1,
        gap: 3
    },
    titleProduct:{
        fontSize: 15,
        fontWeight: "600",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    descriptionProduct:{
        fontSize: 12,
        fontFamily: fonts.fontBody,
        color: colors.textMuted
    },
    footerRow:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 6
    },
    priceText:{
        fontSize: 16,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    stepper:{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.tortillaCream,
        borderWidth: 1,
        borderColor: colors.borderLight,
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 4,
        gap: 14
    },
    stepperMinus:{
        fontSize: 15,
        fontWeight: "600",
        color: colors.textMuted
    },
    stepperValue:{
        fontSize: 13,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    stepperPlus:{
        fontSize: 15,
        fontWeight: "700",
        color: colors.guacamoleGreen
    }
})
