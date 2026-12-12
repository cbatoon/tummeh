import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  FlatList,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';
import Chip from '../components/ui/Chip';
import RankList from '../components/Lists/RankList';
import { ListTab } from '../enums';
import { withScores } from '../ranking';

function ListsScreen({ dishes, updateDishes }) {
  const [tab, setTab] = useState(ListTab.BEEN);
  const [category, setCategory] = useState('All');

  const ranked = withScores(dishes);
  const dishesTab = tab == ListTab.FAVORITES ? ranked.filter(d => d.favorite) : ranked;
  const categories = ['All', ...new Set(dishesTab.map(d => d.category))];
  const shown = category == 'All' ? dishesTab : dishesTab.filter(d => d.category == category);

  const confirmDelete = dish => {
    Alert.alert('Remove dish?', `Remove ${dish.name} from your list?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => updateDishes(dishes.filter(d => d.id !== dish.id)),
      },
    ]);
  };

  // multi tap
  const toggleFavorite = dish => {
    updateDishes(
      dishes.map(d => (d.id == dish.id ? { ...d, favorite: !d.favorite } : d)),
    );
  };

  const changeTab = t => {
    setTab(t);
    setCategory('All');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>MY LISTS</Text>

      <View style={styles.tabs}>
        {Object.values(ListTab).map(t => (
          <Pressable key={t} style={styles.tab} onPress={() => changeTab(t)}>
            <Text style={[styles.tabText, tab == t && styles.activeTabText]}>{t}</Text>
            {tab == t && <View style={styles.underline} />}
          </Pressable>
        ))}
      </View>

      {dishesTab.length > 0 && (
        <View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
            {categories.map(c => (
              <Chip key={c} label={c} selected={category == c} onPress={() => setCategory(c)} />
            ))}
          </ScrollView>
        </View>
      )}

      <FlatList
        data={shown}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {tab == ListTab.FAVORITES
              ? 'No favorites yet.'
              : 'No dishes yet. Pick a restaurant on Home and rank your first dish!'}
          </Text>
        }
        renderItem={({ item }) => (
          <RankList
            dish={item}
            onDoubleTap={toggleFavorite}
            onRemove={confirmDelete}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
  },
  header: {
    textAlign: 'center',
    fontSize: 15,
    fontWeight: 'bold',
    letterSpacing: 1,
    color: '#1A1A1A',
    marginVertical: 12,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E6E6E6',
    marginBottom: 12,
  },
  tab: {
    marginRight: 24,
    paddingBottom: 10,
  },
  tabText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#B0B0B0',
  },
  activeTabText: {
    color: '#1A1A1A',
  },
  underline: {
    position: 'absolute',
    bottom: -1,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#F2D16B',
  },
  chips: {
    marginBottom: 4,
  },
  empty: {
    color: '#9A9A9A',
    textAlign: 'center',
    marginTop: 40,
    paddingHorizontal: 20,
  },
});

export default ListsScreen;