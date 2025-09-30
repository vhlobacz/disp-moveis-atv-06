import { View, Text, StyleSheet, Touchable, TouchableOpacity } from 'react-native'
import React from 'react'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function Actions() {
    return (
        <View style={styles.container}>
            <TouchableOpacity>
                <MaterialCommunityIcons name="download" size={40} color="white" />
            </TouchableOpacity>
            <TouchableOpacity>
                <MaterialCommunityIcons name="select-search" size={40} color="white" />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 30,
        marginRight: 10
    }
})