import React, { useState } from 'react'
import { Text, View, Image, TextInput, TouchableOpacity, Button } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from '../../styles/login.style'
import { theme } from '../../constants/theme'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import AppButton from '../../components/AppButton'
import { Formik } from 'formik';


export default function LoginAuth() {
    const [obscureText, setObscureText] = useState(true);

    return (
        <SafeAreaView>
            <View style={styles.authArea}>
                <Image
                    source={require('../../../assets/images/bk.jpg')}
                    style={styles.cover}
                />
                <View style={{ alignSelf: 'center' }}>
                    <Text style={styles.title}>Luxurious Furniture</Text>
                </View>
                <Formik
                    initialValues={{ email: '', password: '' }}
                    onSubmit={(values) => { }}
                >
                    {/* email and password input */}
                    <View>
                        {/* email input*/}
                        <View>
                            <Text style={styles.label}>Email</Text>
                            <View style={styles.inputWrapper(theme.colors.offWhite)}>
                                <MaterialCommunityIcons
                                    name="email-outline"
                                    size={20}
                                    color={theme.colors.gray}
                                    style={styles.iconStyles}
                                />
                                <TextInput
                                    placeholder="Enter email"
                                    onFocus={() => { }}
                                    onBlur={() => { }}
                                    autoCapitalize='none'
                                    autoCorrect={false}
                                    style={{ flex: 1 }}
                                />
                            </View>
                        </View>
                    </View>

           //{/* email and password input */}
                    <View style={styles.wrapper}>
                        {/* email input*/}
                        <View>
                            <Text style={styles.label}>Password</Text>
                            <View style={styles.inputWrapper(theme.colors.offWhite)}>
                                <MaterialCommunityIcons
                                    name="lock-outline"
                                    size={20}
                                    color={theme.colors.gray}
                                    style={styles.iconStyles}
                                />
                                <TextInput
                                    secureTextEntry={obscureText}
                                    placeholder="Enter password"
                                    onFocus={() => { }}
                                    onBlur={() => { }}
                                    autoCapitalize='none'
                                    autoCorrect={false}
                                    style={{ flex: 1 }}
                                />

                                <TouchableOpacity
                                    onPress={() => {
                                        setObscureText(!obscureText)
                                    }}
                                >
                                    <MaterialCommunityIcons
                                        name={obscureText ? "eye-off-outline" : "eye-outline"}
                                        size={18}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    <AppButton
                        title={'LOGIN'}
                        onPress={() => { }}
                    />
                    <Text
                        style={styles.register}
                    > Register
                    </Text>
                </Formik>
            </View>
        </SafeAreaView >
    )
}
