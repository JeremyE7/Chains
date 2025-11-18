import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, StatusBar, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import ChainPostCard from '../components/ChainPostCard';
import { posts } from '../mockData/posts';
import theme from '../theme/theme';

const FeedScreen = () => {
  const colors = {
    background: '#230f13',
    text: theme.colors.white,
    primary: theme.colors.primary,
  };

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <View style={styles.headerIcon} />
        <Text style={styles.headerTitle}>Chains</Text>
        <TouchableOpacity style={styles.headerIcon}>
          <MaterialCommunityIcons name="send" size={28} color={colors.text} />
        </TouchableOpacity>
      </View>
      <FlatList
        data={posts}
        renderItem={({ item }) => <ChainPostCard post={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingBottom: 8,
  },
  headerIcon: {
    width: 28, // to balance the title
  },
  headerTitle: {
    color: theme.colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  list: {
    paddingBottom: 100, // To avoid being hidden by the tab bar
  },
});

export default FeedScreen;
