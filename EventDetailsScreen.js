import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Bigger poster area showing the whole uncropped image */}
      <View style={styles.posterStage}>
        <Image
          source={{ uri: event.image }}
          style={styles.heroImage}
        />
      </View>

      {/* Smaller, more compact card */}
      <View
        style={[
          styles.card,
          { borderTopColor: event.accentColor }
        ]}
      >
        <Text
          style={[
            styles.title,
            { color: event.accentColor }
          ]}
        >
          {event.name}
        </Text>

        <View style={styles.infoRow}>
          <Ionicons
            name="calendar-outline"
            size={18}
            color="#94a3b8"
            style={styles.icon}
          />
          <Text style={styles.infoText}>
            {event.date}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons
            name="location-outline"
            size={18}
            color="#94a3b8"
            style={styles.icon}
          />
          <Text style={styles.infoText}>
            {event.venue}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons
            name="pricetag-outline"
            size={18}
            color="#94a3b8"
            style={styles.icon}
          />
          <Text style={styles.infoText}>
            {event.price} per ticket
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: event.accentColor }
          ]}
          onPress={() =>
            navigation.navigate('BuyTicket', { event })
          }
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            Proceed to Buy Ticket
          </Text>
          <Ionicons
            name="ticket-outline"
            size={20}
            color="#fff"
            style={styles.buttonIcon}
          />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a'
  },
  scrollContent: {
    flexGrow: 1
  },
  // Taller stage = bigger whole picture without cropping
  posterStage: {
    flex: 1,
    minHeight: 370,
    width: '100%',
    paddingHorizontal: 10,
    paddingTop: 6,
    paddingBottom: 8,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    alignItems: 'center'
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain'
  },
  // Compact card that takes less vertical space
  card: {
    backgroundColor: '#1e293b',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 18,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderTopWidth: 6,
    borderWidth: 1,
    borderColor: '#334155',
    marginHorizontal: 12,
    marginTop: 4,
    marginBottom: 10
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 10
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 7
  },
  icon: {
    marginRight: 10
  },
  infoText: {
    fontSize: 15,
    color: '#e2e8f0'
  },
  button: {
    flexDirection: 'row',
    marginTop: 14,
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8
  },
  buttonIcon: {
    marginLeft: 4
  }
});