import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import SelectEspecialidad from './js/opciones'
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  Alert,
  ScrollView,
} from 'react-native';

export default function App() {
  const [nombre, setNombre] = useState('');
  const [numero, setNumero] = useState('');

  const validarNombre = () => nombre.trim().length > 0;

  const validarNumero = () => numero.trim().length > 0;

  const puedeGuardar = () => validarNombre() && validarNumero();

  const onGuardar = () => {
    if (!validarNombre() && !validarNumero()) {
      Alert.alert('Error', 'Este campo no puede estar vacio.');
      return;
    }

    const registro = {
      nombre: nombre.trim(),
      numero: numero.trim(),
    };

    console.log('Guardado:', registro);
    Alert.alert('Guardado', 'Cita registrada correctamente.');
    setNombre('');
    setNumero('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Registro de Citas</Text>

      <Text style={styles.label}>Nombre</Text>
      <TextInput
        style={[styles.input, !validarNombre() && styles.inputError]}
        placeholder="Ingrese su nombre"
        value={nombre}
        onChangeText={setNombre}
        returnKeyType="done"
      />

      <Text style={styles.label}>Número</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingrese número"
        value={numero}
        onChangeText={text => setNumero(text.replace(/[^0-9]/g, ''))}
        keyboardType="numeric"
        returnKeyType="done"
      />

      <SelectEspecialidad/>

      <Pressable
        style={[styles.saveButton, !puedeGuardar() && styles.saveButtonDisabled]}
        onPress={onGuardar}
        disabled={!puedeGuardar()}
      >
        <Text style={styles.saveButtonText}>Guardar</Text>
      </Pressable>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
  },
  inputError: {
    borderColor: '#d9534f',
  },
  saveButton: {
    marginTop: 20,
    backgroundColor: '#28a745',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: '#9fd7a6',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  OpicionMultiple:{
    marginTop: 30,
    marginBottom: 30
  }
});
