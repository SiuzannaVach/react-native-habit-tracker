import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

type HabitCardProps = {
  icon: string;
  title: string;
  value: number;
  unit: string;
  onAdd: () => void;
};

const HabitCard = ({ icon, title, value, unit, onAdd }: HabitCardProps) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onAdd} activeOpacity={0.8}>
      <View style={styles.left}>
        <Text style={styles.icon}>{icon}</Text>
        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>Нажми, чтобы добавить</Text>
        </View>
      </View>
      <Text style={styles.value}>
        {value} <Text style={styles.unit}>{unit}</Text>
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f3d1dc',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    fontSize: 28,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2c2c32',
  },
  subtitle: {
    fontSize: 12,
    color: '#8e8e93',
    marginTop: 2,
  },
  value: {
    fontSize: 18,
    fontWeight: '800',
    color: '#d6336c',
  },
  unit: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6e6e73',
  },
});

export default HabitCard;
