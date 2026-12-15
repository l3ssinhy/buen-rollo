import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import logoLogin from "../../assets/images/logoLogin.png"
import iconMail from "../../assets/images/iconMail.png"
import iconLock from "../../assets/images/iconLock.png"
import { colors } from "../../themes/colors"
import { styles } from "./style"

export const LoginScreen = () => {

    const navigation = useNavigation()

    return(
        <View style={styles.containerLoginScreen}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.headerSection}>
                    <View style={styles.logoBadge}>
                        <Image source={logoLogin} style={styles.logoIcon}/>
                    </View>
                    <Text style={styles.titleWelcome}>Bem-vindo de volta</Text>
                    <Text style={styles.subtitleWelcome}>Seus burritos favoritos a um toque de distância.</Text>
                </View>

                <View style={styles.tabSwitch}>
                    <View style={styles.tabActive}>
                        <Text style={styles.tabActiveText}>Entrar</Text>
                    </View>
                    <Pressable style={styles.tabInactive} onPress={() => navigation.navigate("createProfile")}>
                        <Text style={styles.tabInactiveText}>Cadastrar</Text>
                    </Pressable>
                </View>

                <View style={styles.formSection}>
                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>E-mail</Text>
                        <View style={styles.inputBox}>
                            <Image source={iconMail} style={styles.inputIcon}/>
                            <TextInput
                                style={styles.input}
                                defaultValue="mateo.rivera@buenrollo.app"
                                placeholder="Digite seu e-mail"
                                placeholderTextColor={colors.textMuted}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>
                    </View>

                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>Senha</Text>
                        <View style={styles.inputBox}>
                            <Image source={iconLock} style={styles.inputIcon}/>
                            <TextInput
                                style={styles.input}
                                placeholder="Digite sua senha"
                                placeholderTextColor={colors.textMuted}
                                secureTextEntry
                            />
                        </View>
                    </View>

                    <Text style={styles.forgotText}>Esqueceu a senha?</Text>
                </View>
            </ScrollView>

            <View style={styles.footerSection}>
                <ButtonPrimary title="Entrar" onPress={() => navigation.navigate("home")}/>
                <Text style={styles.termsText}>
                    Ao continuar, você concorda com os Termos e a Política de Privacidade do Buen Rollo.
                </Text>
            </View>
        </View>
    )
}
