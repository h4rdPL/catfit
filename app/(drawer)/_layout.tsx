import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Diet, HomeScreen, Prediction, Training } from '../(tabs)';

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props: any) {
  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.profileContainer}>
        <Image
          source={require('../../assets/icons/profile.png')} 
          style={styles.profileImage}
        />
        <Text style={styles.profileName}>Anna Nowak</Text>
        <Text style={styles.profileEmail}>anna.nowak@example.com</Text>
<View style={{ 
  flexDirection: 'row', 
  backgroundColor: '#fff',
  marginTop: 5
}}>
  <Image
    source={require('../../assets/icons/fire.png')}
    style={{ marginRight: 5 }}
  />
  <Text style={{ fontSize: 16, fontWeight: '500', color: 'red' }}>
    3 sesje ćwiczeń pod rząd!
  </Text>
</View>
      </View>

      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
}

export default function DrawerLayout() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        drawerType: 'slide',
        swipeEdgeWidth: 100,
      }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{
          drawerIcon: ({ size }) => (
            <Image
              source={require('../../assets/icons/home.png')}
              style={{ width: size, height: size, resizeMode: 'contain' }}
            />
          ),
        }}
      />
      <Drawer.Screen
        name="Diet"
        component={Diet}
        options={{
          drawerIcon: ({ size }) => (
            <Image
              source={require('../../assets/icons/diet.png')}
              style={{ width: size, height: size, resizeMode: 'contain' }}
            />
          ),
        }}
      />
      <Drawer.Screen
        name="Training"
        component={Training}
        options={{
          drawerIcon: ({ size }) => (
            <Image
              source={require('../../assets/icons/training.png')}
              style={{ width: size, height: size, resizeMode: 'contain' }}
            />
          ),
        }}
      />
      <Drawer.Screen
        name="Prediction"
        component={Prediction}
        options={{
          drawerIcon: ({ size }) => (
            <Image
              source={require('../../assets/icons/prediction.png')}
              style={{ width: size, height: size, resizeMode: 'contain' }}
            />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  profileContainer: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f4f4f4',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 40,
    marginBottom: 12,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#666',
  },
});