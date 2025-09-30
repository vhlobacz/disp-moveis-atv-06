import { View, Text, StyleSheet, ScrollView } from 'react-native'
import React from 'react'
import Numbers from './Numbers'
import CardsTop10 from './CardsTop10'

export default function Top10() {
    return (
        <ScrollView horizontal>
            <View >
                <Numbers />
                <CardsTop10 />
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({

})