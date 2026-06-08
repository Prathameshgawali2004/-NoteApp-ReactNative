import{} from 'react-native';
import React from 'react';
import{createBottomTabNavigator} from'@react-navigation/bottom-tabs';
import Home from '../Bottom/Home';
import AddNote from '../Bottom/AddNote';
import Profile from '../Bottom/Profile';
import Icon from 'react-native-vector-icons/Ionicons';

const Bottom=createBottomTabNavigator()
const BottomScreen = () => {
        return(
               <Bottom.Navigator initialRouteName="AddNote">
              <Bottom.Screen 
              name="Home" 
              component={Home} 
              options={{headerShown:false,
                tabBarIcon:({color,size}) => (
                <Icon name="home" size={size} color={color}/>
                ),
              }}
              /> 

              <Bottom.Screen 
              name="AddNote" 
              component={AddNote} 
              options={{headerShown: false,
                tabBarIcon:({color,size}) => (
                        <Icon name="add-circle"size={size} color={color}/>

                ),               

              }}
              />


              <Bottom.Screen 
              name="Profile" 
              component={Profile} 
              options={{headerShown:false,
                tabBarIcon:({color,size})=>(
                 <Icon name="person" size={size} color={color}/>       
                ),
              }}/>

               </Bottom.Navigator>
        )

}
 
export default BottomScreen ;