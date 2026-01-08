import React from 'react'
import './ArtistCard.style.css'
import PlayButton from '../play/PlayButton'
import { Typography } from '@mui/material'

interface CardProps {
    name: string;
    image: string;
};

const ArtistCard = ({image, name}: CardProps) => {
  return (
    <div className='artistCardContainer'>
      <img src={image}></img>
      <div className='playButton'><PlayButton></PlayButton></div>
      <Typography className='nameTypo' marginTop={'10px'} fontWeight={700}>{name}</Typography>
      <Typography className='artistTypo' marginTop={'10px'}>아티스트</Typography>
    </div>
  )
}

export default ArtistCard
