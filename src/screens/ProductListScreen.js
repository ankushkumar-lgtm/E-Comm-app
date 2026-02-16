import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import React, { useState, useEffect, useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import ProductCardComponent from '../components/ProductCardComponent';
import { Ionicons } from '@expo/vector-icons';


const localProductList = [
  {
    id: "1A",
    title: "colorful Almirah",
    price: "5000",
    path: require("../../assets/images/fn2.jpg"),
  },

  {
    id: "1B",
    title: "comfy sofa",
    price: "10000",
    path: require("../../assets/images/fn4.jpg"),
  },

  {
    id: "1C",
    title: "beautiful home furniture",
    price: "15000",
    path: require("../../assets/images/fn3.jpg"),
  },

];



export default function ProductList() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer)
  }, []);

  if (loading) {
    return (
    <View style={{ justifyContent: "center", alignItems: "center", flex: 1 }}>
      <Text>Loading...</Text>
      <Ionicons name= "reload-circle" size={64}/>
    </View>
    );
  }

  const renderItem = ({ item }) => {

    return (
      <ProductCardComponent item={item} />
    );
  }

  return (
    <SafeAreaView>
      <FlatList
        data={localProductList}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
      />
    </SafeAreaView>
  );
}

