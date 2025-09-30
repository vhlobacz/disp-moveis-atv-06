import { View, Text, Image, StyleSheet, ScrollView } from 'react-native'
import React from 'react'

export default function Numbers() {
    return (
        <View style={styles.container}>
            <Image style={styles.image} source={{ uri: "https://cdn-icons-png.flaticon.com/512/91/91639.png" }} />
            <Image style={styles.image} source={{ uri: "https://cdn-icons-png.flaticon.com/512/91/91617.png" }} />
            <Image style={styles.image} source={{ uri: "https://cdn-icons-png.flaticon.com/512/91/91639.png" }} />
            <Image style={styles.image} source={{ uri: "https://cdn-icons-png.flaticon.com/512/91/91617.png" }} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 230,
        position: 'absolute'
    },
    image: { width: 200, height: 300 }
})