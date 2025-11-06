import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';

const buttonLayout = [
  ['1', '2', '3', '/'],
  ['4', '5', '6', '-'],
  ['7', '8', '9', 'X'],
  ['.', '0', '+', '÷'],
];

const operators = ['/', '-', 'X', '÷', '+'];

export default function App() {
  const [displayValue, setDisplayValue] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [isNewNumber, setIsNewNumber] = useState(true);

  const handleNumberInput = (num) => {
    if (isNewNumber) {
      setDisplayValue(num);
      setIsNewNumber(false);
    } else {
      setDisplayValue(displayValue === '0' ? num : displayValue + num);
    }
  };

  const handleDecimalInput = () => {
    if (!displayValue.includes('.')) {
      setDisplayValue(displayValue + '.');
      setIsNewNumber(false);
    }
  };

  const handleOperatorInput = (op) => {
    // Lấy giá trị hiện tại trên màn hình
    const currentValue = parseFloat(displayValue);
    
    // Nếu chưa có giá trị trước đó, gán giá trị hiện tại làm giá trị trước đó
    if (previousValue === null) {
      setPreviousValue(currentValue);
    } 
    // Nếu đã có phép tính đang chờ, thực hiện nó
    else if (operator) {
      const result = calculate(previousValue, currentValue, operator);
      setDisplayValue(String(result));
      setPreviousValue(result);
    }
    
    setOperator(op);
    setIsNewNumber(true);
  };
  
  const handleClear = () => {
    setDisplayValue('0');
    setPreviousValue(null);
    setOperator(null);
    setIsNewNumber(true);
  };

  const calculate = (val1, val2, op) => {
    switch (op) {
      case '+': return val1 + val2;
      case '-': return val1 - val2;
      case 'X': return val1 * val2;
      case '/':
      case '÷': return val2 === 0 ? 'Error' : val1 / val2;
      default: return val2;
    }
  };

  const handleCalculate = () => {
    if (previousValue === null || operator === null) {
      return;
    }
    const currentValue = parseFloat(displayValue);
    const result = calculate(previousValue, currentValue, operator);
    setDisplayValue(String(result));
    setPreviousValue(null);
    setOperator(null);
    setIsNewNumber(true);
  };

  const handleButtonPress = (label) => {
    if (!isNaN(label) || label === '.') {
      label === '.' ? handleDecimalInput() : handleNumberInput(label);
    } else if (operators.includes(label)) {
      handleOperatorInput(label);
    } else if (label === 'Answer') {
      handleCalculate();
    } else if (label === 'Delete') {
      handleClear();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.header}>
        <Text style={styles.headerText}>Calculator</Text>
      </View>

      {/* --- THAY ĐỔI 1: Màn hình hiển thị có thêm dòng lịch sử --- */}
      <View style={styles.displayContainer}>
        <Text style={styles.historyText}>
          {previousValue !== null && operator ? `${previousValue} ${operator}` : ''}
        </Text>
        <Text style={styles.displayText}>{displayValue}</Text>
      </View>

      <View style={styles.buttonsArea}>
        {/* --- THAY ĐỔI 2: Thêm style để tạo khoảng cách cho nút --- */}
        <View style={styles.topButtonsContainer}>
          <TouchableOpacity
            style={[styles.button, styles.deleteAnswerButton, { marginRight: 10 }]} // Thêm margin phải
            onPress={() => handleButtonPress('Delete')}
          >
            <Text style={styles.buttonText}>Delete</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.deleteAnswerButton, { marginLeft: 10 }]} // Thêm margin trái
            onPress={() => handleButtonPress('Answer')}
          >
            <Text style={styles.buttonText}>Answer</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.gridContainer}>
          {buttonLayout.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.row}>
              {row.map((buttonLabel) => (
                <TouchableOpacity
                  key={buttonLabel}
                  style={[
                    styles.button,
                    operators.includes(buttonLabel)
                      ? styles.operatorButton
                      : styles.numberButton,
                  ]}
                  onPress={() => handleButtonPress(buttonLabel)}
                >
                  <Text style={styles.buttonText}>{buttonLabel}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

// StyleSheet được cập nhật
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#63cac3',
    paddingVertical: 15,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
  displayContainer: {
    flex: 0.5,
    backgroundColor: '#fff',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  // Style MỚI cho dòng lịch sử phép tính
  historyText: {
    fontSize: 24,
    color: '#7f8c8d', // Màu xám mờ
  },
  displayText: {
    fontSize: 60,
    color: '#333',
  },
  buttonsArea: {
    flex: 1,
    backgroundColor: 'white',
    padding: 1,
  },
  topButtonsContainer: {
    flexDirection: 'row',
    height: 80,
    marginBottom: 20,
  },
  gridContainer: {
    flex: 1,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    marginBottom: 2,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 2,
  },
  buttonText: {
    fontSize: 30,
    color: 'white',
    fontWeight: 'bold',
  },
  deleteAnswerButton: {
    flex: 4, // Chiếm 4 phần không gian
    backgroundColor: '#49a8e1',
  },
  // Style MỚI cho khoảng trống
  spacer: {
    flex: 1, // Chiếm 1 phần không gian
  },
  // Style MỚI cho các nút trong lưới 4x4
  gridButton: {
    flex: 1,
    marginRight: 2,
  },
  numberButton: {
    backgroundColor: '#357dad',
  },
  operatorButton: {
    backgroundColor: '#63cac3',
  },
});