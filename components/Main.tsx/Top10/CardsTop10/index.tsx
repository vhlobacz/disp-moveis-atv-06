import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'

export default function CardsTop10() {
    return (
        <View style={styles.container}>
            <Image style={styles.image} source={{ uri: "https://a-static.mlcdn.com.br/1500x1500/poster-cartaz-procurando-nemo-a-pop-arte-poster/poparteskins2/15938519108/0b6f2e7a405e73bf91aca0f91ef37dba.jpeg" }} />
            <Image style={styles.image} source={{ uri: "https://a-static.mlcdn.com.br/1500x1500/poster-cartaz-procurando-nemo-a-pop-arte-poster/poparteskins2/15938519108/0b6f2e7a405e73bf91aca0f91ef37dba.jpeg" }} />
            <Image style={styles.image} source={{ uri: "https://a-static.mlcdn.com.br/1500x1500/poster-cartaz-procurando-nemo-a-pop-arte-poster/poparteskins2/15938519108/0b6f2e7a405e73bf91aca0f91ef37dba.jpeg" }} />
            <Image style={styles.image} source={{ uri: "https://a-static.mlcdn.com.br/1500x1500/poster-cartaz-procurando-nemo-a-pop-arte-poster/poparteskins2/15938519108/0b6f2e7a405e73bf91aca0f91ef37dba.jpeg" }} />
        </View>
    )
}

const styles = StyleSheet.create({
    image: {
        width: 200,
        height: 300,
    },
    container: {
        flex: 1,
        flexDirection: 'row',
        position: 'relative',
        left: 150,
        justifyContent: 'center',
        gap: 230
    }

})