import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Linking,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import api from '../config/api';

export default function OrderDetailsScreen({ route }) {
  const { orderId } = route.params;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrderDetails();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      const response = await api.get(`/orders/${orderId}`);
      setOrder(response.data.order);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch order details');
    } finally {
      setLoading(false);
    }
  };

  const handleCall = (phone) => {
    Linking.openURL(`tel:${phone}`);
  };

  const handleEmail = (email) => {
    Linking.openURL(`mailto:${email}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING':
        return '#F59E0B';
      case 'ACCEPTED':
        return '#3B82F6';
      case 'IN_PROGRESS':
        return '#8B5CF6';
      case 'COMPLETED':
        return '#10B981';
      case 'CANCELLED':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Order not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.badge, order.order_type === 'BUY' ? styles.buyBadge : styles.sellBadge]}>
          <Text style={styles.badgeText}>{order.order_type} ORDER</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '20' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
            {order.status}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Details</Text>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>USDT Amount:</Text>
          <Text style={styles.detailValue}>{order.amount_usdt} USDT</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Cash Amount:</Text>
          <Text style={styles.detailValue}>${order.amount_cash}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Exchange Rate:</Text>
          <Text style={styles.detailValue}>${order.rate}/USDT</Text>
        </View>
        {order.location && (
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Location:</Text>
            <Text style={styles.detailValue}>{order.location}</Text>
          </View>
        )}
        {order.notes && (
          <View style={styles.notesContainer}>
            <Text style={styles.detailLabel}>Notes:</Text>
            <Text style={styles.notesText}>{order.notes}</Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <View style={styles.contactCard}>
          <View style={styles.contactHeader}>
            <Icon name="person-circle" size={48} color="#4F46E5" />
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{order.user_name}</Text>
              <Text style={styles.contactEmail}>{order.user_email}</Text>
            </View>
          </View>
          
          <View style={styles.contactActions}>
            <TouchableOpacity
              style={styles.contactButton}
              onPress={() => handleCall(order.user_phone)}
            >
              <Icon name="call" size={20} color="#fff" />
              <Text style={styles.contactButtonText}>Call</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.contactButton, styles.emailButton]}
              onPress={() => handleEmail(order.user_email)}
            >
              <Icon name="mail" size={20} color="#fff" />
              <Text style={styles.contactButtonText}>Email</Text>
            </TouchableOpacity>
          </View>

          {order.wallet_address && (
            <View style={styles.walletContainer}>
              <Text style={styles.walletLabel}>USDT Wallet Address:</Text>
              <Text style={styles.walletAddress}>{order.wallet_address}</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Timeline</Text>
        <View style={styles.timelineItem}>
          <Icon name="time-outline" size={20} color="#6B7280" />
          <View style={styles.timelineContent}>
            <Text style={styles.timelineLabel}>Created:</Text>
            <Text style={styles.timelineValue}>
              {new Date(order.created_at).toLocaleString()}
            </Text>
          </View>
        </View>
        {order.updated_at !== order.created_at && (
          <View style={styles.timelineItem}>
            <Icon name="sync-outline" size={20} color="#6B7280" />
            <View style={styles.timelineContent}>
              <Text style={styles.timelineLabel}>Last Updated:</Text>
              <Text style={styles.timelineValue}>
                {new Date(order.updated_at).toLocaleString()}
              </Text>
            </View>
          </View>
        )}
      </View>

      <View style={styles.infoBox}>
        <Icon name="information-circle" size={24} color="#4F46E5" />
        <Text style={styles.infoText}>
          Please ensure to verify all transaction details before completing the exchange. 
          Always meet in a safe, public location.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#EF4444',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  badge: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  buyBadge: {
    backgroundColor: '#DBEAFE',
  },
  sellBadge: {
    backgroundColor: '#FEE2E2',
  },
  badgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E40AF',
  },
  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 12,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  detailLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  notesContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  notesText: {
    fontSize: 14,
    color: '#374151',
    marginTop: 8,
    lineHeight: 20,
  },
  contactCard: {
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  contactInfo: {
    marginLeft: 12,
    flex: 1,
  },
  contactName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  contactEmail: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  contactActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#10B981',
    paddingVertical: 12,
    borderRadius: 8,
  },
  emailButton: {
    backgroundColor: '#4F46E5',
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  walletContainer: {
    padding: 12,
    backgroundColor: '#EEF2FF',
    borderRadius: 8,
  },
  walletLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4F46E5',
    marginBottom: 4,
  },
  walletAddress: {
    fontSize: 12,
    color: '#1E40AF',
    fontFamily: 'monospace',
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  timelineContent: {
    marginLeft: 12,
    flex: 1,
  },
  timelineLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  timelineValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginTop: 2,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#EEF2FF',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'flex-start',
  },
  infoText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: '#4F46E5',
    lineHeight: 20,
  },
});

