import { Image, Pressable, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import mapLocation from "../../assets/images/mapLocation.png"
import iconArrowLeft from "../../assets/images/iconArrowLeft.png"
import iconBike from "../../assets/images/iconBike.png"
import iconPinGreen from "../../assets/images/iconPinGreen.png"
import iconReceiptGreen from "../../assets/images/iconReceiptGreen.png"
import iconChatGreen from "../../assets/images/iconChatGreen.png"
import iconPhoneWhite from "../../assets/images/iconPhoneWhite.png"
import { styles } from "./style"

export const LocationScreen = () => {

    const navigation = useNavigation()

    return(
        <View style={styles.containerLocationScreen}>
            <View style={styles.mapContainer}>
                <Image source={mapLocation} style={styles.mapImage}/>

                <View style={styles.mapOverlayHeader}>
                    <Pressable style={styles.backButton} onPress={() => navigation.navigate("home")}>
                        <Image source={iconArrowLeft} style={styles.backIcon}/>
                    </Pressable>

                    <View style={styles.orderPill}>
                        <Text style={styles.orderPillText}>Pedido #BR-408</Text>
                    </View>
                </View>
            </View>

            <View style={styles.bottomSheet}>
                <View style={styles.dragHandle}/>

                <View style={styles.arrivalHeader}>
                    <View style={styles.arrivalLeft}>
                        <View style={styles.statusPill}>
                            <Text style={styles.statusPillText}>A caminho</Text>
                        </View>
                        <Text style={styles.arrivalTitle}>Chega em 12 min</Text>
                        <Text style={styles.arrivalSubtitle}>Previsão de chegada · 13:42</Text>
                    </View>

                    <View style={styles.bikeCircle}>
                        <Image source={iconBike} style={styles.bikeIcon}/>
                    </View>
                </View>

                <View style={styles.addressCard}>
                    <View style={styles.addressTitleRow}>
                        <Image source={iconPinGreen} style={styles.pinIcon}/>
                        <Text style={styles.addressTitle}>Rua Valência, 742 - Apto 4B</Text>
                    </View>
                    <Text style={styles.addressNote}>
                        Carlos está pedalando pela Rua Valência com seus burritos quentinhos.
                    </Text>
                </View>

                <View style={styles.actionsRow}>
                    <View style={styles.actionItem}>
                        <View style={styles.actionCircleSoft}>
                            <Image source={iconReceiptGreen} style={styles.actionIcon}/>
                        </View>
                        <Text style={styles.actionLabel}>Status</Text>
                    </View>

                    <View style={styles.actionItem}>
                        <View style={styles.actionCircleSoft}>
                            <Image source={iconChatGreen} style={styles.actionIcon}/>
                        </View>
                        <Text style={styles.actionLabel}>Chat</Text>
                    </View>

                    <View style={styles.actionItem}>
                        <View style={styles.actionCircleRed}>
                            <Image source={iconPhoneWhite} style={styles.actionIcon}/>
                        </View>
                        <Text style={styles.actionLabel}>Ligar</Text>
                    </View>
                </View>
            </View>
        </View>
    )
}
