import React, { useEffect, useState } from "react";
import { MMKV } from "react-native-mmkv";

const storage = new MMKV(); // 🔹 Banco local MMKV

// 🔹 Funções CRUD - Register

// Salvar lista de usuários
export function salvarListaUsuarios(lista) {
  storage.set("usuarios", JSON.stringify(lista));
  console.log("✅ Lista atualizada:", lista);
}

// Ler lista de usuários
export function lerListaUsuarios() {
  const data = storage.getString("usuarios");
  return data ? JSON.parse(data) : [];
}

// Deletar todos os usuários
export function deletarTudo() {
  storage.delete("usuarios");
  console.log("🗑️ Todos os dados foram apagados!");
}

// Remover usuário específico
export function removerUsuario(id) {
  const listaString = storage.getString('usuarios')
  if (!listaString) return console.log('Nenhuma lista encontrada')

  let lista = JSON.parse(listaString)
  lista = lista.filter(user => user.id !== id)

  storage.set('usuarios', JSON.stringify(lista))

  console.log(`Usuário com id ${id} removido com sucesso!`)
}

// Buscar usuário por ID e retornar a tag específica
export function SearchUser(id,tag){
  const lista = lerListaUsuarios();
  const user = lista.find(item => item.id === id)
  if(!user){
    return null
  }

  return user[tag]
}

// Editar usuário específico
export function editarUsuario(id, nome, email, senha) {
  const listaAtual = lerListaUsuarios();

  const novaLista = listaAtual.map(user => {
    if (user.id === id) {
      return { ...user, nome, email, senha }; // <-- atualiza só o usuário
    }
    return user;
  });

  try {
    storage.set("usuarios", JSON.stringify(novaLista));
    return true;
  } catch (e) {
    console.error("Erro ao editar usuário:", e);
    return false;
  }
}

// Definir usuário atual logado
export function DefinirUser_Atual(Nome, Gmail) {
  storage.set("Logar", JSON.stringify({
    Name: Nome,
    Gmail: Gmail
  }));
}