import React from "react"
import { View, StyleSheet } from "react-native"
import { SafeAreaView } from 'react-native-safe-area-context';


type Props = {
  children: React.ReactNode
  bottomBar: React.ReactNode
}

export default function BottomScreenLayout({ children, bottomBar }: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <View style={styles.container}>
        <View style={styles.content}>{children}</View>
        <View style={styles.bottom}>{bottomBar}</View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1 },
  content: { flex: 1 },
  bottom: {
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    padding: 12,
    backgroundColor: "#fff",
  },
})