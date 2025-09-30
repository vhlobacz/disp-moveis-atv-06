import { View, Text, StyleSheet, SafeAreaView } from 'react-native'
import React from 'react'
import Carousel from './Carousel'
import Top10 from './Top10'

export default function Main() {
    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={styles.container}>
                <Text style={styles.text}>Novidades na PDMFlix</Text>
                <Carousel />
                <Text style={styles.text}>Novidades na PDMFlix</Text>
                <Carousel />
                <Text style={styles.text}>Só modão</Text>
                <Carousel />
                <Text style={styles.text}>Alguém por favor ache o Nemo</Text>
                <Top10 />
            </View>
        </SafeAreaView>



    )
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#333',
        flex: 1,
        flexDirection: 'column'
    },
    text: {
        color: '#ffffff',
        fontSize: 20,
        fontWeight: 'bold',
        paddingBlockStart: 30,
        paddingBlockEnd: 12
    },

})