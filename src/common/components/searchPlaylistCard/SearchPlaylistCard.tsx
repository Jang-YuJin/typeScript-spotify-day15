import React from 'react'
import './SearchPlaylistCard.style.css'
import PlayButton from '../play/PlayButton';
import { Typography } from '@mui/material';

interface CardProps {
    name: string;
    image: string;
    ownerName: string;
};

const SearchPlaylistCard = ({image, name, ownerName}: CardProps) => {
  return (
    <div className='searchPlaylistCardContainer'>
      <img src={image}></img>
      <div className='playButton'><PlayButton></PlayButton></div>
      <Typography className='nameTypo' marginTop={'10px'} fontWeight={700}>{name}</Typography>
      <Typography className='ownerTypo' marginTop={'10px'}>만든사람: {ownerName === undefined ? 'Unknown' : ownerName}</Typography>
    </div>
  )
}

export default SearchPlaylistCard
