import React from 'react'
import './ArtistCard.style.css'
import { Typography } from '@mui/material'
import PlayButton from '../../../../common/components/play/PlayButton'

interface ArtistCardProps {
    image: string | undefined;
    name: string | undefined;
}

const ArtistCard = ({image, name}: ArtistCardProps) => {
  return (
    <div className='artistCardContainer'>
      <img src={image ? image : '/noimg.png'} className={image ? '' : 'noimg'}></img>
      <div className='playButton'><PlayButton></PlayButton></div>
      <Typography className='nameTypo' marginTop={'10px'} fontWeight={700} fontSize={'lager'}>{name}</Typography>
      <Typography className='artistTypo' marginTop={'10px'}>아티스트</Typography>
    </div>
  )
}

export default ArtistCard
