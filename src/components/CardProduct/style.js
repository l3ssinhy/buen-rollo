import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    cardContainer:{
        width: 215,
        backgroundColor: colors.white,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.borderLight,
        overflow: "hidden"
    },
    imgProduct:{
        width: "100%",
        height: 128,
        resizeMode: "cover"
    },
    cardBody:{
        padding: 12,
        gap: 5
    },
    rowTagRating:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 2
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
    },
    ratingRow:{
        flexDirection: "row",
        alignItems: "center",
        gap: 4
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
    titleProduct:{
        fontSize: 16,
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
    timeText:{
        fontSize: 12,
        fontFamily: fonts.fontBody,
        color: colors.textMuted
    }
})
