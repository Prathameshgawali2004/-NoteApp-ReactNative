import {Text,View,StyleSheet,TextInput,Alert} from 'react-native';
import React,{useState}from 'react';
import CustomButton from '../../CustomButton';



const AddNote = () => {

        const [title,setTitle]= useState('');
        const [content,SetContent]= useState('');
   

        const AddNoteUser = () => {
                Alert.alert(' 👍Success','Note Added successfuly');
        }
   
        return(
            <View style={styles.container}>
                <Text style={styles.heading}> Add Note Form </Text>
                <TextInput
                value={title}
                onChangeText={setTitle}
                 placeholder="Enter Note Title"
                 placeholderTextColor='gray'
                 style={styles.input}
                 />

                 <TextInput 
                 value={content}
                 onChangeText={SetContent}
                 placeholder="Enter Note Content"
                placeholderTextColor='gray'        
                 style={styles.input}
                 />
    
                <CustomButton 
                title={'Add Note'}
                onPress={AddNoteUser}/>
        
                 </View>
        )

}
export default AddNote;

const styles = StyleSheet.create({
        container: {
                flex:1,
        },

        heading:{
                    fontSize:30,
                    alignSelf:'center',
                    marginTop:50,
        },
            input:{
                        width:'90%',
                        height:48,
                        borderWidth:1,
                        marginTop:20,
                        alignSelf:'center',
                        borderRadius:10,
                        paddingLeft:20,
            },

})