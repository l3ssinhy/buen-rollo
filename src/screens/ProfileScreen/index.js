import { Image, ScrollView, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import { BottomNav } from "../../components/BottomNav"
import userAvatar from "../../assets/images/userAvatar.png"
import iconHelpGreen from "../../assets/images/iconHelpGreen.png"
import iconMedalDark from "../../assets/images/iconMedalDark.png"
import iconGiftDark from "../../assets/images/iconGiftDark.png"
import iconChevronRight from "../../assets/images/iconChevronRight.png"
import iconPinGreen from "../../assets/images/iconPinGreen.png"
import iconCardGreen from "../../assets/images/iconCardGreen.png"
import iconBellGreen from "../../assets/images/iconBellGreen.png"
import iconSlidersGreen from "../../assets/images/iconSlidersGreen.png"
import iconHistoryGreen from "../../assets/images/iconHistoryGreen.png"
import iconHeadsetGreen from "../../assets/images/iconHeadsetGreen.png"
import iconGearGreen from "../../assets/images/iconGearGreen.png"
import { styles } from "./style"

export const ProfileScreen = () => {

    const navigation = useNavigation()

    const menuItems = [
        { icon: iconPinGreen, label: "Meus endereços" },
        { icon: iconCardGreen, label: "Formas de pagamento" },
        { icon: iconBellGreen, label: "Notificações" },
        { icon: iconSlidersGreen, label: "Preferências" },
        { icon: iconHistoryGreen, label: "Histórico de pedidos" },
        { icon: iconHeadsetGreen, label: "Ajuda e suporte" },
        { icon: iconGearGreen, label: "Configurações" },
    ]

    return(
        <View style={styles.screenWrapper}>
            <ScrollView contentContainerStyle={styles.containerProfileScreen} showsVerticalScrollIndicator={false}>
                <View style={styles.headerRow}>
                    <Text style={styles.screenTitle}>Perfil</Text>
                    <View style={styles.helpPill}>
                        <Image source={iconHelpGreen} style={styles.helpIcon}/>
                        <Text style={styles.helpText}>Ajuda</Text>
                    </View>
                </View>

                <View style={styles.userCard}>
                    <Image source={userAvatar} style={styles.avatar}/>
                    <View style={styles.userInfo}>
                        <Text style={styles.userName}>Mateo Rivera</Text>
                        <Text style={styles.userEmail}>mateo.rivera@buenrollo.app</Text>
                        <View style={styles.memberBadge}>
                            <Image source={iconMedalDark} style={styles.medalIcon}/>
                            <Text style={styles.memberText}>Membro Tortilla Ouro</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.inviteCard}>
                    <View style={styles.giftCircle}>
                        <Image source={iconGiftDark} style={styles.giftIcon}/>
                    </View>
                    <View style={styles.inviteTexts}>
                        <Text style={styles.inviteTitle}>Convide amigos, ganhe R$ 20</Text>
                        <Text style={styles.inviteSubtitle}>Compartilhe seu amor por burritos quentinhos</Text>
                    </View>
                    <Image source={iconChevronRight} style={styles.chevronIcon}/>
                </View>

                <View style={styles.menuCard}>
                    {menuItems.map((item, index) => (
                        <View
                            key={item.label}
                            style={[
                                styles.menuRow,
                                index < menuItems.length - 1 && styles.menuRowDivider
                            ]}
                        >
                            <View style={styles.menuLeft}>
                                <Image source={item.icon} style={styles.menuIcon}/>
                                <Text style={styles.menuLabel}>{item.label}</Text>
                            </View>
                            <Image source={iconChevronRight} style={styles.chevronIcon}/>
                        </View>
                    ))}
                </View>

                <ButtonPrimary title="Sair da conta" onPress={() => navigation.navigate("start")}/>
            </ScrollView>

            <BottomNav activeTab="profile"/>
        </View>
    )
}
