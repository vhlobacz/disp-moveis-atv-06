import { View, Text, Image, StyleSheet, ScrollView } from 'react-native'
import React from 'react'
import Tags from '../Tags'
import Cards from './Cards'
import Cards2 from './Cards/cards2'



export default function Carousel() {
    return (
        <ScrollView horizontal>
            <View style={styles.container}>
                <Cards />
                <Image style={styles.image} source={{ uri: "https://m.media-amazon.com/images/M/MV5BOWFlYTIxMmQtM2Y0Mi00NThhLWEwOWEtYjA0OTBlMjRkYTViXkEyXkFqcGc@._V1_.jpg" }}></Image>
                <Image style={styles.image} source={{ uri: "https://m.media-amazon.com/images/M/MV5BYjllOGNhNTktMzE4NS00MDhmLTg0YmQtZjU2NzQ3MzI0MGY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" }}></Image>
                <Image style={styles.image} source={{ uri: "https://a-static.mlcdn.com.br/1500x1500/poster-cartaz-procurando-nemo-a-pop-arte-poster/poparteskins2/15938519108/0b6f2e7a405e73bf91aca0f91ef37dba.jpeg" }}></Image>
            </View>
        </ScrollView>

    )
}
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 20
    },
    image: { width: 200, height: 300 },
    color: {}

})