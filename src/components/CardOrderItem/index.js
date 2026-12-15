import { Image, Text, View } from "react-native"
import { styles } from "./style"

export const CardOrderItem = ({ image, title, description, price, quantity = 1 }) => {
    return(
        <View style={styles.cardContainer}>
            <Image source={image} style={styles.imgProduct}/>

            <View style={styles.content}>
                <Text style={styles.titleProduct} numberOfLines={1}>{title}</Text>
                <Text style={styles.descriptionProduct} numberOfLines={1}>{description}</Text>

                <View style={styles.footerRow}>
                    <Text style={styles.priceText}>{price}</Text>

                    <View style={styles.stepper}>
                        <Text style={styles.stepperMinus}>−</Text>
                        <Text style={styles.stepperValue}>{quantity}</Text>
                        <Text style={styles.stepperPlus}>+</Text>
                    </View>
                </View>
            </View>
        </View>
    )
}
