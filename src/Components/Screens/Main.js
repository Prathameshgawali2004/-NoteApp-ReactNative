import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import BottomScreen from'./Drawer/DrawerScreen';

const Drawer=createDrawerNavigator()
const Main = () => {

        return(
               <Drawer.Navigator>
                <Drawer.Screen name="Bottom" component={BottomScreen}/>
                </Drawer.Navigator>
        )

}
export default Main;























