import { View, Text, FlatList } from 'react-native'
import React from 'react'
import fetchHomeProduct from '../hooks/fetchHomeProduct'
import { Ionicons } from '@expo/vector-icons';
import ProductCardComponent from '../components/ProductCardComponent';

export default function HomeProductListScreen() {
    const { isLoading, data, error } = fetchHomeProduct();
    return (
        <View>
            {
                isLoading ? (
                    <View style={{ justifyContent: "center", alignItems: "center" }}>
                        <Text>Loading...</Text>
                        <Ionicons name="reload-circle" size={64} />
                    </View>
                ) : error ? (
                    <Text>we have error</Text>
                ) : (
                    <FlatList
                        data={data}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (<ProductCardComponent item={item}/> )}
                        numColumns={2}   
                    />
                )

            }
        </View>
    )
}