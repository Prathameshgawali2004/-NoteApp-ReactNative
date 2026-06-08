import {Text,StyleSheet,SafeAreaView,TextInput,} from 'react-native'
import React,{useState} from 'react';
import CustomButton from '../CustomButton';
import {useNavigation} from '@react-navigation/native';


const Login = () => {
       
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const navigation=useNavigation();

     
    const loginUser = ()=>{
    navigation.navigate("Main");
    };

        
            return(
          <SafeAreaView style={styles.container}>
                <Text style={styles.title}> Login </Text>

                 
                <TextInput  
                value={email}  
                onChangeText={setEmail}
                placeholder="Enter Email"
                placeholderTextColor="gray"
                style={styles.input}/>

                <TextInput 
                value={password}
                onChangeText={setPassword}
                placeholder="Enter Password"
                placeholderTextColor='gray'
                secureTextEntry={true}
                style={styles.input}/>

                <CustomButton 
                title={'Login'} 
                 onPress={loginUser}
                />

                <Text style={styles.normaltxt}>
                 Or Create New Account 

                <Text style={styles.signuptxt}
                onPress={() => {
                navigation.navigate('SignUp');
                }}> Sign Up</Text>
                </Text>
                    </SafeAreaView>
            )

}

    const styles= StyleSheet.create({ 
            container:{
                flex: 1,
    },

                title:{
                        fontSize:30,
                        fontWeight:'600',
                        alignSelf:'center',
                        marginTop:100,
                        marginBottom:30,
                },

                    input:{
                        width:'90%',
                        alignSelf:'center',
                        height:48,
                         borderWidth:1,
                        paddingLeft: 20,
                        borderRadius: 10,
                        marginTop:20,
                        color:'black',
                    },

                        normaltxt:{
                                alignSelf:'center',
                                marginTop:20,
                                color:'black',
                                fontSize:16,
                        },

                        signuptxt:{
                                textDecorationLine:'underline',
                                fontWeight: '600',
                                color:'blue',
                           
                        },


   } );


export default Login;
