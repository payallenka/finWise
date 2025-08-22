/**
 * Simple Chart Component - Fallback for Victory Charts
 * Provides a simple pie chart visualization when Victory charts fail
 */

import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { theme } from '../styles/theme';

const { width: screenWidth } = Dimensions.get('window');

interface SimpleChartData {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

interface SimpleChartProps {
  data: SimpleChartData[];
  title: string;
  height?: number;
}

export const SimpleChart: React.FC<SimpleChartProps> = ({ 
  data, 
  title, 
  height = 200 
}) => {
  if (!data || data.length === 0) {
    return (
      <View style={[styles.container, { height }]}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No data available</Text>
        </View>
      </View>
    );
  }

  // Calculate total for percentage validation
  const total = data.reduce((sum, item) => sum + item.amount, 0);

  return (
    <View style={[styles.container, { height: height + 100 }]}>
      <Text style={styles.title}>{title}</Text>
      
      {/* Horizontal Bar Chart */}
      <View style={styles.chartContainer}>
        {data.slice(0, 5).map((item, index) => {
          const percentage = total > 0 ? (item.amount / total) * 100 : 0;
          
          return (
            <View key={index} style={styles.barContainer}>
              <View style={styles.barLabelContainer}>
                <View style={[styles.colorDot, { backgroundColor: item.color }]} />
                <Text style={styles.barLabel} numberOfLines={1}>
                  {item.category}
                </Text>
              </View>
              <View style={styles.barBackground}>
                <View 
                  style={[
                    styles.bar, 
                    { 
                      backgroundColor: item.color, 
                      width: `${Math.min(percentage, 100)}%` 
                    }
                  ]} 
                />
              </View>
              <View style={styles.barValueContainer}>
                <Text style={styles.barValue}>
                  {percentage.toFixed(1)}%
                </Text>
                <Text style={styles.barAmount}>
                  ₹{item.amount.toFixed(0)}
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* Legend */}
      <View style={styles.legendContainer}>
        {data.slice(0, 3).map((item, index) => (
          <View key={index} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: item.color }]} />
            <Text style={styles.legendText}>
              {item.category}: ₹{item.amount.toFixed(0)}
            </Text>
          </View>
        ))}
        {data.length > 3 && (
          <Text style={styles.moreText}>
            +{data.length - 3} more categories
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: theme.colors.disabled,
    fontSize: 16,
  },
  chartContainer: {
    marginBottom: 16,
  },
  barContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    height: 32,
  },
  barLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 100,
    marginRight: 12,
  },
  colorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  barLabel: {
    fontSize: 13,
    color: theme.colors.text,
    flex: 1,
    fontWeight: '500',
  },
  barBackground: {
    flex: 1,
    height: 24,
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 12,
  },
  bar: {
    height: '100%',
    borderRadius: 12,
    minWidth: 8,
  },
  barValueContainer: {
    alignItems: 'flex-end',
    minWidth: 80,
  },
  barValue: {
    fontSize: 12,
    color: theme.colors.text,
    fontWeight: 'bold',
  },
  barAmount: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  legendContainer: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  moreText: {
    fontSize: 12,
    color: theme.colors.disabled,
    fontStyle: 'italic',
    marginTop: 4,
  },
});
