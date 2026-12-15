import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    screenWrapper:{
        flex: 1,
        backgroundColor: colors.tortillaCream
    },
    containerSearchScreen:{
        paddingTop: 48,
        paddingBottom: 24,
        paddingHorizontal: 18,
        gap: 18
    },
    topSearchRow:{
        flexDirection: "row",
        alignItems: "center",
        gap: 10
    },
    circleBtn:{
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        alignItems: "center",
        justifyContent: "center"
    },
    smallIcon:{
        width: 18,
        height: 18
    },
    searchBox:{
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        borderRadius: 999,
        paddingHorizontal: 14,
        height: 42,
        gap: 8
    },
    searchInputIcon:{
        width: 16,
        height: 16
    },
    searchInput:{
        flex: 1,
        fontSize: 13,
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    sectionBlock:{
        gap: 10
    },
    sectionTitle:{
        fontSize: 17,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    chipsRow:{
        gap: 8
    },
    chip:{
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        borderRadius: 999,
        paddingHorizontal: 14,
        paddingVertical: 8
    },
    chipText:{
        fontSize: 12.5,
        fontWeight: "500",
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    cravingCard:{
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        borderRadius: 22,
        padding: 16,
        alignItems: "center",
        gap: 10
    },
    cravingImage:{
        width: "100%",
        height: 112,
        borderRadius: 14,
        resizeMode: "cover",
        marginBottom: 2
    },
    cravingTitle:{
        fontSize: 18,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans,
        textAlign: "center"
    },
    cravingSubtitle:{
        fontSize: 12.5,
        lineHeight: 18,
        fontFamily: fonts.fontBody,
        color: colors.textMuted,
        textAlign: "center",
        paddingHorizontal: 8
    },
    startSearchBtn:{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.chiliRed,
        borderRadius: 999,
        paddingHorizontal: 22,
        paddingVertical: 11,
        gap: 8,
        marginTop: 4
    },
    btnSearchIcon:{
        width: 15,
        height: 15
    },
    startSearchText:{
        fontSize: 13.5,
        fontWeight: "600",
        fontFamily: fonts.fontTitle,
        color: colors.white
    },
    matchesList:{
        gap: 12
    }
})
