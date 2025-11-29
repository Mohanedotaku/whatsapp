import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Auth from './Screens/Auth';
import CreateUser from './Screens/CreateUser';
import Home from './Screens/Home';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName='Auth'
        screenOptions={{ 
          headerShown: false,
          animation: 'default',
          gestureEnabled: true,
          gestureDirection: 'horizontal',
        }}>
        <Stack.Screen 
          name="Auth" 
          component={Auth}
        />
        <Stack.Screen 
          name="CreateUser" 
          component={CreateUser}
          options={{
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen 
          name="Home" 
          component={Home}
          options={{
            gestureEnabled: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
