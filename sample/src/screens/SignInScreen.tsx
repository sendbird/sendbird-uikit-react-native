import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { useConnection } from '@sendbird/uikit-react-native';
import { Button, Text, TextInput, useAlert, useUIKitTheme } from '@sendbird/uikit-react-native-foundation';

import Versions from '../components/Versions';
import { useAppAuth } from '../libs/authentication';

const SignInScreen = () => {
  const [userId, setUserId] = useState('');
  const [nickname, setNickname] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [connecting, setConnecting] = useState(false);

  const { connect } = useConnection();
  const { alert } = useAlert();

  const { loading, signIn } = useAppAuth((user) => {
    setUserId(user.userId);
    setNickname(user.nickname ?? '');
  });
  const { colors } = useUIKitTheme();

  if (loading) return null;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Image style={styles.logo} source={require('../assets/logoSendbird.png')} />
      <Text style={styles.title}>{'Sendbird RN-UIKit sample'}</Text>
      <TextInput
        placeholder={'User ID'}
        value={userId}
        onChangeText={setUserId}
        style={[styles.input, { backgroundColor: colors.onBackground04, marginBottom: 12 }]}
      />
      <TextInput
        placeholder={'Access token'}
        value={accessToken}
        onChangeText={setAccessToken}
        secureTextEntry
        autoCapitalize={'none'}
        autoCorrect={false}
        style={[styles.input, { backgroundColor: colors.onBackground04, marginBottom: 12 }]}
      />
      <TextInput
        placeholder={'Nickname'}
        value={nickname}
        onChangeText={setNickname}
        style={[styles.input, { backgroundColor: colors.onBackground04 }]}
      />
      <Button
        style={styles.btn}
        variant={'contained'}
        disabled={connecting}
        onPress={async () => {
          const credential = { userId: userId.trim(), nickname: nickname.trim() };
          const token = accessToken.trim();
          if (!credential.userId || !token) {
            alert({ title: 'Cannot sign in', message: 'Enter a user ID and an access token.' });
            return;
          }

          setConnecting(true);
          try {
            // The access token stays only in memory. Don't store it on the device.
            await connect(credential.userId, { nickname: credential.nickname, accessToken: token });
            // If this fails, the user is still signed in. Only the user ID and nickname filled in next time may be out of date.
            await signIn(credential).catch(() => undefined);
          } catch (e) {
            alert({ title: 'Cannot sign in', message: e instanceof Error ? e.message : 'Please try again.' });
          } finally {
            setConnecting(false);
          }
        }}
      >
        {'Sign in'}
      </Button>

      <Versions style={{ marginTop: 12 }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logo: {
    width: 48,
    height: 48,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 34,
  },
  btn: {
    width: '100%',
    paddingVertical: 16,
  },
  input: {
    width: '100%',
    borderRadius: 4,
    marginBottom: 32,
    paddingTop: 16,
    paddingBottom: 16,
  },
});

export default SignInScreen;
