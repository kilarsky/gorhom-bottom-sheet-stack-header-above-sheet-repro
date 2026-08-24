import { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  BottomSheetFlatList,
  BottomSheetModal,
  BottomSheetModalProvider,
} from '@gorhom/bottom-sheet';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const DATA = Array.from({ length: 30 }, (_, i) => `Item ${i + 1}`);

const Stack = createStackNavigator();

export default function App() {
  // The sheet is a sibling of the navigator, not a child of a screen, so it
  // spans the window and its top edge passes the stack header.
  const sheetRef = useRef<BottomSheetModal>(null);

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.fill}>
        <BottomSheetModalProvider>
          <NavigationContainer>
            <Stack.Navigator
              screenOptions={{
                // Semi-transparent and borderless, so the sheet shows through
                // the header when the header paints over it.
                headerStyle: styles.header,
                headerShadowVisible: false,
              }}
            >
              <Stack.Screen name="List content">
                {() => <Screen onOpen={() => sheetRef.current?.present()} />}
              </Stack.Screen>
            </Stack.Navigator>
          </NavigationContainer>

          <BottomSheetModal ref={sheetRef} snapPoints={['90%']}>
            <BottomSheetFlatList
              data={DATA}
              keyExtractor={(item: string) => item}
              renderItem={({ item }: { item: string }) => (
                <View style={styles.item}>
                  <Text style={styles.itemText}>{item}</Text>
                </View>
              )}
              ListHeaderComponent={
                <View style={styles.sheetHeader}>
                  <Text style={styles.sheetTitle}>List content</Text>
                  <Pressable
                    onPress={() => sheetRef.current?.dismiss()}
                    style={styles.button}
                  >
                    <Text style={styles.buttonText}>Close</Text>
                  </Pressable>
                </View>
              }
            />
          </BottomSheetModal>
        </BottomSheetModalProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

function Screen({ onOpen }: { onOpen: () => void }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.body}>
        The sheet snaps to 90% of the window, so it covers the area the stack
        header occupies.
      </Text>
      <Text style={styles.expected}>
        Expected: the sheet covers the header, the way it covers the screen
        content.
      </Text>

      <Pressable onPress={onOpen} style={styles.button}>
        <Text style={styles.buttonText}>Open sheet</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  header: {
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
  },
  screen: {
    flex: 1,
    padding: 20,
    gap: 12,
    backgroundColor: '#e9eef5',
  },
  body: {
    fontSize: 15,
    lineHeight: 21,
  },
  expected: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
  },
  button: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
    backgroundColor: '#1f6feb',
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  sheetHeader: {
    padding: 20,
    gap: 12,
  },
  sheetTitle: {
    fontSize: 17,
    fontWeight: '600',
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#d0d7de',
  },
  itemText: {
    fontSize: 15,
  },
});
