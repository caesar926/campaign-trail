import {Text, FlatList, View, StyleSheet, Pressable} from "react-native";
import {useRouter} from "expo-router"
import {SafeAreaView} from "react-native-safe-area-context";
import { battles } from "@/data/battles";

export default function HomeScreen() {
  const router = useRouter()
 return(
  <SafeAreaView style={styles.screen}>
   <Text style={styles.title}>Gallic Wars</Text>
   <FlatList
   data={battles}
   keyExtractor={(battle) => battle.id.toString()}
   renderItem={({ item }) => (
  
    <Pressable
     style={styles.card}
  onPress={() => router.push(`/battle/${item.id}`)}
    >
      <Text style={styles.name}>{item.name}</Text>
  <Text style={styles.year}>{Math.abs(item.year)} BC</Text>
    </Pressable>

  
)}
   />
  </SafeAreaView>
 ) 
}

const styles = StyleSheet.create({
  screen: { 
    flex: 1, 
    backgroundColor: "#1c1410", 
    paddingHorizontal: 16 
  },
  title: { 
    fontSize: 32, 
    fontWeight: "bold", 
    color: "#e8c37a", 
    marginVertical: 16 
  },
  card: {
    backgroundColor: "#2b1f19",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#a3231f",
  },
  name: { 
    fontSize: 20, 
    fontWeight: "600", 
    color: "#f5ede0" 
  },
  year: { 
    fontSize: 14, 
    color: "#b8a794", 
    marginTop: 4 
  },
});