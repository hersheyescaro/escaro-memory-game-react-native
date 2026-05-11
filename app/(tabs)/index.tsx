import React, { useEffect, useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Index() {
  const [cards, setCards] = useState<any[]>([]);
  const [selectedCards, setSelectedCards] = useState<any[]>([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    generateCards();
  }, []);

  const generateCards = () => {
    const numbers = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8];

    const shuffled = numbers
      .sort(() => Math.random() - 0.5)
      .map((num, index) => ({
        id: index,
        value: num,
        flipped: false,
        matched: false,
        openedBefore: false,
      }));

    setCards(shuffled);
    setSelectedCards([]);
    setScore(0);
    setMoves(0);
    setDisabled(false);
  };

  const handleCardPress = (card: any) => {
    if (disabled) return;

    const updatedCards = cards.map((c) => {
      if (c.id === card.id) {
        return {
          ...c,
          flipped: true,
        };
      }
      return c;
    });

    if (card.openedBefore && !card.matched) {
      setScore((prev) => prev - 1);
    }

    updatedCards[card.id].openedBefore = true;

    setCards(updatedCards);
    setSelectedCards((prev) => [...prev, card]);
  };

  useEffect(() => {
    if (selectedCards.length === 2) {
      checkMatch();
    }
  }, [selectedCards]);

  const checkMatch = () => {
    setDisabled(true);
    setMoves((prev) => prev + 1);

    const [first, second] = selectedCards;

    if (first.value === second.value) {
      const updatedCards = cards.map((card) => {
        if (card.value === first.value) {
          return {
            ...card,
            matched: true,
          };
        }
        return card;
      });

      setCards(updatedCards);
      setScore((prev) => prev + 20);
      setSelectedCards([]);
      setDisabled(false);
    } else {
      setTimeout(() => {
        const updatedCards = cards.map((card) => {
          if (
            card.id === first.id ||
            card.id === second.id
          ) {
            return {
              ...card,
              flipped: false,
            };
          }
          return card;
        });

        setCards(updatedCards);
        setSelectedCards([]);
        setDisabled(false);
      }, 1000);
    }
  };

  const allMatched =
    cards.length > 0 &&
    cards.every((card) => card.matched);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        🎀 Hershey's Memory Game 🎀
      </Text>

      <View style={styles.infoContainer}>
        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>💖 Score</Text>
          <Text style={styles.infoValue}>{score}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>🎯 Moves</Text>
          <Text style={styles.infoValue}>{moves}</Text>
        </View>
      </View>

      <FlatList
        data={cards}
        keyExtractor={(item) => item.id.toString()}
        numColumns={4}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.card,
              item.matched && styles.matchedCard,
            ]}
            disabled={
              disabled ||
              item.flipped ||
              item.matched
            }
            onPress={() => handleCardPress(item)}
          >
            <Text style={styles.cardText}>
              {item.flipped || item.matched
                ? item.value
                : '💗'}
            </Text>
          </TouchableOpacity>
        )}
      />

      {allMatched && (
        <View style={styles.winContainer}>
          <Text style={styles.winText}>
            💖 Congratulations! 💖
          </Text>

          <Text style={styles.subText}>
            You matched all the cards!
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={generateCards}
          >
            <Text style={styles.buttonText}>
              🎀 Restart Game
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F5',
    paddingTop: 50,
    alignItems: 'center',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#D36C9D',
  },

  infoContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  infoBox: {
    backgroundColor: '#FFE4EC',
    padding: 15,
    marginHorizontal: 10,
    borderRadius: 18,
    alignItems: 'center',
    width: 120,
    elevation: 3,
  },

  infoLabel: {
    fontSize: 18,
    color: '#C06C84',
  },

  infoValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF4FA3',
  },

  card: {
    width: 75,
    height: 75,
    backgroundColor: '#FFD9E8',
    margin: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 18,
    elevation: 3,
  },

  matchedCard: {
    backgroundColor: '#FFC2D9',
  },

  cardText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#D63384',
  },

  winContainer: {
    marginTop: 30,
    alignItems: 'center',
    backgroundColor: '#FFE4EC',
    padding: 20,
    borderRadius: 20,
    width: '90%',
  },

  winText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D63384',
  },

  subText: {
    fontSize: 18,
    marginTop: 10,
    marginBottom: 20,
    color: '#A64D79',
  },

  button: {
    backgroundColor: '#FF69B4',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 20,
  },

  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});