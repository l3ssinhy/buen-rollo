import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    screenWrapper:{
        flex: 1,
        backgroundColor: colors.tortillaCream
    },
    containerHomeScreen:{
        paddingTop: 48,
        paddingBottom: 24,
        paddingHorizontal: 18,
        gap: 20
    },
    topHeader:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    addressGroup:{
        flexDirection: "row",
        alignItems: "center",
        gap: 10
    },
    pinCircle:{
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        alignItems: "center",
        justifyContent: "center"
    },
    pinIcon:{
        width: 18,
        height: 18
    },
    deliverLabel:{
        fontSize: 11.5,
        fontFamily: fonts.fontBody,
        color: colors.textMuted
    },
    addressRow:{
        flexDirection: "row",
        alignItems: "center",
        gap: 4
    },
    addressText:{
        fontSize: 15,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    chevronSmall:{
        width: 13,
        height: 13
    },
    bagButton:{
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        alignItems: "center",
        justifyContent: "center"
    },
    bagIcon:{
        width: 19,
        height: 19
    },
    bagBadge:{
        position: "absolute",
        top: -3,
        right: -3,
        width: 19,
        height: 19,
        borderRadius: 10,
        backgroundColor: colors.cornYellow,
        alignItems: "center",
        justifyContent: "center"
    },
    bagBadgeText:{
        fontSize: 11,
        fontWeight: "700",
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    heroCard:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: colors.guacamoleGreen,
        borderRadius: 22,
        padding: 18
    },
    heroLeft:{
        flex: 1,
        gap: 8,
        paddingRight: 10
    },
    heroPill:{
        alignSelf: "flex-start",
        backgroundColor: colors.cornYellow,
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 999
    },
    heroPillText:{
        fontSize: 11,
        fontWeight: "700",
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    heroTitle:{
        fontSize: 20,
        lineHeight: 26,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.white
    },
    heroTimeRow:{
        flexDirection: "row",
        alignItems: "center",
        gap: 6
    },
    clockIcon:{
        width: 14,
        height: 14
    },
    heroTimeText:{
        fontSize: 12,
        fontFamily: fonts.fontBody,
        color: "#DCECE4"
    },
    heroLeafBox:{
        width: 56,
        height: 56,
        borderRadius: 16,
        backgroundColor: colors.tortillaCream,
        alignItems: "center",
        justifyContent: "center"
    },
    heroLeafIcon:{
        width: 28,
        height: 28
    },
    sectionBlock:{
        gap: 12
    },
    sectionHeaderRow:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    sectionTitle:{
        fontSize: 18,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    seeAllText:{
        fontSize: 13,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.guacamoleGreen
    },
    categoriesRow:{
        flexDirection: "row",
        justifyContent: "space-between"
    },
    categoryItem:{
        alignItems: "center",
        gap: 6
    },
    categoryBox:{
        width: 54,
        height: 54,
        borderRadius: 16,
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        alignItems: "center",
        justifyContent: "center"
    },
    categoryBoxActive:{
        backgroundColor: colors.guacamoleGreen,
        borderColor: colors.guacamoleGreen
    },
    categoryBoxSpicy:{
        backgroundColor: colors.softPeach,
        borderColor: "#F2D4C8"
    },
    categoryIcon:{
        width: 22,
        height: 22
    },
    categoryLabel:{
        fontSize: 11.5,
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    recommendedScroll:{
        gap: 14,
        paddingRight: 6
    },
    promoBanner:{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        borderRadius: 18,
        padding: 14,
        gap: 12
    },
    promoTagCircle:{
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.softGreen,
        alignItems: "center",
        justifyContent: "center"
    },
    promoTagIcon:{
        width: 18,
        height: 18
    },
    promoTexts:{
        flex: 1,
        gap: 2
    },
    promoTitle:{
        fontSize: 14,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    promoSubtitle:{
        fontSize: 12,
        fontFamily: fonts.fontBody,
        color: colors.textMuted
    },
    promoArrow:{
        width: 16,
        height: 16
    }
})
