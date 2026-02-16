import { SafeAreaView } from "react-native-safe-area-context";
import WelcomeComponent from "../components/WelcomeComponent";
import HomeCarouselComponent from "../components/HomeCarouselComponent";
import HomeHeadingComponent from "../components/HomeHeadingComponent";
import HomeProductListScreen from "./HomeProductListScreen";
import { ScrollView } from "react-native";
import { View, Text, FlatList } from 'react-native'
import React from 'react'
import fetchHomeProduct from '../hooks/fetchHomeProduct'
import { Ionicons } from '@expo/vector-icons';
import ProductCardComponent from '../components/ProductCardComponent';
import LoadingErrorComponent from "../components/LoadingErrorComponent";

const HomeScreen = () => {

    const { isLoading, data, error } = fetchHomeProduct();


    return (
        <SafeAreaView style={{ flex: 1 }}>
            <LoadingErrorComponent isLoading={isLoading} error={error} />
            {!isLoading && !error &&(
            <FlatList
                data={data}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (<ProductCardComponent item={item} />)}
                numColumns={2} v
                ListHeaderComponent={() => (
                    <>
                        <WelcomeComponent />
                        <HomeCarouselComponent />
                        <HomeHeadingComponent />
                        
                    </>
                )}

            />
            )}
        </SafeAreaView >
    );
}

export default HomeScreen;