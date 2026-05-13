import {Image, Text, View} from "react-native";
import {Link} from "expo-router";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap : 100,
      }}
    >
      <Text>Taş - Kağıt - Makas</Text>
      <Image
        source={require("../assets/images/tkm.png")}
        style={{width : 300, height : 300}}
        resizeMode="contain"
      />
      <Link
          href={"/game"}
          accessibilityRole = "button"
          style={{
              backgroundColor: "#2563eb",
              paddingVertical : 12,
              paddingHorizontal : 18,
              borderRadius : 100,
              alignItems : "center",
          }}
      >
         <Text
             style={{
                 fontWeight:"600",
                 fontSize: 30,
                 color : "white",
         }}>BAŞLAT</Text>
      </Link>
    </View>
  );
}
