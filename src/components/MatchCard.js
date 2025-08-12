import React from 'react';
import { Box, Text, Button } from '@chakra-ui/react';

export default function MatchCard({ match, onFavorite, onRemove }) {
  return (
    <Box borderWidth="1px" p="4" borderRadius="md">
      <Text fontWeight="bold">{match.team1} vs {match.team2}</Text>
      <Text>Venue: {match.venue}</Text>
      <Text>Date: {match.date}</Text>
      {onFavorite && <Button mt={2} onClick={onFavorite}>Add to Favorites</Button>}
      {onRemove && <Button mt={2} colorScheme="red" onClick={onRemove}>Remove</Button>}
    </Box>
  );
}
