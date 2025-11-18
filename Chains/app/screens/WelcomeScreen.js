import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import theme from '../theme/theme';

const CARD_WIDTH = 300;
const SPACING = 20;
const FULL_CARD_WIDTH = CARD_WIDTH + SPACING * 2;

const features = [
  {
    iconName: 'link-plus',
    title: 'Únete',
    description: 'Inicia una \'cadena\' de contenido, invita a otros a añadir su parte y observa cómo evoluciona.',
  },
  {
    iconName: 'account-multiple-plus',
    title: 'Crea',
    description: 'Añade tu toque a las cadenas existentes y colabora con creadores de todo el mundo.',
  },
  {
    iconName: 'trending-up',
    title: 'Viraliza',
    description: 'Observa cómo tu contenido se comparte y se vuelve viral, conectando con una audiencia global.',
  },
];

const WelcomeScreen = ({ navigation }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const colors = {
    primary: theme.colors.welcomePrimary,
    backgroundDark: '#0D0D0D',
    secondaryDark: '#1A1A1A',
    tertiaryGray: theme.colors.tertiaryGray,
    white: theme.colors.white,
  };

  const handleScroll = (event) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / FULL_CARD_WIDTH);
    setActiveIndex(index);
  };

  const FeatureCard = ({ iconName, title, description }) => (
    <View style={styles.cardContainer}>
      <View style={[styles.cardImage, { backgroundColor: colors.tertiaryGray }]}>
        <MaterialCommunityIcons name={iconName} size={90} color={colors.primary} />
      </View>
      <View>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.backgroundDark }]}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.header}>
          <MaterialCommunityIcons name="link-variant" size={48} color={colors.primary} />
          <Text style={styles.headerTitle}>Chains</Text>
        </View>

        <View style={styles.carouselContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            onScroll={handleScroll}
            scrollEventThrottle={16}
            snapToInterval={FULL_CARD_WIDTH}
            contentContainerStyle={styles.scrollViewContent}
          >
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </ScrollView>
          <View style={styles.paginationContainer}>
            {features.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.paginationDot,
                  activeIndex === index && styles.paginationDotActive,
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.primary }]}
            onPress={() => navigation.navigate('Auth')}>
            <Text style={[styles.buttonText, { color: colors.backgroundDark }]}>
              Crear cuenta
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.buttonOutline, { borderColor: colors.primary }]}
            onPress={() => navigation.navigate('Auth')}>
            <Text style={[styles.buttonText, { color: colors.primary }]}>
              Iniciar sesión
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 48,
    gap: 8,
  },
  headerTitle: {
    color: theme.colors.white,
    fontSize: 48,
    fontWeight: 'bold',
  },
  carouselContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  scrollViewContent: {
    alignItems: 'center',
  },
  cardContainer: {
    width: CARD_WIDTH,
    marginHorizontal: SPACING,
    gap: 16,
  },
  cardImage: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    color: theme.colors.white,
    fontSize: theme.typography.fontSizes.lg,
    fontWeight: '500',
    textAlign: 'center',
  },
  cardDescription: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: theme.typography.fontSizes.sm,
    textAlign: 'center',
    marginTop: 4,
  },
  paginationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 20,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.tertiaryGray,
  },
  paginationDotActive: {
    width: 32,
    backgroundColor: theme.colors.welcomePrimary,
  },
  buttonContainer: {
    width: '100%',
    paddingBottom: 16,
    paddingHorizontal: 24,
    gap: 16,
  },
  button: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
  },
  buttonText: {
    fontSize: theme.typography.fontSizes.lg,
    fontWeight: 'bold',
  },
});

export default WelcomeScreen;
