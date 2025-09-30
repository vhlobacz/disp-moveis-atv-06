import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'

export default function Tags() {
    return (
        <View>
            <Image style={styles.image} source={{ uri: "https://pngimg.com/d/netflix_PNG10.png" }}></Image>
        </View>
    )
}

const styles = StyleSheet.create({
    image: { width: 50, height: 50 },
})