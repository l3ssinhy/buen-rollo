import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { CardMatch } from "../../components/CardMatch"
import { BottomNav } from "../../components/BottomNav"
import iconArrowLeft from "../../assets/images/iconArrowLeft.png"
import iconSearchGray from "../../assets/images/iconSearchGray.png"
import iconSearchWhite from "../../assets/images/iconSearchWhite.png"
import iconSlidersGreen from "../../assets/images/iconSlidersGreen.png"
import burritoSpread from "../../assets/images/burritoSpread.jpg"
import roastedVeggie from "../../assets/images/roastedVeggie.jpg"
import cilantroChickenBowl from "../../assets/images/cilantroChickenBowl.jpg"
import { colors } from "../../themes/colors"
import { styles } from "./style"

export const SearchScreen = () => {

    const navigation = useNavigation()

    return(
        <View style={styles.screenWrapper}>
            <ScrollView contentContainerStyle={styles.containerSearchScreen} showsVerticalScrollIndicator={false}>
                <View style={styles.topSearchRow}>
                    <Pressable style={styles.circleBtn} onPress={() => navigation.navigate("home")}>
                        <Image source={iconArrowLeft} style={styles.smallIcon}/>
                    </Pressable>

                    <View style={styles.searchBox}>
                        <Image source={iconSearchGray} style={styles.searchInputIcon}/>
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Buscar burritos, molhos, bowls"
                            placeholderTextColor={colors.textMuted}
                        />
                    </View>

                    <View style={styles.circleBtn}>
                        <Image source={iconSlidersGreen} style={styles.smallIcon}/>
                    </View>
                </View>

                <View style={styles.sectionBlock}>
                    <Text style={styles.sectionTitle}>Buscas populares</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
                        <View style={styles.chip}>
                            <Text style={styles.chipText}>Burrito Califórnia</Text>
                        </View>
                        <View style={styles.chip}>
                            <Text style={styles.chipText}>Carne Assada</Text>
                        </View>
                        <View style={styles.chip}>
                            <Text style={styles.chipText}>Guacamole</Text>
                        </View>
                    </ScrollView>
                </View>

                <View style={styles.cravingCard}>
                    <Image source={burritoSpread} style={styles.cravingImage}/>
                    <Text style={styles.cravingTitle}>Encontre seu desejo ideal</Text>
                    <Text style={styles.cravingSubtitle}>
                        Busque por recheio, nível de pimenta ou estilo — dos clássicos Mission aos crocantes Califórnia.
                    </Text>
                    <View style={styles.startSearchBtn}>
                        <Image source={iconSearchWhite} style={styles.btnSearchIcon}/>
                        <Text style={styles.startSearchText}>Começar a buscar</Text>
                    </View>
                </View>

                <View style={styles.sectionBlock}>
                    <Text style={styles.sectionTitle}>Principais resultados</Text>

                    <View style={styles.matchesList}>
                        <CardMatch
                            image={roastedVeggie}
                            title="Veggie Assado"
                            rating="4.8"
                            description="Pimentões tostados, feijão preto, guacamole"
                            price="R$ 29,90"
                            tag="Veggie"
                        />
                        <CardMatch
                            image={cilantroChickenBowl}
                            title="Bowl de Frango com Coentro"
                            rating="4.9"
                            description="Frango grelhado, arroz com limão, milho doce"
                            price="R$ 33,90"
                            tag="Bowl"
                        />
                    </View>
                </View>
            </ScrollView>

            <BottomNav activeTab="search"/>
        </View>
    )
}
