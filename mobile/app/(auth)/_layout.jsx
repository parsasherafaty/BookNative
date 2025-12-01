import { StyleSheet, Text, View } from 'react-native'
import { Stack } from 'expo-router';

const AuthLayout = () => {
  return (
    <>
        <Stack>
            <Stack.Screen name="Sign-up" options={{ headerShown: false}} />
            <Stack.Screen name="Login" options={{ headerShown: false}} />
        </Stack>
    </>
  )
}

export default AuthLayout

const styles = StyleSheet.create({})