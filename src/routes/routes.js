import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { StartScreen } from "../screens/StartScreen"
import { LoginScreen } from "../screens/LoginScreen"
import { CreateProfileScreen } from "../screens/CreateProfileScreen"
import { HomeScreen } from "../screens/HomeScreen"
import { SearchScreen } from "../screens/SearchScreen"
import { OrderScreen } from "../screens/OrderScreen"
import { LocationScreen } from "../screens/LocationScreen"
import { ProfileScreen } from "../screens/ProfileScreen"

const Stack = createNativeStackNavigator()

export const AppRouter = () => {
    return(
        <NavigationContainer>
            <Stack.Navigator initialRouteName="start" screenOptions={{headerShown: false}}>
                <Stack.Screen name="start" component={StartScreen}/>
                <Stack.Screen name="login" component={LoginScreen}/>
                <Stack.Screen name="createProfile" component={CreateProfileScreen}/>
                <Stack.Screen name="home" component={HomeScreen}/>
                <Stack.Screen name="search" component={SearchScreen}/>
                <Stack.Screen name="order" component={OrderScreen}/>
                <Stack.Screen name="location" component={LocationScreen}/>
                <Stack.Screen name="profile" component={ProfileScreen}/>
            </Stack.Navigator>
        </NavigationContainer>
    )
}
