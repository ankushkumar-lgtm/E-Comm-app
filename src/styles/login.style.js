import { StyleSheet } from 'react-native';
import { theme } from "../constants/theme";

const styles = StyleSheet.create({
    authArea:{
        margin:theme.sizes.xLarge,
    },
    cover:{
        height:theme.sizes.height/2.8,
        width:theme.sizes.width-60,
        resizeMode:"contain",
        marginBottom:theme.sizes.xxLarge,
    },
    title:{
        alignSelf:'center',
        fontSize:theme.sizes.xLarge,
        color:theme.colors.primary,
        marginBottom:theme.sizes.xLarge,
        fontFamily: "Roboto_700Bold" 
    },

    wrapper:{
        marginBottom: 20
    },

    label:{
        textAlign:'right',
        marginEnd:10,
        fontFamily: "Roboto_400Regular" ,
        marginBottom:10
    },
    
    inputWrapper:(borderColor)=>({
        borderColor:borderColor,
        backgroundColor:theme.colors.offWhite,
        height:50,
        borderWidth:1,
        borderRadius:12,
        flexDirection:'row',
        alignItems:'center',
        paddingHorizontal:15,

    }),

    iconStyles:{
        marginRight:10
    },
    register:{
        color:'blue',
        textAlign:'center',
        marginTop:20
    }
});

export default styles;