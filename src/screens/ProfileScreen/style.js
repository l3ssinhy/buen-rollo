import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    screenWrapper:{
        flex: 1,
        backgroundColor: colors.tortillaCream
    },
    containerProfileScreen:{
        paddingTop: 50,
        paddingBottom: 24,
        paddingHorizontal: 18,
        gap: 14
    },
    headerRow:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 2
    },
    screenTitle:{
        fontSize: 25,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    helpPill:{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 6,
        gap: 5
    },
    helpIcon:{
        width: 15,
        height: 15
    },
    helpText:{
        fontSize: 12.5,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    userCard:{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        borderRadius: 20,
        padding: 16,
        gap: 14
    },
    avatar:{
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: colors.borderLight
    },
    userInfo:{
        flex: 1,
        gap: 3
    },
    userName:{
        fontSize: 19,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    userEmail:{
        fontSize: 12.5,
        fontFamily: fonts.fontBody,
        color: colors.textMuted
    },
    memberBadge:{
        alignSelf: "flex-start",
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.cornYellow,
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 3,
        gap: 4,
        marginTop: 4
    },
    medalIcon:{
        width: 12,
        height: 12
    },
    memberText:{
        fontSize: 11,
        fontWeight: "700",
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    inviteCard:{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.softYellow,
        borderWidth: 1,
        borderColor: "#F3DFBE",
        borderRadius: 18,
        padding: 14,
        gap: 12
    },
    giftCircle:{
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.cornYellow,
        alignItems: "center",
        justifyContent: "center"
    },
    giftIcon:{
        width: 19,
        height: 19
    },
    inviteTexts:{
        flex: 1,
        gap: 2
    },
    inviteTitle:{
        fontSize: 14.5,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    inviteSubtitle:{
        fontSize: 12,
        fontFamily: fonts.fontBody,
        color: colors.textMuted
    },
    menuCard:{
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        borderRadius: 20,
        overflow: "hidden"
    },
    menuRow:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 13
    },
    menuRowDivider:{
        borderBottomWidth: 1,
        borderBottomColor: "#F2ECE3"
    },
    menuLeft:{
        flexDirection: "row",
        alignItems: "center",
        gap: 12
    },
    menuIcon:{
        width: 18,
        height: 18
    },
    menuLabel:{
        fontSize: 14,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    chevronIcon:{
        width: 15,
        height: 15
    }
})
