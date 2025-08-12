import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFavorite } from '../features/footballSlice';
import { SimpleGrid } from '@chakra-ui/react';
import MatchCard from '../components/MatchCard';

export default function Favorites() {
  const dispatch = useDispatch();
  const { favorites } = useSelector(state => state.football);

  return (
    <SimpleGrid columns={2} spacing={4} mt={4}>
      {favorites.map(match => (
        <MatchCard
          key={match.match_id}
          match={match}
          onRemove={() => dispatch(removeFavorite(match.match_id))}
        />
      ))}
    </SimpleGrid>
  );
}
