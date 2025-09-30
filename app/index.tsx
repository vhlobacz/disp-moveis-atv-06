import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer.tsx'
import Main from '@/components/Main.tsx'
import Tags from '@/components/Main.tsx/Tags'

export default function index() {
    return (
        <ScrollView>
            <Header />
            <Main />
            <Footer />
        </ScrollView>
    )
}

