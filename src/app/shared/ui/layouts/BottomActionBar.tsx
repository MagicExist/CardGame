import React from "react"
import { View, TouchableOpacity, Text, StyleSheet } from "react-native"

type Action = {
  label: string
  onPress: () => void
  variant?: "primary" | "secondary" | "danger"
  disabled?: boolean
}

function BottomActionBar({ actions }: { actions: Action[] }) {
  return (
    <View style={styles.row}>
      {actions.map((a) => (
        <TouchableOpacity
          key={a.label}
          onPress={a.onPress}
          disabled={a.disabled}
          style={[
            styles.btn,
            a.variant === "primary" && styles.primary,
            a.variant === "danger" && styles.danger,
            a.disabled && styles.disabled,
          ]}
        >
          <Text style={[styles.text, (a.variant === "primary" || a.variant === "danger") && styles.textOnDark]}>
            {a.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 10 },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  primary: { backgroundColor: "#111", borderColor: "#111" },
  danger: { backgroundColor: "#B91C1C", borderColor: "#B91C1C" },
  disabled: { opacity: 0.5 },
  text: { fontSize: 14, fontWeight: "600", color: "#111" },
  textOnDark: { color: "#fff" },
})

export default BottomActionBar