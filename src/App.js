import { useFonts } from 'expo-font';
import { AppRouter } from './routes/routes';

export default function App() {
  const [fontsLoaded] = useFonts({
    Fredoka: require('./assets/fonts/Fredoka-VariableFont.ttf'),
    DMSans: require('./assets/fonts/DMSans-VariableFont.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <AppRouter/>
  );
}
