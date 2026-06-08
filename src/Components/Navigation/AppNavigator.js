import React  from 'react';
import {createNativeStackNavigator } from '@react-navigation/native-stack';
import {NavigationContainer} from '@react-navigation/native';
import Login from '../Screens/Login';
import SignUp from '../Screens/SignUp';
import Main from '../Screens/Main';

const Stack = createNativeStackNavigator()
const AppNavigator = () => {
        return(
                <NavigationContainer>
                <Stack.Navigator>
                <Stack.Screen 
                name="Login" 
                component={Login} 
                options={{headerShown: false}}
                />

                <Stack.Screen 
                name="SignUp"
                component={SignUp}/>

                <Stack.Screen
                name="Main"
                component={Main}  
                options={{headerShown:false}}/>
              

               

                </Stack.Navigator>
                </NavigationContainer>
        );

};

export default AppNavigator;

