import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMatches, addFavorite } from '../features/footballSlice';
import { Input, Button, SimpleGrid, Spinner } from '@chakra-ui/react';
import MatchCard from '../components/MatchCard';

export default function Home() {
  const dispatch = useDispatch();
  const { footballMatches, isLoading } = useSelector(state => state.football);
  const [search, setSearch] = useState('');

  useEffect(() => {
    dispatch(fetchMatches());
  }, [dispatch]);

  const filtered = footballMatches.filter(match =>
    match.team1.toLowerCase().includes(search.toLowerCase()) ||
    match.team2.toLowerCase().includes(search.toLowerCase()) ||
    match.venue.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Input
        placeholder="Search matches..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      {isLoading && <Spinner />}
      <SimpleGrid columns={2} spacing={4} mt={4}>
        {filtered.map(match => (
          <MatchCard
            key={match.match_id}
            match={match}
            onFavorite={() => dispatch(addFavorite(match))}
          />
        ))}
      </SimpleGrid>
    </>
  );
}
