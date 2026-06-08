import{Text,StyleSheet,SafeAreaView,TextInput,Alert} from 'react-native';
import React,{useState}from 'react';
import CustomButton from '../CustomButton'
import{useNavigation} from '@react-navigation/native';


const SignUp = () => {
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[name,setName]=useState("");

    const navigation = useNavigation();

    const registerUser =()=>{
        Alert.alert('✅Success','Account created successfully');

        navigation.navigate('Login');
    }
    

        return(
                <SafeAreaView style={styles.container}>
                    <Text style={styles.title}>Create New Account</Text>

                    <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="Enter name"
                    placeholderTextColor="gray"
                    style={styles.input}/>


                    <TextInput
                    value={email}
                     onChangeText={setEmail}
                    placeholder="Enter email"
                    placeholderTextColor="gray"
                    style={styles.input}/>


                    <TextInput
                    value={password}
                    onChangeText={setPassword}
                     placeholder="Enter Password" 
                     placeholderTextColor="gray"
                     secureTextEntry={true}
                     style={styles.input}/>

                    <CustomButton
                    title="Sign Up" 
                    onPress={registerUser}/>
                </SafeAreaView>
        )

}

const styles=StyleSheet.create({
        container:{
                    flex:1,
        },

            title:{
                    fontSize:30,
                    fontWeight: '600',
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
                        borderRadius:10,
                        marginTop: 20,
                        color:'black',
                },

})
export default SignUp;

