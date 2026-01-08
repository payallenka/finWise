import React from 'react';
import { View, Text } from 'react-native';

interface SimpleChartProps {
	data: any; // Replace 'any' with a more specific type if known
	title?: string;
	height?: number;
}

const SimpleChart: React.FC<SimpleChartProps> = ({ data, title, height }) => {
	return (
		<View style={{ padding: 16, alignItems: 'center', height }}>
			<Text style={{ fontWeight: 'bold', marginBottom: 8 }}>{title || 'Simple Chart'}</Text>
			<Text>Chart data: {JSON.stringify(data)}</Text>
		</View>
	);
};

export { SimpleChart };
