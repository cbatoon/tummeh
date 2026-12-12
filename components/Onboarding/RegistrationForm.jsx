import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

function RegistrationForm({
  error,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
  autoCapitalize,
  autoCorrect,
}) {
  return (
    <View style={styles.field}>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        placeholderTextColor="#A8A8A8"
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={autoCorrect}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: 24,
  },
  input: {
    fontSize: 18,
    color: '#1A1A1A',
    paddingVertical: 10,
    borderBottomWidth: 1.5,
    borderBottomColor: '#1A1A1A',
  },
  inputError: {
    borderBottomColor: '#C0392B',
  },
  error: {
    color: '#C0392B',
    fontSize: 13,
    marginTop: 6,
  },
});

export default RegistrationForm;