import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';

export function HomeScreen() {
  return (
    <>
      <ThemedText >
        Strona główna
      </ThemedText>
    </>
  );
}

export function Diet() {
  return (
    <>
      <ThemedText >
        Diety
      </ThemedText>
    </>
  );
}

export function Training() {
  return (
    <>
      <ThemedText >
        Treningi
      </ThemedText>
    </>
  );
}

export function Prediction() {
  return (
    <>
      <ThemedText >
        Predykcje
      </ThemedText>
    </>
  );
}

export function Settings() {
  return (
    <>
      <ThemedText >
        Ustawienia
      </ThemedText>
    </>
  );
}
const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
