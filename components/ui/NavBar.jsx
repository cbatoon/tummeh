import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

function NavBar({ currentScreen, setCurrentScreen, profile }) {
  const homeActive = currentScreen == 'home';
  const listsActive = currentScreen == 'lists';
  const profileActive = currentScreen == 'profile';

  return (
    <View style={styles.bar}>
      <Pressable style={styles.tab} onPress={() => setCurrentScreen('home')}>
        <View style={styles.iconBox}>
          <Text style={[styles.homeIcon, homeActive && styles.activeIcon]}>⌂</Text>
        </View>
        <Text style={[styles.label, homeActive && styles.activeLabel]}>Home</Text>
      </Pressable>

      <Pressable style={styles.tab} onPress={() => setCurrentScreen('lists')}>
        <View style={styles.iconBox}>
          <View style={styles.listIcon}>
            {[0, 1, 2].map(i => (
              <View key={i} style={styles.listRow}>
                <View style={[styles.listDot, listsActive && styles.activeFill]} />
                <View style={[styles.listLine, listsActive && styles.activeFill]} />
              </View>
            ))}
          </View>
        </View>
        <Text style={[styles.label, listsActive && styles.activeLabel]}>Your Lists</Text>
      </Pressable>

      {/* pfp (temp)*/}
      <Pressable style={styles.tab} onPress={() => setCurrentScreen('profile')}>
        <View style={styles.iconBox}>
          <View style={[styles.avatarRing, profileActive && styles.activeRing]}>
            <View style={styles.avatar}>
              <Text style={styles.avatarLetter}>
                {profile?.name?.charAt(0).toUpperCase()}
              </Text>
            </View>
          </View>
        </View>
        <Text style={[styles.label, profileActive && styles.activeLabel]}>Profile</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E6E6E6',
    backgroundColor: '#FFFFFF',
    paddingTop: 6,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
  },

  iconBox: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },

  label: {
    fontSize: 11,
    color: '#6B6B6B',
    marginTop: 3,
  },
  activeLabel: {
    color: '#1A1A1A',
    fontWeight: 'bold',
  },
  homeIcon: {
    fontSize: 26,
    lineHeight: 30,
    color: '#8A8A8A',
  },
  activeIcon: {
    color: '#1A1A1A',
  },

  listIcon: {
    gap: 4,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#8A8A8A',
    marginRight: 4,
  },
  listLine: {
    width: 17,
    height: 1.5,
    borderRadius: 1,
    backgroundColor: '#8A8A8A',
  },
  activeFill: {
    backgroundColor: '#1A1A1A',
  },

  avatarRing: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeRing: {
    borderColor: '#1A1A1A',
  },
  avatar: {
    width: 23,
    height: 23,
    borderRadius: 11.5,
    backgroundColor: '#F2D16B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#3D3115',
  },
});

export default NavBar;