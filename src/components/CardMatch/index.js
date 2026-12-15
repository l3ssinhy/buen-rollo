import { Image, Text, View } from "react-native"
import iconStarYellow from "../../assets/images/iconStarYellow.png"
import { styles } from "./style"

export const CardMatch = ({ image, title, rating, description, price, tag }) => {
    return(
        <View style={styles.cardContainer}>
            <Image source={image} style={styles.imgProduct}/>

            <View style={styles.content}>
                <View style={styles.headerRow}>
                    <Text style={styles.titleProduct} numberOfLines={1}>{title}</Text>
                    <View style={styles.ratingRow}>
                        <Image source={iconStarYellow} style={styles.starIcon}/>
                        <Text style={styles.ratingText}>{rating}</Text>
                    </View>
                </View>

                <Text style={styles.descriptionProduct} numberOfLines={1}>{description}</Text>

                <View style={styles.footerRow}>
                    <Text style={styles.priceText}>{price}</Text>
                    <View style={styles.tagBadge}>
                        <Text style={styles.tagText}>{tag}</Text>
                    </View>
                </View>
            </View>
        </View>
    )
}
