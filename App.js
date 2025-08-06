import React, { useState, useRef } from "react";

import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Button } from "react-native";

import { TextInputMask } from "react-native-masked-text";

export default function App() {
  const [cell, setCell] = useState("");
  const [cpf, setCpf] = useState("");
  const cpfRef = useRef();

  function showCpf() {
    const unmask = cpfRef?.current.getRawValue();
    const cpfIsValid = cpfRef?.current.isValid();

    alert(cpfIsValid);
  }

  return (
    <View style={styles.container}>
      <TextInputMask
        style={styles.input}
        type={"cel-phone"}
        options={{
          maskType: "BRL",
          withDDD: true,
          dddMask: "(99) ",
        }}
        value={cell}
        onChangeText={(value) => setCell(value)}
      />

      <Text style={{ fontSize: 25, marginTop: 30 }}>CPF</Text>

      <TextInputMask
        style={styles.input}
        type={"cpf"}
        value={cpf}
        onChangeText={(value) => setCpf(value)}
        ref={cpfRef}
      />

      <Button title="Mostrar CPF" onPress={showCpf} />

      {/* <TextInput
        placeholder="(99) 99999-9999"
        style={styles.input}
        keyboardType="numeric"
      /> */}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    width: "90%",
    height: 40,
    backgroundColor: "#DDD",
    borderRadius: 5,
    fontSize: 20,
    padding: 5,
  },
});
