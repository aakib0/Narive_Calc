// import { View, Text } from 'react-native'
// import React from 'react'

// const App = () => {
//   return (
//     <View>
//       <Text>its working chandan bhaiya</Text>
//     </View>
//   )
// }

// export default App;

// cd android  ./gradlew clean 
// npx react-native run-android


import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";

const BUTTONS = [
  ["C", "x", "/", "*"],
  ["7", "8", "9", "-"],
  ["4", "5", "6", "+"],
  ["1", "2", "3", "="],
  ["0", ".", "", ""], 
];

const { width } = Dimensions.get("window");
const BUTTON_WIDTH = width / 4 - 12;

const App = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handlePress = (value) => {
    if (value === "C") {
      setInput("");
      setResult("");
    } else if (value === "x") {
      setInput((prev) => prev.slice(0, -1));
    } else if (value === "=") {
      try {
        setResult(eval(input).toString());
      } catch (err) {
        setResult("Error");
      }
    } else {
      setInput((prev) => prev + value);
    }
  };

  const renderButton = (btn) => {
    if (!btn) return <View style={[styles.button, { backgroundColor: "transparent" }]} />;
    let style = [styles.button];
    let textStyle = [styles.buttonText];

    if ("/*-+=".includes(btn)) {
      style.push(styles.operatorButton);
      textStyle.push(styles.operatorText);
    } else if (btn === "C" || btn === "x") {
      style.push(styles.specialButton);
      textStyle.push(styles.specialText);
    }

    return (
      <TouchableOpacity
        key={btn}
        style={style}
        onPress={() => handlePress(btn)}
      >
        <Text style={textStyle}>{btn}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Calculator</Text>

      <View style={styles.display}>
        <Text style={styles.result}>{result}</Text>
        <Text style={styles.input}>{input || "0"}</Text>
      </View>

      <View style={styles.buttonContainer}>
        {BUTTONS.map((row, i) => (
          <View key={i} style={styles.row}>
            {row.map(renderButton)}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 16,
    justifyContent: "flex-start",
  },
  heading: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
  },
  display: {
    backgroundColor: "#1E1E1E",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    alignItems: "flex-end",
  },
  input: {
    color: "#fff",
    fontSize: 28,
  },
  result: {
    color: "#00E676",
    fontSize: 32,
    marginBottom: 8,
  },
  buttonContainer: {
    flexDirection: "column",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  button: {
    width: BUTTON_WIDTH,
    height: BUTTON_WIDTH,
    backgroundColor: "#333",
    borderRadius: BUTTON_WIDTH / 2,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 24,
    color: "#fff",
  },
  operatorButton: {
    backgroundColor: "#FF9500",
  },
  operatorText: {
    color: "#fff",
    fontWeight: "bold",
  },
  specialButton: {
    backgroundColor: "#E53935",
  },
  specialText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default App;
