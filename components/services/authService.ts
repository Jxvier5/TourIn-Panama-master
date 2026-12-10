import AsyncStorage from '@react-native-async-storage/async-storage';

export interface propLogin {
  email: string;
  password: string;
}

export const loginUsuario = async ({ email, password }: propLogin): Promise<boolean> => {
  try {
    const usuarioFake = {
      autenticado: true,
      id: 1,
      id_usuario: 1,
      nombre: 'Usuario Prueba',
      apellido: 'Demo',
      email: email,
    };

    await AsyncStorage.setItem('usuario', JSON.stringify(usuarioFake));
    return true;
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    return false;
  }
};
