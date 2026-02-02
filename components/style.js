import { StyleSheet } from 'react-native'

// Arquivo de estilos para HomeScreen.js
export const Homestyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e6f2fdff', // Azul claro de fundo
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#E0FFFF', // Azul mais claro para o cabeçalho
    borderBottomWidth: 1,
    borderBottomColor: '#ADD8E6',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    flex: 1,
    marginRight: 15,
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    height: 40,
    color: '#333'
  },
  searchIcon: {
    marginLeft: 5,
  },
  profileIconContainer: {
    padding: 5,
  },
  userList: {
    padding: 5,
    justifyContent: 'space-between',
  },
  userCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 5,
    flex: 1,
    maxWidth: '50%', // Duas colunas
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    borderColor: '#B0E0E6',
    borderWidth: 1,
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ADD8E6',
    marginBottom: 10,
  },
  userInfo: {
    alignItems: 'center',
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  userEmail: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});


// Arquivo de estilos para ProfileScreen.js
export const Profilestyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F8FF', // Azul claro de fundo
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    paddingVertical: 15,
    backgroundColor: "#fff",
  },

  footerLogo: {
    width: 60,
    height: 60,
    marginBottom: 8,
    opacity: 0.9,
  },

  footerText: {
    textAlign: "center",
    fontSize: 12,
    color: "#666",
    marginHorizontal: 20,
    marginBottom: 6,
  },

  footerContact: {
    textAlign: "center",
    fontSize: 12,
    color: "#333",
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    width: '90%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'center',
    borderColor: '#B0E0E6', // Azul claro para a borda
    borderWidth: 1,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#ADD8E6', // Azul claro para o avatar
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007AFF', // Azul para o título
    marginBottom: 20,
    textAlign: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  value: {
    fontSize: 16,
    color: '#555',
    flex: 2,
    textAlign: 'left',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6347', // Vermelho para o botão de sair
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  logoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 5,
  },
});


// Arquivo de estilos para RegisterScreen.js e EditarScreen.js
export const Registrystyles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F0F2F5",
    paddingVertical: 40,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 20,
    width: "85%",
    maxWidth: 400,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    height: 50,
    borderColor: "#DDDDDD",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    color: "#333333",
    backgroundColor: "#F9F9F9",
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
  linkText: {
    color: "#007BFF",
    fontSize: 16,
    textAlign: "center",
    marginTop: 10,
  },
  userBox: {
    backgroundColor: "#f8f9fa",
    borderRadius: 10,
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 10,
    elevation: 3,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  userInfo: {
    flex: 1,
  },

  userName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222",
  },

  userEmail: {
    fontSize: 14,
    color: "#555",
    marginTop: 2,
  },

  buttonContainer: {
    flexDirection: "row",
    gap: 8,
  },


  editButton: {
    backgroundColor: "#4CAF50", // Verde
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },

  deleteButton: {
    backgroundColor: "#E53935", // Vermelho
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 13,
  },
});


// Arquivo de estilos para DetailScreen.js
export const Detailstyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F8FF', // Azul claro de fundo
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    width: '90%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'center',
    borderColor: '#B0E0E6', // Azul claro para a borda
    borderWidth: 1,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#ADD8E6', // Azul claro para o avatar
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007AFF', // Azul para o título
    marginBottom: 20,
    textAlign: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  value: {
    fontSize: 16,
    color: '#555',
    flex: 2,
    textAlign: 'right',
  },
});
