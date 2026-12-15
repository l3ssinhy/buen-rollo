import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    screenWrapper:{
        flex: 1,
        backgroundColor: colors.tortillaCream
    },
    containerOrderScreen:{
        paddingTop: 52,
        paddingBottom: 20,
        paddingHorizontal: 18,
        gap: 14
    },
    headerRow:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 4
    },
    screenTitle:{
        fontSize: 24,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    itemsBadge:{
        backgroundColor: colors.softGreen,
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 999
    },
    itemsBadgeText:{
        fontSize: 12,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.guacamoleGreen
    },
    itemsList:{
        gap: 12
    },
    notesCard:{
        backgroundColor: colors.white,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.borderLight,
        padding: 14,
        gap: 10
    },
    notesHeader:{
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },
    notesIcon:{
        width: 17,
        height: 17
    },
    notesTitle:{
        fontSize: 14.5,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    notesBox:{
        backgroundColor: colors.tortillaCream,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.borderLight,
        padding: 12
    },
    notesText:{
        fontSize: 12.5,
        lineHeight: 18,
        fontFamily: fonts.fontBody,
        color: colors.textMuted
    },
    summaryCard:{
        backgroundColor: colors.white,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.borderLight,
        padding: 16,
        gap: 10
    },
    summaryRow:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    summaryLabel:{
        fontSize: 13.5,
        fontFamily: fonts.fontBody,
        color: colors.textMuted
    },
    summaryValue:{
        fontSize: 13.5,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    totalRow:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 4,
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: colors.borderLight
    },
    totalLabel:{
        fontSize: 17,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    totalValue:{
        fontSize: 20,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    checkoutBar:{
        borderTopWidth: 1,
        borderTopColor: colors.borderLight,
        backgroundColor: colors.tortillaCream,
        paddingHorizontal: 18,
        paddingVertical: 12
    }
})
