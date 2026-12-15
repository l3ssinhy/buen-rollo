import { Image, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import { ButtonSecondary } from "../../components/ButtonSecondary"
import logoStart from "../../assets/images/logoStart.png"
import { styles } from "./style"

export const StartScreen = () => {

    const navigation = useNavigation()

    return(
        <View style={styles.containerStartScreen}>
            <Text style={styles.topTagline}>DELIVERY DE BURRITOS ARTESANAIS</Text>

            <View style={styles.centerContent}>
                <View style={styles.logoBox}>
                    <Image source={logoStart} style={styles.logoIcon}/>
                </View>

                <Text style={styles.titleBrand}>Buen Rollo</Text>

                <Text style={styles.textWelcome}>
                    Burritos tradicionais mexicanos, estilo Califórnia, Mission e matinais — enrolados na hora e entregues quentinhos.
                </Text>
            </View>

            <View style={styles.buttonsGroup}>
                <ButtonPrimary title="Entrar" onPress={() => navigation.navigate("login")}/>
                <ButtonSecondary title="Cadastrar" onPress={() => navigation.navigate("createProfile")}/>
            </View>
        </View>
    )
}
