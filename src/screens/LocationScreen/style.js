import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerLocationScreen:{
        flex: 1,
        backgroundColor: colors.white
    },
    mapContainer:{
        flex: 1,
        position: "relative"
    },
    mapImage:{
        width: "100%",
        height: "100%",
        resizeMode: "cover"
    },
    mapOverlayHeader:{
        position: "absolute",
        top: 48,
        left: 18,
        right: 18,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    backButton:{
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        alignItems: "center",
        justifyContent: "center",
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3
    },
    backIcon:{
        width: 18,
        height: 18
    },
    orderPill:{
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderLight,
        borderRadius: 999,
        paddingHorizontal: 16,
        paddingVertical: 8,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3
    },
    orderPillText:{
        fontSize: 12.5,
        fontWeight: "700",
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    },
    bottomSheet:{
        backgroundColor: colors.white,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        marginTop: -24,
        paddingHorizontal: 22,
        paddingTop: 12,
        paddingBottom: 30,
        gap: 18,
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.08,
        shadowRadius: 6
    },
    dragHandle:{
        alignSelf: "center",
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.borderLight
    },
    arrivalHeader:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    arrivalLeft:{
        gap: 4
    },
    statusPill:{
        alignSelf: "flex-start",
        backgroundColor: colors.softGreen,
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 999,
        marginBottom: 2
    },
    statusPillText:{
        fontSize: 11.5,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.guacamoleGreen
    },
    arrivalTitle:{
        fontSize: 23,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    arrivalSubtitle:{
        fontSize: 12.5,
        fontFamily: fonts.fontBody,
        color: colors.textMuted
    },
    bikeCircle:{
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.softYellow,
        alignItems: "center",
        justifyContent: "center"
    },
    bikeIcon:{
        width: 24,
        height: 24
    },
    addressCard:{
        backgroundColor: colors.tortillaCream,
        borderWidth: 1,
        borderColor: colors.borderLight,
        borderRadius: 16,
        padding: 14,
        gap: 6
    },
    addressTitleRow:{
        flexDirection: "row",
        alignItems: "center",
        gap: 6
    },
    pinIcon:{
        width: 17,
        height: 17
    },
    addressTitle:{
        fontSize: 14.5,
        fontWeight: "700",
        fontFamily: fonts.fontTitle,
        color: colors.blackBeans
    },
    addressNote:{
        fontSize: 12.5,
        lineHeight: 18,
        fontFamily: fonts.fontBody,
        color: colors.textMuted
    },
    actionsRow:{
        flexDirection: "row",
        justifyContent: "space-around",
        paddingTop: 4
    },
    actionItem:{
        alignItems: "center",
        gap: 6
    },
    actionCircleSoft:{
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.softGreen,
        borderWidth: 1,
        borderColor: "#D5E9DC",
        alignItems: "center",
        justifyContent: "center"
    },
    actionCircleRed:{
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.chiliRed,
        alignItems: "center",
        justifyContent: "center"
    },
    actionIcon:{
        width: 20,
        height: 20
    },
    actionLabel:{
        fontSize: 12,
        fontWeight: "600",
        fontFamily: fonts.fontBody,
        color: colors.blackBeans
    }
})
