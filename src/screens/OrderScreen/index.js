import { Image, ScrollView, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { CardOrderItem } from "../../components/CardOrderItem"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import { BottomNav } from "../../components/BottomNav"
import californiaCarneAsada from "../../assets/images/californiaCarneAsada.jpg"
import missionCarnitas from "../../assets/images/missionCarnitas.jpg"
import iconNotesGreen from "../../assets/images/iconNotesGreen.png"
import { styles } from "./style"

export const OrderScreen = () => {

    const navigation = useNavigation()

    return(
        <View style={styles.screenWrapper}>
            <ScrollView contentContainerStyle={styles.containerOrderScreen} showsVerticalScrollIndicator={false}>
                <View style={styles.headerRow}>
                    <Text style={styles.screenTitle}>Seu Pedido</Text>
                    <View style={styles.itemsBadge}>
                        <Text style={styles.itemsBadgeText}>2 itens</Text>
                    </View>
                </View>

                <View style={styles.itemsList}>
                    <CardOrderItem
                        image={californiaCarneAsada}
                        title="Carne Assada Califórnia"
                        description="Carne grelhada, batata frita, guac, creme"
                        price="R$ 34,90"
                        quantity={1}
                    />
                    <CardOrderItem
                        image={missionCarnitas}
                        title="Carnitas Mission"
                        description="Porco desfiado, feijão preto, pico de gallo"
                        price="R$ 32,90"
                        quantity={1}
                    />
                </View>

                <View style={styles.notesCard}>
                    <View style={styles.notesHeader}>
                        <Image source={iconNotesGreen} style={styles.notesIcon}/>
                        <Text style={styles.notesTitle}>Observações da entrega</Text>
                    </View>
                    <View style={styles.notesBox}>
                        <Text style={styles.notesText}>
                            Molho verde extra à parte, por favor tocar no Apto 4B..
                        </Text>
                    </View>
                </View>

                <View style={styles.summaryCard}>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Subtotal</Text>
                        <Text style={styles.summaryValue}>R$ 67,80</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Taxa de entrega</Text>
                        <Text style={styles.summaryValue}>R$ 6,90</Text>
                    </View>
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>R$ 74,70</Text>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.checkoutBar}>
                <ButtonPrimary
                    title="Fazer Pedido · R$ 74,70"
                    onPress={() => navigation.navigate("location")}
                />
            </View>

            <BottomNav activeTab="order"/>
        </View>
    )
}
