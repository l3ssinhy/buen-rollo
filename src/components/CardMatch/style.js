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
        width: 76,
        height: 76,
        borderRadius: 14,
        resizeMode: "cover"
    },
    content:{
        flex: 1,
        gap: 4
    },
    headerRow:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8
    },
    titleProduct:{
        flex: 1,
        fontSize: 15,
        fontWeight: "600",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    ratingRow:{
        flexDirection: "row",
        alignItems: "center",
        gap: 3
    },
    starIcon:{
        width: 13,
        height: 13
    },
    ratingText:{
        fontSize: 12,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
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
        marginTop: 4
    },
    priceText:{
        fontSize: 15,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    tagBadge:{
        backgroundColor: colors.softGreen,
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 999
    },
    tagText:{
        fontSize: 11,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.guacamoleGreen
    }
})
