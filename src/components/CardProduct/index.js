import { Image, Text, View } from "react-native"
import iconStarYellow from "../../assets/images/iconStarYellow.png"
import { styles } from "./style"

export const CardProduct = ({ image, tag, rating, title, description, price, time }) => {
    return(
        <View style={styles.cardContainer}>
            <Image source={image} style={styles.imgProduct}/>

            <View style={styles.cardBody}>
                <View style={styles.rowTagRating}>
                    <View style={styles.tagBadge}>
                        <Text style={styles.tagText}>{tag}</Text>
                    </View>
                    <View style={styles.ratingRow}>
                        <Image source={iconStarYellow} style={styles.starIcon}/>
                        <Text style={styles.ratingText}>{rating}</Text>
                    </View>
                </View>

                <Text style={styles.titleProduct} numberOfLines={1}>{title}</Text>
                <Text style={styles.descriptionProduct} numberOfLines={1}>{description}</Text>

                <View style={styles.footerRow}>
                    <Text style={styles.priceText}>{price}</Text>
                    <Text style={styles.timeText}>{time}</Text>
                </View>
            </View>
        </View>
    )
}
