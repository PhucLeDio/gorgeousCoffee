import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { colors } from "constants/theme";

// Biểu tượng: lá vàng và hạt cà phê trên huy hiệu xanh đậm, xuất từ
// store/brand/logo.svg. `onDark`: thêm viền kem để huy hiệu không chìm vào nền xanh.
export function LogoMark({ size = 56, onDark = false }: { size?: number; onDark?: boolean }) {
  const inset = onDark ? Math.max(2, Math.round(size * 0.04)) : 0;
  const inner = size - inset * 2;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        padding: inset,
        backgroundColor: onDark ? "#FFF8E7" : "transparent",
      }}
    >
      <Image
        source={require("../assets/images/logo-mark.png")}
        style={{ width: inner, height: inner }}
        accessibilityIgnoresInvertColors
      />
    </View>
  );
}

// Logo đầy đủ: biểu tượng + chữ "Bác Sĩ Cà Phê". `light` dùng trên nền xanh đậm.
export default function Logo({
  size = 48,
  light = false,
  tagline,
}: {
  size?: number;
  light?: boolean;
  tagline?: string;
}) {
  const fontSize = Math.round(size * 0.58);
  return (
    <View style={styles.row}>
      <LogoMark size={size} onDark={light} />
      <View>
        <Text style={[styles.word, { fontSize, lineHeight: fontSize * 1.15 }]}>
          <Text style={{ color: light ? "#fff" : colors.primaryDark }}>Bác Sĩ </Text>
          <Text style={{ color: light ? "#FFE0B2" : colors.accent }}>Cà Phê</Text>
        </Text>
        {tagline && (
          <Text
            style={[
              styles.tagline,
              { color: light ? "rgba(255,255,255,0.9)" : colors.textMuted },
            ]}
          >
            {tagline}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  word: {
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  tagline: {
    fontSize: 15,
    marginTop: 1,
  },
});
