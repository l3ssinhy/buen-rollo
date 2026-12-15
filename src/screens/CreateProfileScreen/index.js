import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import iconArrowLeft from "../../assets/images/iconArrowLeft.png"
import iconChevronDown from "../../assets/images/iconChevronDown.png"
import { colors } from "../../themes/colors"
import { styles } from "./style"

export const CreateProfileScreen = () => {

    const navigation = useNavigation()

    return(
        <View style={styles.containerCreateProfile}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Pressable style={styles.backButton} onPress={() => navigation.navigate("start")}>
                    <Image source={iconArrowLeft} style={styles.backIcon}/>
                </Pressable>

                <View style={styles.headerTexts}>
                    <Text style={styles.title}>Vamos criar seu perfil</Text>
                    <Text style={styles.subtitle}>
                        Preencha alguns dados rápidos para personalizarmos suas recomendações de burritos.
                    </Text>
                </View>

                <View style={styles.formSection}>
                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>Nome Completo</Text>
                        <TextInput
                            style={styles.input}
                            defaultValue="Mateo Rivera"
                            placeholder="Nome completo"
                            placeholderTextColor={colors.textMuted}
                        />
                    </View>

                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>E-mail</Text>
                        <TextInput
                            style={styles.input}
                            defaultValue="mateo.rivera@buenrollo.app"
                            placeholder="E-mail"
                            placeholderTextColor={colors.textMuted}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>Telefone</Text>
                        <TextInput
                            style={styles.input}
                            defaultValue="(11) 99555-0148"
                            placeholder="(00) 00000-0000"
                            placeholderTextColor={colors.textMuted}
                            keyboardType="phone-pad"
                        />
                    </View>

                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>Data de Nascimento</Text>
                        <TextInput
                            style={styles.input}
                            defaultValue="14/05/1996"
                            placeholder="DD/MM/AAAA"
                            placeholderTextColor={colors.textMuted}
                        />
                    </View>

                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>Preferência Alimentar</Text>
                        <View style={styles.selectBox}>
                            <Text style={styles.selectValue}>Clássico</Text>
                            <Image source={iconChevronDown} style={styles.chevronIcon}/>
                        </View>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.footerSection}>
                <ButtonPrimary title="Continuar" onPress={() => navigation.navigate("home")}/>
            </View>
        </View>
    )
}
