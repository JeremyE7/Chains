import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme/theme';

const ChainPostCard = ({ post }) => {
  const colors = {
    primary: theme.colors.primary,
    backgroundDark: '#230f13', // from Screen 9 design
    cardBackground: '#35181e',
    text: theme.colors.white,
    textSecondary: theme.colors.textSecondaryDark,
  };

  return (
    <View style={[styles.card, { backgroundColor: colors.cardBackground }]}>
      {/* Card Header */}
      <View style={styles.header}>
        <Image source={{ uri: post.user.avatar }} style={styles.avatar} />
        <View>
          <Text style={[styles.userName, { color: colors.text }]}>{post.user.name}</Text>
          <Text style={[styles.userHandle, { color: colors.textSecondary }]}>
            by {post.user.username}
          </Text>
        </View>
      </View>

      {/* Image Carousel */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carousel}>
        {post.images.map((uri, index) => (
          <Image key={index} source={{ uri }} style={styles.postImage} />
        ))}
        {post.extraImages > 0 && (
          <View style={styles.extraImagesContainer}>
            <Text style={styles.extraImagesText}>+{post.extraImages}</Text>
          </View>
        )}
      </ScrollView>

      {/* Card Footer */}
      <View style={styles.footer}>
        <View style={styles.statsContainer}>
          <TouchableOpacity style={styles.stat}>
            <MaterialCommunityIcons name="heart" size={24} color={colors.primary} />
            <Text style={[styles.statText, { color: colors.textSecondary }]}>{post.stats.likes}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.stat}>
            <MaterialCommunityIcons name="comment-outline" size={24} color={colors.textSecondary} />
            <Text style={[styles.statText, { color: colors.textSecondary }]}>{post.stats.comments}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.stat}>
            <MaterialCommunityIcons name="share-variant" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.primary }]}>
          <MaterialCommunityIcons name="plus" size={20} color={colors.backgroundDark} />
          <Text style={[styles.addButtonText, { color: colors.backgroundDark }]}>Add to Chain</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  userName: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  userHandle: {
    fontSize: 14,
  },
  carousel: {
    paddingHorizontal: 16,
    gap: 12,
    paddingBottom: 16,
  },
  postImage: {
    width: 112, // approx. 1/3 of screen width
    height: 160,
    borderRadius: 8,
  },
  extraImagesContainer: {
    width: 112,
    height: 160,
    borderRadius: 8,
    backgroundColor: theme.colors.surfaceDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  extraImagesText: {
    color: theme.colors.white,
    fontSize: 24,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontWeight: '500',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999, // full
    gap: 4,
  },
  addButtonText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default ChainPostCard;
