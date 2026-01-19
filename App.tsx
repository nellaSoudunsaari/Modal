import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [ modalVisible, setModalVisible ] = useState(false)
  return (
    <View style={styles.container}>
      <Modal
        visible={modalVisible}
        transparent={true}
        onRequestClose={() => setModalVisible(!modalVisible)}
      >
        <View style={styles.modalMsg}>
          <Text style={styles.navTxt}>This is a modal.</Text>
          <Pressable
            onPress={() => setModalVisible(!modalVisible)}
          >
            <Text>Hide modal!</Text>
          </Pressable>
        </View>
        
      </Modal>
      <Pressable
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.navTxt}>Show modal!</Text>
      </Pressable>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalMsg: {
    margin: 24,
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#86f0f7'
  },
  navTxt:{
    fontWeight: 'bold'
  },
});
