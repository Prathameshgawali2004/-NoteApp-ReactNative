import { View, StyleSheet, FlatList, Text, Alert } from 'react-native';
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Home = () => {

        const [notes, setNotes] = (useState)([]);

        const getNotes = async () => {
                
                try {
                        const response = await axios.get(
                                'https://jsonplaceholder.typicode.com/posts'
                        );

                        setNotes(response.data.slice(0, 3).map((item, index) => ({
                                id: item.id.toString(),
                                title: `Demo ${index + 1}`,                           
                                body: `This is demo note  ${index + 1}`,

                        }))

                        );

                } catch (error) {
                        console.log(error);
                }
        };
        useEffect(() => {
                getNotes();
        }, []);


        return (
                <View style={styles.container} >
                        <FlatList data={notes}
                                keyExtractor={(item) => item.id}
                                renderItem={({ item }) => (


                                        <View style={styles.noteItem}>
                                                <Text style={styles.title}>{item.title}</Text>
                                                <Text style={styles.content}>{item.body}</Text>

                                                <Text style={styles.edit}
                                                        onPress={() => {
                                                                Alert.alert('edit', 'Edit button clicked');
                                                        }}> Edit </Text>


                                                <Text style={styles.delete}
                                                        onPress={() => {
                                                                Alert.alert('delete', 'Delete button clicked');
                                                        }}> Delete </Text>

                                        </View>
                                )}
                        />
                </View>
        )

}

const styles = StyleSheet.create({
        container: {
                flex: 1,
        },

        title: {
                fontSize: 18,
                margin: 10,
        },

        content: {
                fontSize: 12,
                marginHorizontal: 10,


        },

        noteItem: {
                width: '90%',
                alignSelf: 'center',
                backgroundColor: 'white',
                borderWidth: 1,
                marginTop: 10,

        },


        edit: {
                margin: 10,
                padding: 5,
                textAlign: 'center',
                borderWidth: 1,
                color: 'blue',
                borderColor: 'blue',


        },

        delete: {

                marginHorizontal: 10,
                marginBottom: 10,
                padding: 5,
                textAlign: 'center',
                borderWidth: 1,
                color: 'red',
                borderColor: 'red',


        }
});
export default Home;


