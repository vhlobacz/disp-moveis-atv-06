import { View, Text, StyleSheet, Image } from 'react-native'
import React from 'react'

export default function Cards() {
    return (
        <View>
            <Image style={styles.image1} source={{ uri: "https://br.web.img2.acsta.net/pictures/22/09/23/20/14/0505071.jpg" }}></Image>
            <Image style={styles.imageLogo} source={{ uri: "https://pngimg.com/d/netflix_PNG10.png" }}></Image>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 20
    },
    image1: { width: 200, height: 300 },
    imageLogo: {
        width: 50,
        height: 60,
        position: 'absolute'
    }

})