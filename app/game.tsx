import {View, Text} from 'react-native'
import React from 'react'
import {SafeAreaView} from "react-native-safe-area-context";

const Game = () => {
    return (
        <SafeAreaView style={styles.mainScreen}>
            <View style={styles.scoreBoard}>
                <Text>Kullanıcı Skor</Text>
                <Text>PC Skor</Text>
            </View>
            <View style={styles.scoreBoard}>
                <Text>Sonuç : KAZANDIN/KAYBETTİN</Text>
            </View>
            <View style={styles.imageContainer}>

            </View>
            <View style={styles.container}>

            </View>
        </SafeAreaView>
    )
}
export default Game
const styles = {
    mainScreen: {
        flex: 1
    },
    scoreBoard:{
        flex: 1,
        flexDirection: "row",
        padding: 20,
        alignItems: "flex-start",
        justifyContent: "space-between",
        backgroundColor: "blue",
    },
    imageContainer: {
        flex: 1,
        flexDirection: "row",
        padding: 20,
        alignItems: "center",
        justifyContent: "space-evenly",
        backgroundColor: "red",
    },
    container : {
        flex: 7,
        flexDirection: "row",
        padding: 20,
        alignItems: "flex-end",
        justifyContent: "space-evenly",
        backgroundColor: "black",
    }
}