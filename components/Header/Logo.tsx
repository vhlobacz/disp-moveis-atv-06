import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'

export default function Logo() {
    return (
        <View style={styles.container}>
            <Image style={styles.image} source={{ uri: "https://pngimg.com/d/netflix_PNG10.png" }}></Image>
            <Text style={styles.text} >Inicio</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    image: { width: 50, height: 60 },
    text: {
        fontSize: 24,
        color: '#FFFFFF'
    },
})