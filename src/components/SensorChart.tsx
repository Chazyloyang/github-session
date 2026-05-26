import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { Colors, BorderRadius, Spacing, FontSize } from '../theme/colors';

interface SensorChartProps {
  title: string;
  data: number[];
  color: string;
  suffix?: string;
  currentValue: number;
}

const screenWidth = Dimensions.get('window').width;

export const SensorChart: React.FC<SensorChartProps> = ({
  title,
  data,
  color,
  suffix = '',
  currentValue,
}) => {
  const chartData = data.map((value, index) => ({
    value,
    label: index % 6 === 0 ? `${index}h` : '',
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={[styles.currentValue, { color }]}>
          {currentValue}{suffix}
        </Text>
      </View>
      <View style={styles.chartWrapper}>
        <LineChart
          data={chartData}
          height={120}
          width={screenWidth - 100}
          color={color}
          thickness={2}
          hideDataPoints={data.length > 12}
          dataPointsColor={color}
          startFillColor={color}
          endFillColor={color}
          startOpacity={0.2}
          endOpacity={0.01}
          areaChart
          curved
          yAxisColor={Colors.borderLight}
          xAxisColor={Colors.borderLight}
          yAxisTextStyle={{ color: Colors.textSecondary, fontSize: 10 }}
          xAxisLabelTextStyle={{ color: Colors.textSecondary, fontSize: 10 }}
          hideRules={false}
          rulesColor={Colors.borderLight}
          noOfSections={4}
          spacing={Math.max((screenWidth - 120) / Math.max(data.length, 1), 15)}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
  },
  currentValue: {
    fontSize: FontSize.xl,
    fontWeight: '700',
  },
  chartWrapper: {
    alignItems: 'center',
    overflow: 'hidden',
  },
});
