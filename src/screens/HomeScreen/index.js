import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { CardProduct } from "../../components/CardProduct"
import { BottomNav } from "../../components/BottomNav"
import iconPinGreen from "../../assets/images/iconPinGreen.png"
import iconChevronDown from "../../assets/images/iconChevronDown.png"
import iconBag from "../../assets/images/iconBag.png"
import iconClockWhite from "../../assets/images/iconClockWhite.png"
import iconLeafFillGreen from "../../assets/images/iconLeafFillGreen.png"
import iconCatClassic from "../../assets/images/iconCatClassic.png"
import iconCatSun from "../../assets/images/iconCatSun.png"
import iconCatBreakfast from "../../assets/images/iconCatBreakfast.png"
import iconCatSpicy from "../../assets/images/iconCatSpicy.png"
import iconCatVeggie from "../../assets/images/iconCatVeggie.png"
import iconTagGreen from "../../assets/images/iconTagGreen.png"
import iconArrowRightGreen from "../../assets/images/iconArrowRightGreen.png"
import californiaCarneAsada from "../../assets/images/californiaCarneAsada.jpg"
import missionCarnitas from "../../assets/images/missionCarnitas.jpg"
import { styles } from "./style"

export const HomeScreen = () => {

    const navigation = useNavigation()

    return(
        <View style={styles.screenWrapper}>
            <ScrollView contentContainerStyle={styles.containerHomeScreen} showsVerticalScrollIndicator={false}>
                <View style={styles.topHeader}>
                    <Pressable style={styles.addressGroup} onPress={() => navigation.navigate("location")}>
                        <View style={styles.pinCircle}>
                            <Image source={iconPinGreen} style={styles.pinIcon}/>
                        </View>
                        <View>
                            <Text style={styles.deliverLabel}>Entregar em</Text>
                            <View style={styles.addressRow}>
                                <Text style={styles.addressText}>Rua Valência, 742</Text>
                                <Image source={iconChevronDown} style={styles.chevronSmall}/>
                            </View>
                        </View>
                    </Pressable>

                    <Pressable style={styles.bagButton} onPress={() => navigation.navigate("order")}>
                        <Image source={iconBag} style={styles.bagIcon}/>
                        <View style={styles.bagBadge}>
                            <Text style={styles.bagBadgeText}>2</Text>
                        </View>
                    </Pressable>
                </View>

                <View style={styles.heroCard}>
                    <View style={styles.heroLeft}>
                        <View style={styles.heroPill}>
                            <Text style={styles.heroPillText}>Fresquinho da chapa</Text>
                        </View>
                        <Text style={styles.heroTitle}>Olá, Mateo! Com fome{"\n"}de um burrito quentinho?</Text>
                        <View style={styles.heroTimeRow}>
                            <Image source={iconClockWhite} style={styles.clockIcon}/>
                            <Text style={styles.heroTimeText}>18–25 min de entrega na região</Text>
                        </View>
                    </View>

                    <View style={styles.heroLeafBox}>
                        <Image source={iconLeafFillGreen} style={styles.heroLeafIcon}/>
                    </View>
                </View>

                <View style={styles.sectionBlock}>
                    <Text style={styles.sectionTitle}>Categorias Populares</Text>

                    <View style={styles.categoriesRow}>
                        <View style={styles.categoryItem}>
                            <View style={[styles.categoryBox, styles.categoryBoxActive]}>
                                <Image source={iconCatClassic} style={styles.categoryIcon}/>
                            </View>
                            <Text style={styles.categoryLabel}>Clássico</Text>
                        </View>

                        <View style={styles.categoryItem}>
                            <View style={styles.categoryBox}>
                                <Image source={iconCatSun} style={styles.categoryIcon}/>
                            </View>
                            <Text style={styles.categoryLabel}>Califórnia</Text>
                        </View>

                        <View style={styles.categoryItem}>
                            <View style={styles.categoryBox}>
                                <Image source={iconCatBreakfast} style={styles.categoryIcon}/>
                            </View>
                            <Text style={styles.categoryLabel}>Matinal</Text>
                        </View>

                        <View style={styles.categoryItem}>
                            <View style={[styles.categoryBox, styles.categoryBoxSpicy]}>
                                <Image source={iconCatSpicy} style={styles.categoryIcon}/>
                            </View>
                            <Text style={styles.categoryLabel}>Picante</Text>
                        </View>

                        <View style={styles.categoryItem}>
                            <View style={styles.categoryBox}>
                                <Image source={iconCatVeggie} style={styles.categoryIcon}/>
                            </View>
                            <Text style={styles.categoryLabel}>Veggie</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.sectionBlock}>
                    <View style={styles.sectionHeaderRow}>
                        <Text style={styles.sectionTitle}>Recomendados para você</Text>
                        <Text style={styles.seeAllText}>Ver tudo</Text>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.recommendedScroll}>
                        <CardProduct
                            image={californiaCarneAsada}
                            tag="Guac Fresco"
                            rating="4.9"
                            title="Carne Assada Califórnia"
                            description="Carne grelhada, batata frita, guacamole"
                            price="R$ 34,90"
                            time="15–20 min"
                        />
                        <CardProduct
                            image={missionCarnitas}
                            tag="Clássico"
                            rating="4.8"
                            title="Carnitas Mission"
                            description="Porco desfiado, feijão preto, pico de gallo"
                            price="R$ 32,90"
                            time="18–22 min"
                        />
                    </ScrollView>
                </View>

                <View style={styles.promoBanner}>
                    <View style={styles.promoTagCircle}>
                        <Image source={iconTagGreen} style={styles.promoTagIcon}/>
                    </View>
                    <View style={styles.promoTexts}>
                        <Text style={styles.promoTitle}>Ganhe 20% OFF no próximo bowl</Text>
                        <Text style={styles.promoSubtitle}>Use o cupom GUAC20 no pedido de hoje</Text>
                    </View>
                    <Image source={iconArrowRightGreen} style={styles.promoArrow}/>
                </View>
            </ScrollView>

            <BottomNav activeTab="home"/>
        </View>
    )
}
