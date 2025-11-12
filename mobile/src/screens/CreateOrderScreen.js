import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import api from '../config/api';

export default function CreateOrderScreen({ navigation }) {
  const [orderType, setOrderType] = useState('BUY'); // BUY or SELL
  const [amountUsdt, setAmountUsdt] = useState('');
  const [rate, setRate] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const calculateCash = () => {
    if (amountUsdt && rate) {
      return (parseFloat(amountUsdt) * parseFloat(rate)).toFixed(2);
    }
    return '0.00';
  };

  const handleCreateOrder = async () => {
    if (!amountUsdt || !rate) {
      Alert.alert('Error', 'Please fill in USDT amount and rate');
      return;
    }

    if (parseFloat(amountUsdt) <= 0 || parseFloat(rate) <= 0) {
      Alert.alert('Error', 'Amount and rate must be greater than 0');
      return;
    }

    setLoading(true);
    try {
      const amountCash = calculateCash();
      const response = await api.post('/orders', {
        orderType,
        amountUsdt: parseFloat(amountUsdt),
        amountCash: parseFloat(amountCash),
        rate: parseFloat(rate),
        location: location.trim() || null,
        notes: notes.trim() || null,
      });

      Alert.alert('Success', 'Order created successfully!', [
        {
          text: 'OK',
          onPress: () => {
            setAmountUsdt('');
            setRate('');
            setLocation('');
            setNotes('');
            navigation.navigate('My Orders');
          },
        },
      ]);
    } catch (error) {
      Alert.alert('Error', error.response?.data?.error || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Create New Order</Text>
          <Text style={styles.subtitle}>Set your exchange preferences</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Order Type</Text>
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[styles.toggleButton, orderType === 'BUY' && styles.toggleButtonActive]}
              onPress={() => setOrderType('BUY')}
              disabled={loading}
            >
              <Text style={[styles.toggleText, orderType === 'BUY' && styles.toggleTextActive]}>
                I want to BUY USDT
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleButton, orderType === 'SELL' && styles.toggleButtonActive]}
              onPress={() => setOrderType('SELL')}
              disabled={loading}
            >
              <Text style={[styles.toggleText, orderType === 'SELL' && styles.toggleTextActive]}>
                I want to SELL USDT
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>USDT Amount *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter amount in USDT"
            value={amountUsdt}
            onChangeText={setAmountUsdt}
            keyboardType="decimal-pad"
            editable={!loading}
          />

          <Text style={styles.label}>Rate (USD per USDT) *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter exchange rate"
            value={rate}
            onChangeText={setRate}
            keyboardType="decimal-pad"
            editable={!loading}
          />

          <View style={styles.calculationBox}>
            <Text style={styles.calculationLabel}>Total Cash Amount:</Text>
            <Text style={styles.calculationValue}>${calculateCash()}</Text>
          </View>

          <Text style={styles.label}>Meeting Location (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Downtown Starbucks, Main Street"
            value={location}
            onChangeText={setLocation}
            editable={!loading}
          />

          <Text style={styles.label}>Additional Notes (Optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Any additional information..."
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
            editable={!loading}
          />

          <TouchableOpacity
            style={[styles.createButton, loading && styles.createButtonDisabled]}
            onPress={handleCreateOrder}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.createButtonText}>Create Order</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    marginTop: 12,
  },
  toggleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#4F46E5',
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  toggleTextActive: {
    color: '#fff',
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 8,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  calculationBox: {
    backgroundColor: '#EEF2FF',
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 16,
  },
  calculationLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4F46E5',
  },
  calculationValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4F46E5',
  },
  createButton: {
    backgroundColor: '#10B981',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  createButtonDisabled: {
    opacity: 0.6,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

