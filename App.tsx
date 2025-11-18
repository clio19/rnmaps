import { StatusBar } from 'expo-status-bar';
import { Alert, Linking, Platform, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import * as Location from 'expo-location';
import type { LocationObject } from 'expo-location';
import { useEffect, useState, useRef } from 'react';
import  Map, { Marker , Callout } from 'react-native-maps';


export default function App() {
  const [location , setLocation] = useState<LocationObject | null>(null);
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const mapRef = useRef<Map>(null);


  const coordinate = {
    latitude: 39.846632, 
    longitude: -7.508167
  }

  async function handleOpenDeviceMap() {
      const  scheme = Platform.select( {
          ios: "maps://0,0?q=",
          android: "geo:0,0?q="
      })

      const {latitude, longitude} = coordinate
      const latLgn = `${latitude}, ${longitude}`
      const label ="Loja do H";

      const url = Platform.select({
          ios:  `${scheme}${label}@${latLgn}`,
          android: `${scheme}${latLgn}(${label})`
      })

      if (!url) {
        return Alert.alert(" Nao foi possivel abrir o mapa");
      }

      const canOpen = await Linking.canOpenURL(url);

      if (!canOpen) {
        return Alert.alert(" Nao foi possivel abrir o mapa");
      }

      Linking.openURL(url);
  }

  async function requestLocationPermissions() {
    try {
      const { granted, status } = await Location.requestForegroundPermissionsAsync();
      console.log('Location permission status:', status, 'granted:', granted);
      setPermissionGranted(granted);

      if (!granted) {
        setErrorMsg('Location permission not granted');
        return;
      }

      // const currentPosition = await Location.getCurrentPositionAsync({});
      const currentPosition = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Highest
      });
      console.log('Location object: ', currentPosition);
      setLocation(currentPosition)
    } catch (error: any) {
      console.error('Error requesting location permissions:', error);
      setErrorMsg(error?.message ?? 'Unknown error requesting location');
    }
  }

  useEffect(() => {
    requestLocationPermissions();
  }, [])

  useEffect(() => {
    Location.watchPositionAsync({
      accuracy: Location.LocationAccuracy.Highest,
      timeInterval: 1000,
      distanceInterval: 1
    }, (response) => {
      console.log(" NOAVA LOCALIZ - " , response);
      setLocation(response);
      mapRef.current?.animateCamera({
        pitch: 70,
        center: response.coords
      })      
    }
  );
  }, [])


  
  return (
    <View style={styles.container}>
        <Text>

          {errorMsg
            ? `Erro ao obter alocalização: ${errorMsg}`
            : permissionGranted === false
              ? 'Permissão de localização negada'
              : 'Solicitando localização...'}
        </Text>  
      {
        location &&  
        <><Map style={styles.map}
          ref={mapRef}
          initialRegion={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.005,
            longitudeDelta: 0.005
          }}
        >

          <Marker
            coordinate={{
              latitude: location.coords.latitude,
              longitude: location.coords.longitude
            }}
          >
            <Callout style={styles.callout}>
              <View>
                <Text style={styles.title}> Loja da esquina </Text>
                <Text style={styles.address}>Av da frente n 23 </Text>
              </View>
            </Callout>
          </Marker>
        </Map><TouchableOpacity
          style={styles.button}
          activeOpacity={0.9}
          onPress={handleOpenDeviceMap}
        >
            <Text style={styles.buttonTitle}> Como chegar</Text>
          </TouchableOpacity></> 
      }
    </View>
  );
}

