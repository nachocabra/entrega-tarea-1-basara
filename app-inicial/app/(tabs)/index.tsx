import React, { useState } from "react";
import { View, Text, StyleSheet, ImageBackground, Pressable } from "react-native";

export default function Index() {
  
  const [sel, setSel] = useState([false, false, false]);
  const items = ["TARJETA 1", "TARJETA 2", "TARJETA 3"];
  const toggle = (i) => {
    const copia = [...sel];
    copia[i] = !copia[i];
    setSel(copia);
  };

  return (
    <ImageBackground
      source={require("../../assets/images/thrasher.jpg")} // 
      style={styles.fondo}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.titulo}> Tarea </Text>
        

        <View style={styles.tarjetas}>
          
          {items.map((texto, i) => (
            <Pressable
              key={i}
              style={[
                styles.tarjeta,
                { backgroundColor: sel[i] ? "lightgray" : "darkblue" },
              ]}
              onPress={() => toggle(i)}
            >
              <Text
                style={[
                  styles.textoTarjeta,
                  { color: sel[i] ? "black" : "white" },
                ]}
              >
                {texto}
              </Text>
          </Pressable>
          ))}
        </View>
      </View>
    </ImageBackground>

          
   
  );
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
    
  },
  titulo: {
    marginTop: "30%",
    fontSize: 30,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 20,
  },
 
  tarjetas: {
    flex: 1,
    flexDirection: "column",
    marginTop: "10%",
    gap: 60,
    alignItems: "center",
    
    
  },

  tarjeta: {
  
  paddingVertical: 40,      
  paddingHorizontal: 60,    
  borderRadius: 20,        
  alignItems: "center",     
  justifyContent: "center",
  margin: 5,
},

  textoTarjeta: {
             
  fontSize: 30,              
  fontWeight: "bold",         
},
});

