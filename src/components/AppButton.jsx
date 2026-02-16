
import React from 'react'
import { TouchableOpacity, Text, StyleSheet } from 'react-native'
import { theme } from '../constants/theme';

export default function AppButton({title, onPress, isValid, loader}) {
  return (
    <TouchableOpacity
        onPress={onPress}
        style={styles.btnStyles(theme.colors.primary)}
    >
        <Text>{title}</Text>

    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    btnText:{
        fontSize:18,
        color:theme.colors.white,
        fontFamily:'Roboto_700Bold',
    },

    btnStyles:(backgroundColor)=>({
        backgroundColor:backgroundColor,
        height:50,
        justifyContent:'center',
        alignItems:'center',
        borderRadius:12
    })

});