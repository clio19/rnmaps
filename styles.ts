import { StyleSheet, Text, View } from 'react-native';
import { Callout } from 'react-native-maps';

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
    callout: {
      padding: 12,
    },
    title: {
      fontWeight: "bold",
      fontSize: 18
    },
    address: {
      fontSize: 14
    },
    button: {
      flex: 1,
      height: 56,
      backgroundColor: "#000",
      position: "absolute",
      bottom: 24,
      left: 24,
      right: 24,
      borderRadius: 7,
      justifyContent: "center",
      alignItems: "center"
    },
    buttonTitle: {
      color: "#FFF",
      fontWeight: "bold",
      fontSize: 16
    },
    map: {
      flex: 1,
      width: '100%',
      }
    });
  