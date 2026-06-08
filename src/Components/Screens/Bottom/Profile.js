import {View,StyleSheet,TextInput,Alert} from 'react-native';
import React, { useState } from 'react';
import CustomButton from '../../CustomButton'; 

const Profile = () => {
    const[name,SetName]=useState('')
        return(
            <View style={styles.container}>
                <TextInput 
                value={name}
                onChangeText={SetName}
                placeholder="Enter Name"
                placeholderTextColor='gray'
                style={styles.input}
                />

                    <CustomButton 
                    title="Save Profile"
                    onPress={()=>{
                            Alert.alert('Success',`Name:${name}`);

                    }}/>


                 </View>
        )

}
const styles = StyleSheet.create({
        container:{
                flex:1,
            
        },
        input:{
                width:'90%',
                height:48,
                borderWidth:1,
                marginTop:20,
                alignSelf:'center',
                borderRadius:10,
                paddingLeft:20,
        }


})

export default Profile;
