import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';

export default function App() {
  const [age, setAge] = useState<string>("")
  let ageNum: number = 0
  let lower: number = 0
  let upper: number = 0
  if (Number(age)) {
    ageNum = Number(age)
    lower = (220-ageNum) * 0.65
    upper = (220-ageNum) * 0.85
  }
  

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Heart Rate Limits Calculator</Text>
      <Text>Enter your age:</Text>
      <TextInput
        placeholder='Enter age'
        keyboardType='number-pad'
        value={age}
        onChangeText={setAge}
        style={styles.agebox}
      />
      <Text>Lower limit: {lower.toFixed(2)} bpm</Text>
      <Text>Upper limit: {upper.toFixed(2)} bpm</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
    marginLeft: 12,
    marginRight: 12,
    backgroundColor: '#fff',
    alignItems: 'flex-start',
    justifyContent: 'flex-start' ,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  agebox: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 5,
    paddingBottom: 10,
    fontSize: 16,
    marginTop: 8,
    marginBottom: 16,
    width: 100,
  },
});
