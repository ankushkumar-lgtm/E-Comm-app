import { StyleSheet } from "react-native"
import { theme } from "../constants/theme";

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor: theme.colors.gray
    },

    image:{
        marginVertical:10,
        width:"95%",
        height: 280,
        alignSelf:'center',
        borderRadius:theme.sizes.small
    },
    details:{
        backgroundColor:theme.colors.offWhite,
        width:theme.sizes.width
    },
    titleRow:{
        flexDirection:'row',
        justifyContent:'space-between',
        marginHorizontal:20
    },
    ratingRow:{
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",
       
    },

    rating:{
        flexDirection:"row",
        justifyContent:"flex-start",
        top: theme.sizes.xSmall,
        marginHorizontal: theme.sizes.large
    },
    title:{
        fontFamily: "Roboto_700Bold",
        fontSize: theme.sizes.large
    },

    textSpace:{
        marginHorizontal:theme.sizes.small,
        color:theme.colors.gray,
        fontFamily: "Roboto_500Medium",

    },

    price:{
        fontFamily: "Roboto_500Medium",
        fontSize: theme.sizes.large
    },

    descriptionWrapper:{
        marginTop: theme.sizes.large+2,
        marginHorizontal:theme.sizes.large
    },
    descriptionTitle:{
        fontFamily:"Roboto_500Medium",
        fontSize:theme.sizes.large-2,
    },

    descriptionText:{
        fontFamily:"Roboto_Regular",
        textAlign:'justify'
    },

    location:{
        flexDirection:'row',
        justifyContent:"space-between",
        backgroundColor:theme.colors.secondary,
        padding: 5,
        borderRadius: theme.sizes.large

    },

    cartRow:{
        marginHorizontal:theme.sizes.large,
        flexDirection:'row',
        justifyContent:'space-between',
        marginTop:theme.sizes.large,
    },

    cartTitle:{
         fontFamily:"Roboto_500Medium",
         fontSize:theme.sizes.medium,
         backgroundColor:theme.colors.offWhite
    },

    addCart:{
        width:37,
        height:37,
        backgroundColor: theme.colors.black,
        borderRadius: 50,
        justifyContent:'center',
        alignItems:'center'
    },

    buyButton:{
        backgroundColor:theme.colors.black,
        justifyContent:'center',
        alignItems:'center',
        width:theme.sizes.width*0.7,
        borderRadius:theme.sizes.large
    },

    favButton:{
        backgroundColor:theme.colors.primary,
        width:36,
        heighr:36,
        borderRadius:50,
        justifyContent:'center',
        alignItems:'cneter'
    }
    
});

export default styles;