import { useLocalSearchParams } from "expo-router";
import { battles } from "@/data/battles";
import { View, Text, StyleSheet} from "react-native";

export default function BattleScreen() {
  const { id } = useLocalSearchParams();

  const battle = battles.find(
    (battle) => battle.id === Number(id)
  );
  
    if(!battle){
     return <Text> Battle not found </Text>
    }

    return(
      <View>
       <Text>{battle.name}</Text>
       <Text>{Math.abs(battle.year)} BC</Text>
       <Text>{battle.opponent}</Text>
       <Text>{battle.outcome}</Text>
      </View>
    )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#1c1410", padding: 16 },
  name: { fontSize: 32, fontWeight: "bold", color: "#e8c37a" },
  year: { fontSize: 16, color: "#b8a794", marginTop: 4, marginBottom: 20 },
  card: {
    backgroundColor: "#2b1f19",
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#a3231f",
  },
  label: { fontSize: 12, color: "#b8a794", marginBottom: 4 },
  value: { fontSize: 20, color: "#f5ede0", marginBottom: 16 },
});