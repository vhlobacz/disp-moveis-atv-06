import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Logo from './Logo'
import Actions from './Actions'

export default function Header() {
    return (
        <View style={styles.container}>
            <Logo />
            <Actions />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#333',
        marginTop: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10
    },
})  