import { Image, Pressable, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import iconHomeGray from "../../assets/images/iconHomeGray.png"
import iconHomeGreen from "../../assets/images/iconHomeGreen.png"
import iconSearchGray from "../../assets/images/iconSearchGray.png"
import iconSearchGreen from "../../assets/images/iconSearchGreen.png"
import iconCutleryWhite from "../../assets/images/iconCutleryWhite.png"
import iconReceiptGray from "../../assets/images/iconReceiptGray.png"
import iconReceiptGreenFill from "../../assets/images/iconReceiptGreenFill.png"
import iconUserGray from "../../assets/images/iconUserGray.png"
import iconUserGreen from "../../assets/images/iconUserGreen.png"
import { styles } from "./style"

export const BottomNav = ({ activeTab }) => {

    const navigation = useNavigation()

    return(
        <View style={styles.containerNav}>
            <Pressable style={styles.navItem} onPress={() => navigation.navigate("home")}>
                <Image
                    source={activeTab === "home" ? iconHomeGreen : iconHomeGray}
                    style={styles.navIcon}
                />
                <Text style={activeTab === "home" ? styles.navTextActive : styles.navText}>
                    Início
                </Text>
            </Pressable>

            <Pressable style={styles.navItem} onPress={() => navigation.navigate("search")}>
                <Image
                    source={activeTab === "search" ? iconSearchGreen : iconSearchGray}
                    style={styles.navIcon}
                />
                <Text style={activeTab === "search" ? styles.navTextActive : styles.navText}>
                    Buscar
                </Text>
            </Pressable>

            <View style={styles.centerButtonWrapper}>
                <View style={styles.centerButton}>
                    <Image source={iconCutleryWhite} style={styles.centerIcon}/>
                </View>
            </View>

            <Pressable style={styles.navItem} onPress={() => navigation.navigate("order")}>
                <Image
                    source={activeTab === "order" ? iconReceiptGreenFill : iconReceiptGray}
                    style={styles.navIcon}
                />
                <Text style={activeTab === "order" ? styles.navTextActive : styles.navText}>
                    Pedidos
                </Text>
            </Pressable>

            <Pressable style={styles.navItem} onPress={() => navigation.navigate("profile")}>
                <Image
                    source={activeTab === "profile" ? iconUserGreen : iconUserGray}
                    style={styles.navIcon}
                />
                <Text style={activeTab === "profile" ? styles.navTextActive : styles.navText}>
                    Perfil
                </Text>
            </Pressable>
        </View>
    )
}
