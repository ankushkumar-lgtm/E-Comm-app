import React from 'react'
import { View, Text } from 'react-native'
import { Ionicons } from '@expo/vector-icons';


export default function LoadingErrorComponent(isLoading, error) {

    if (isLoading) {
        return (


            <View style={{ justifyContent: "center", alignItems: "center", flex: 1 }}>
                <Text>Loading...</Text>
                <Ionicons name="reload-circle" size={64} />
            </View>

        );
    }

    if (error) {
        return (
            <View style=
                {{
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%"
                }}
            >
                <Text>We have an error</Text>
            </View>)
    }
    return null;

}
