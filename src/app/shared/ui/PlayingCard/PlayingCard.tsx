import { View,Text, StyleSheet } from "react-native";
import {RankUI, SuitUI} from "./types"

type Props = {
    rank:RankUI,
    suit:SuitUI,
    size?:number
}

export default function PlayingCard({ rank, suit, size = 140 }: Props){
    const isRed = suit === "♥" || suit === "♦"
    const color = isRed ? "#C62828" : "#111"
    const width = size * 0.72
    const height = size

    return (
    <View style={[styles.card, { width, height }]}>
      {/* Top left */}
      <View style={styles.cornerTop}>
        <Text style={[styles.rank, { color }]}>{rank}</Text>
        <Text style={[styles.suit, { color }]}>{suit}</Text>
      </View>

      {/* Center */}
      <View style={styles.center}>
        <Text style={[styles.centerSuit, { color }]}>{suit}</Text>
      </View>

      {/* Bottom right (rotated) */}
      <View style={styles.cornerBottom}>
        <Text style={[styles.rank, { color }]}>{rank}</Text>
        <Text style={[styles.suit, { color }]}>{suit}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
    overflow: "hidden",
  },
  cornerTop: {
    position: "absolute",
    top: 10,
    left: 10,
    alignItems: "center",
  },
  cornerBottom: {
    position: "absolute",
    bottom: 10,
    right: 10,
    alignItems: "center",
    transform: [{ rotate: "180deg" }],
  },
  rank: {
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 22,
  },
  suit: {
    fontSize: 18,
    fontWeight: "700",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  centerSuit: {
    fontSize: 52,
    fontWeight: "800",
  },
})
