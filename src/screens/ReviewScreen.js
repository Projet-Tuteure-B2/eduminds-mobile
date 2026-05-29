import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Animated,
  Alert,
} from 'react-native';
import { colors } from '../theme/colors';
import api from '../services/api';

export default function ReviewScreen({ navigation, route }) {
  const { subjectName } = route.params || { subjectName: 'Biochimie' };
  const [flashcards, setFlashcards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [flipAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    loadFlashcards();
  }, []);

  const loadFlashcards = async () => {
    try {
      // Pour le test, on utilise des données fictives
      // À remplacer par api.get('/flashcards/due') plus tard
      const mockFlashcards = [
        { id: 1, question: "Qu'est-ce que la glycolyse ?", answer: "La glycolyse est la voie métabolique qui transforme le glucose en pyruvate, produisant de l'ATP et du NADH." },
        { id: 2, question: "Où se déroule le cycle de Krebs ?", answer: "Le cycle de Krebs se déroule dans la matrice mitochondriale." },
        { id: 3, question: "Quel est le rôle de l'ATP synthase ?", answer: "L'ATP synthase produit de l'ATP à partir d'ADP et de phosphate inorganique en utilisant le gradient de protons." },
        { id: 4, question: "Quelle est la différence entre l'ATP et l'ADP ?", answer: "L'ATP a 3 groupes phosphate, l'ADP en a 2. L'hydrolyse de l'ATP en ADP libère de l'énergie." },
        { id: 5, question: "Qu'est-ce que la fermentation lactique ?", answer: "La fermentation lactique est un processus anaérobie qui convertit le glucose en lactate, produisant 2 ATP par molécule de glucose." },
      ];
      setFlashcards(mockFlashcards);
      setLoading(false);
    } catch (error) {
      console.error('Erreur:', error);
      Alert.alert('Erreur', 'Impossible de charger les flashcards');
      setLoading(false);
    }
  };

  const flipCard = () => {
    setIsFlipped(!isFlipped);
    Animated.spring(flipAnim, {
      toValue: isFlipped ? 0 : 1,
      friction: 8,
      tension: 10,
      useNativeDriver: true,
    }).start();
  };

  const handleRating = async (quality) => {
    // quality: 0=À revoir, 1=Difficile, 2=Bien, 3=Facile
    const currentCard = flashcards[currentIndex];
    
    try {
      // À décommenter quand l'API est prête
      // await api.post('/reviews', {
      //   flashcardId: currentCard.id,
      //   quality: quality
      // });
      
      if (currentIndex + 1 < flashcards.length) {
        setCurrentIndex(currentIndex + 1);
        setIsFlipped(false);
        flipAnim.setValue(0);
      } else {
        Alert.alert(
          '🎉 Session terminée !',
          `Bravo ! Tu as révisé ${flashcards.length} cartes. Continue comme ça !`,
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      }
    } catch (error) {
      console.error('Erreur:', error);
      Alert.alert('Erreur', 'Impossible d\'enregistrer la progression');
    }
  };

  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Chargement des cartes...</Text>
      </View>
    );
  }

  if (flashcards.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Aucune carte à réviser aujourd'hui !</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>Retour</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentCard = flashcards[currentIndex];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.subjectTitle}>{subjectName}</Text>
        <Text style={styles.progress}>
          {currentIndex + 1} / {flashcards.length}
        </Text>
      </View>

      <View style={styles.cardContainer}>
        <TouchableOpacity onPress={flipCard} activeOpacity={0.9}>
          <Animated.View style={[styles.card, { transform: [{ rotateY: frontInterpolate }] }]}>
            <Text style={styles.cardSide}>QUESTION</Text>
            <Text style={styles.cardText}>{currentCard.question}</Text>
            <Text style={styles.flipHint}>👆 Tape pour voir la réponse</Text>
          </Animated.View>

          <Animated.View style={[styles.card, styles.cardBack, { transform: [{ rotateY: backInterpolate }] }]}>
            <Text style={styles.cardSide}>RÉPONSE</Text>
            <Text style={styles.cardText}>{currentCard.answer}</Text>
            <Text style={styles.flipHint}>👆 Tape pour revenir</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>

      {isFlipped && (
        <View style={styles.ratingContainer}>
          <Text style={styles.ratingTitle}>Comment as-tu trouvé cette carte ?</Text>
          <View style={styles.ratingButtons}>
            <TouchableOpacity style={[styles.ratingBtn, styles.againBtn]} onPress={() => handleRating(0)}>
              <Text style={styles.ratingBtnText}>À revoir</Text>
              <Text style={styles.ratingSubText}>Demain</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.ratingBtn, styles.hardBtn]} onPress={() => handleRating(1)}>
              <Text style={styles.ratingBtnText}>Difficile</Text>
              <Text style={styles.ratingSubText}>Dans 2 jours</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.ratingBtn, styles.goodBtn]} onPress={() => handleRating(2)}>
              <Text style={styles.ratingBtnText}>Correct</Text>
              <Text style={styles.ratingSubText}>Dans 5 jours</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.ratingBtn, styles.easyBtn]} onPress={() => handleRating(3)}>
              <Text style={styles.ratingBtnText}>Facile</Text>
              <Text style={styles.ratingSubText}>Dans 14 jours</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: colors.muted,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: colors.muted,
    textAlign: 'center',
    marginBottom: 20,
  },
  backBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  backBtnText: {
    color: colors.white,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backIcon: {
    fontSize: 28,
    color: colors.text,
  },
  subjectTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.violet,
  },
  progress: {
    fontSize: 14,
    color: colors.muted,
    fontWeight: '500',
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  card: {
    width: '100%',
    minHeight: 350,
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backfaceVisibility: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  cardBack: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  cardSide: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    color: colors.violet,
    marginBottom: 20,
  },
  cardText: {
    fontSize: 20,
    fontWeight: '400',
    color: colors.text,
    textAlign: 'center',
    lineHeight: 28,
  },
  flipHint: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 30,
  },
  ratingContainer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: colors.sand,
  },
  ratingTitle: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    color: colors.muted,
    marginBottom: 16,
    letterSpacing: 1,
  },
  ratingButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  ratingBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  againBtn: {
    backgroundColor: '#FBEEEE',
  },
  hardBtn: {
    backgroundColor: '#FFF5E8',
  },
  goodBtn: {
    backgroundColor: '#EDF2F4',
  },
  easyBtn: {
    backgroundColor: '#EDF2EA',
  },
  ratingBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
  ratingSubText: {
    fontSize: 10,
    marginTop: 2,
  },
});