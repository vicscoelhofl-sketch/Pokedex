
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import PokedexScreen from './screens/PokedexScreen';
import DetailsScreen from './screens/DetailsScreen';
import TemaLivreScreen from './screens/TemaLivreScreen';
import Animais from './screens/Animais';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
  backgroundColor: '#F8DCE7',
},
headerTintColor: '#B85C83',
headerTitleStyle: {
  fontWeight: 'bold',
},  
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Pokedex"
          component={PokedexScreen}
          options={{ title: 'Minha Pokédex' }}
        />

        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ title: 'Detalhes' }}
        />

        <Stack.Screen
          name="TemaLivre"
          component={TemaLivreScreen}
          options={{ title: 'Tema Livre' }}
        />

        <Stack.Screen
          name="Animais"
          component={Animais}
          options={{ title: 'Animais Domesticados 🐾' }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

