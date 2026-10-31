import { Platform, View, StyleSheet, Text as RNText } from 'react-native'
import Constants from 'expo-constants';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Text } from 'tamagui'
import React, { useCallback, useState } from 'react';
import MapView, { Marker } from 'react-native-maps'
import { useFocusEffect, useRouter } from 'expo-router';
import { listScans } from 'utils/ktcfs/api';
import { getUser } from 'utils/ktcfs/session';
import { LABEL_COLORS, displayName } from 'utils/ktcfs/display';
import type { Garden, Scan } from 'utils/ktcfs/types';
import { colors, font, space } from 'constants/theme';

// Bản phát hành Android cần Google Maps key, thiếu key mà mở MapView có thể làm app crash.
// Khi phát triển (Expo Go) không cần key, iOS dùng Apple Maps.
const MAPS_AVAILABLE =
  __DEV__ || Platform.OS !== 'android' || !!Constants.expoConfig?.extra?.mapsEnabled;

// Toàn vùng Tây Nguyên, dùng khi tài khoản chưa có vườn và chưa có lần chụp nào
const DEFAULT_REGION = {
  latitude: 13.5,
  longitude: 108.0,
  latitudeDelta: 6,
  longitudeDelta: 6,
};

// Vườn của người dùng và các lần chụp ra bệnh của họ.
export default function Map() {
  const router = useRouter();
  const [gardens, setGardens] = useState<Garden[]>([]);
  const [scans, setScans] = useState<Scan[]>([]);

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const user = await getUser();
        if (!user) {
          router.replace('/login');
          return;
        }
        setGardens(user.gardens ?? []);
        try {
          const page = await listScans(100);
          setScans(page.items.filter((scan) => scan.result.is_disease || scan.result.top2));
        } catch (error) {
          console.error('Error fetching scans: ', error);
        }
      })();
    }, [router])
  );

  // Mở bản đồ tại vườn đầu tiên, không có vườn thì tại lần chụp gần nhất
  const focus = gardens.find((garden) => garden.center)?.center ?? scans[0]?.location;
  const region = focus
    ? { latitude: focus.lat, longitude: focus.lon, latitudeDelta: 0.03, longitudeDelta: 0.03 }
    : DEFAULT_REGION;
  const shownLabels = [...new Set(scans.map((scan) => scan.result.label))];

  if (!MAPS_AVAILABLE) {
    return (
      <View style={styles.unavailable}>
        <Ionicons name="map" size={72} color={colors.primary} />
        <RNText style={styles.unavailableTitle}>Bản đồ sắp có</RNText>
        <RNText style={styles.unavailableText}>
          Bản đồ vườn sẽ có ở bản cập nhật sau. Các chức năng khác vẫn dùng bình thường.
        </RNText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        key={focus ? `${focus.lat},${focus.lon}` : 'default'}
        style={styles.map}
        initialRegion={region}
        mapType="hybrid"
      >
        {gardens.map((garden) =>
          garden.center ? (
            <Marker
              key={garden.polygon_id}
              coordinate={{ latitude: garden.center.lat, longitude: garden.center.lon }}
              title={`Vườn ${garden.polygon_id}`}
              description={`${garden.commune_name} · ${garden.area_ha} ha`}
              pinColor="green"
            />
          ) : null
        )}
        {scans.map((scan) => (
          <Marker
            key={scan.scan_id}
            coordinate={{ latitude: scan.location.lat, longitude: scan.location.lon }}
            title={scan.result.top2 ? 'Chưa chắc chắn' : displayName(scan.result)}
            onCalloutPress={() =>
              router.push({ pathname: '/result', params: { scan_id: scan.scan_id } })
            }
          >
            <View
              style={[styles.scanDot, { backgroundColor: LABEL_COLORS[scan.result.label] }]}
            />
          </Marker>
        ))}
      </MapView>
      {shownLabels.length > 0 && (
        <View style={styles.overlay}>
          {shownLabels.map((label) => {
            const sample = scans.find((scan) => scan.result.label === label)!.result;
            return (
              <View style={styles.labelItem} key={label}>
                <View
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: 8,
                    backgroundColor: LABEL_COLORS[label],
                    marginRight: 5,
                  }}
                />
                <Text style={styles.labelText}>{displayName(sample)}</Text>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  unavailable: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    padding: space.lg,
    backgroundColor: colors.background,
  },
  unavailableTitle: {
    fontSize: font.title,
    fontWeight: 'bold',
    color: colors.text,
  },
  unavailableText: {
    fontSize: font.body,
    lineHeight: 27,
    color: colors.textMuted,
    textAlign: 'center',
  },
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  scanDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: 'white',
  },
  overlay: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 5,
    padding: 10,
  },
  labelItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  labelText: {
    fontSize: 16,
    color: 'black',
  },
});
