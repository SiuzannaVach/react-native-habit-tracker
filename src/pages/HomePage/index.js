import React, { useState } from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';
import HabitCard from './HabitCard';

const HomePage = () => {
  const [steps, setSteps] = useState(8450);
  const [water, setWater] = useState(6);
  const [reading, setReading] = useState(35);
  const [workout, setWorkout] = useState(45);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.date}>Сегодня • Ежедневная статистика</Text>
        <Text style={styles.heading}>Мои привычки ✨</Text>
      </View>

      <HabitCard
        icon="🚶‍♀️"
        title="Шаги"
        value={steps}
        unit="шагов"
        onAdd={() => setSteps(prev => prev + 500)}
      />

      <HabitCard
        icon="💧"
        title="Вода"
        value={water}
        unit="стак."
        onAdd={() => setWater(prev => prev + 1)}
      />

      <HabitCard
        icon="📖"
        title="Чтение"
        value={reading}
        unit="мин"
        onAdd={() => setReading(prev => prev + 10)}
      />

      <HabitCard
        icon="🧘‍♀️"
        title="Активность"
        value={workout}
        unit="мин"
        onAdd={() => setWorkout(prev => prev + 15)}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff5f8',
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  date: {
    fontSize: 13,
    fontWeight: '600',
    color: '#d6336c',
    marginBottom: 4,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#2c2c32',
  },
});

export default HomePage;
