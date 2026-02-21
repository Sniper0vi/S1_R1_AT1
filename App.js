import React, {useState} from 'react';
import {View, Text, TextInput,KeyboardAvoidingView, TouchableOpacity, StyleSheet, Alert, ImageBackground, Platform } from 'react-native';

export default function App(){
   
  //estados da memória
  const [email, setEmail] = useState();
  const [senha, setSenha] = useState();

  const realizarLogin = () =>{
    if(!email|| !senha){
      Alert.alert("Preencha todos os campos")
    }else{
      Alert.alert('Bem vindo(a) ' + email)
    }
  }
  return(
    <KeyboardAvoidingView style={styles.safeArea} behavior={Platform.OS === 'ios'?'padding':'height'} KeyboardAvoidingView={Platform.OS === 'ios'?0:20}>
    <ImageBackground source={require('./assets/slide_diagonal_muito_lento.gif')}

    resizeMethod='cover' 
    style={styles.fundo}>

    <View style={styles.container}>
      <Text style={styles.titulo}>Iniciar sessão</Text>
      <Text style={styles.nome}>INICIE A SESSAO COM O NOME DA TUA CONTA</Text>
      <TextInput
      style={styles.input}
      onChangeText={setSenha}
      />

      <Text style={styles.passe}>PALAVRA-PASSE</Text>
      <TextInput
      style={styles.input}
      secureTextEntry={true}
      onChangeText={setSenha}
      />

      <TouchableOpacity
      style={styles.botao}
      onPress={realizarLogin}>
        <Text style={styles.textoBotao}>Confirmar</Text>
      </TouchableOpacity>
      <Text style={styles.forgotpasswd}>Esqueci minha senha</Text>
    </View>
    </ImageBackground>
    </KeyboardAvoidingView>
  )
  
}

const styles = StyleSheet.create({
  safeArea:{
    flex:1,
    backgroundColor: '#ffff'
  },
  container:{
    width: '73%',
    height: '50%',
    justifyContent:'center',
    padding: 40,
    padding: 15,

  },
  fundo:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },
  forgotpasswd:{
    fontWeight: 'bold',
    paddingTop: 15,
    color: 'rgba(246, 247, 249, 0.33)',
    textDecorationLine:'underline',
    textAlign:'center' 
  },  
  titulo:{
    fontSize: 32,
    fontWeight: 'bold',
    fontFamily: 'bold',
    marginBottom:30,
    textAlign:'center',
    color: '#ffffff'
  },
  input:{
    backgroundColor: '#3e3e46',
    borderBottomWidth: 1,
    borderBlockColor: '#fffbfb',
    marginBottom:20,
    padding:15,
    borderRadius:3,
    color: '#ffff'
  },
  botao:{
    backgroundColor: '#3c00ff',
    padding: 15,
    borderRadius: 2,
    marginTop:10,
    alignItems: 'center'
  },
  textoBotao:{
    color: '#fafafa',
    fontWeight: 'bold',
    fontSize: 15
  },
    nome:{
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom:2,
    color: '#4747f4'
  },
    passe:{
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom:2,
    color: '#e4e4e4'
  },

})