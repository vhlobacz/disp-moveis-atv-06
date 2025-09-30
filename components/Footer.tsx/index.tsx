import { View, Text, StyleSheet, Touchable, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function Footer() {

    const [active, setActive] = useState(0);

    const handleChangeActive = () => {
        setActive(active)
    }

    const items = [
        <TouchableOpacity>
            <MaterialCommunityIcons
                onPress={() => { setActive(0) }}
                name="home"
                size={40}
                color={active == 0 ? 'white' : 'grey'} />
        </TouchableOpacity>,

        <TouchableOpacity>
            <MaterialCommunityIcons
                onPress={() => { setActive(1) }}
                name="nintendo-game-boy"
                size={40}
                color={active == 1 ? 'white' : 'grey'} />
        </TouchableOpacity>,

        <TouchableOpacity>
            <MaterialCommunityIcons
                onPress={() => { setActive(2) }}
                name="animation-play"
                size={40}
                color={active == 2 ? 'white' : 'grey'} />
        </TouchableOpacity>,

        <TouchableOpacity>
            <MaterialCommunityIcons
                onPress={() => { setActive(3) }}
                name="account"
                size={40}
                color={active == 3 ? 'white' : 'grey'} />
        </TouchableOpacity>

    ]

    return (
        <View style={styles.container}>

            {items}

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingHorizontal: 10,
        paddingBottom: 10,
        justifyContent: 'space-evenly',
        backgroundColor: '#333'
    },
})