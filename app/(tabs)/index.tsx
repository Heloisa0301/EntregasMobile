import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from "react";

function Num({ numero, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.botao, styles.num]}
      onPress={() => onPress(numero)}
    >
      <Text style={styles.texto}>{numero}</Text>
    </TouchableOpacity>
  );
}

function Op({ operador, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.botao, styles.operador]}
      onPress={() => onPress(operador)}
    >
      <Text style={styles.texto}>{operador}</Text>
    </TouchableOpacity>
  );
}

function Zero({ zero, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.zero, styles.num]}
      onPress={() => onPress(zero)}
    >
      <Text style={styles.texto}>{zero}</Text>
    </TouchableOpacity>
  );
}

export default function App() {

  const [valor, setValor] = useState("0");
  const [valorAnterior, setValorAnterior] = useState(null);
  const [operador, setOperador] = useState(null);

  function Adicionar(num) {
    if (valor === "0") {
      setValor(num);
    } else {
      setValor(valor + num);
    }
  }

  function Operador(op) {
    setValorAnterior(valor);
    setOperador(op);
    setValor("0");
  }

  function calcular() {
    if (!valorAnterior || !operador) return;

    const n1 = parseFloat(valorAnterior);
    const n2 = parseFloat(valor);
    let resultado = 0;

    switch (operador) {
      case "+":
        resultado = n1 + n2;
        break;
      case "-":
        resultado = n1 - n2;
        break;
      case "x":
        resultado = n1 * n2;
        break;
      case "÷":
        resultado = n1 / n2;
        break;
    }

    setValor(resultado.toString());
    setOperador(null);
    setValorAnterior(null);
  }

  function limparTudo() {
    setValor("0");
    setValorAnterior(null);
    setOperador(null);
  }

  function apagarUltimo() {
    if (valor.length > 1) {
      setValor(valor.slice(0, -1));
    } else {
      setValor("0");
    }
  }

  function raiz() {
    const resultado = Math.sqrt(parseFloat(valor));
    setValor(resultado.toString());
  }

  return (
    <View style={styles.container}>

      <View style={styles.display}>
        <Text style={styles.textoDisplay}>{valor}</Text>
      </View>

      <View style={styles.botoes}>

        <Num numero="C" onPress={apagarUltimo} />
        <Num numero="CE" onPress={limparTudo} />
        <Num numero="√" onPress={raiz} />
        <Op operador="÷" onPress={Operador} />

        <Num numero="7" onPress={Adicionar} />
        <Num numero="8" onPress={Adicionar} />
        <Num numero="9" onPress={Adicionar} />
        <Op operador="x" onPress={Operador} />

        <Num numero="4" onPress={Adicionar} />
        <Num numero="5" onPress={Adicionar} />
        <Num numero="6" onPress={Adicionar} />
        <Op operador="-" onPress={Operador} />

        <Num numero="1" onPress={Adicionar} />
        <Num numero="2" onPress={Adicionar} />
        <Num numero="3" onPress={Adicionar} />
        <Op operador="+" onPress={Operador} />

        <Zero zero="0" onPress={Adicionar} />
        <Num numero="." onPress={Adicionar} />
        <Op operador="=" onPress={calcular} />

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C2C2C',
    padding: 10,
    justifyContent: "space-between",
  },

  display: {
    height: 120,
    justifyContent: "flex-end",
    alignItems: "flex-end",
  },

  textoDisplay: {
    fontSize: 48,
    color: "#fff",
  },

  botoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  botao: {
    width: '22%',
    height: 60,
    margin: '1.5%',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  zero: {
    width: '47%',
    height: 60,
    margin: '1.5%',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  num: {
    backgroundColor: '#5D5D5D',
  },

  operador: {
    backgroundColor: "#EA7F49"
  },

  texto: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold"
  }
});