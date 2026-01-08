import React from 'react'
import { Track } from '../../../../models/track'
import SongItem from '../songItem/SongItem';

interface SongListProps {
    tracks: Track[];
}

const SongList = ({tracks}: SongListProps) => {
  return (
    <div className='songListContainer'>
      {tracks.map((track) => (
        <SongItem img={track.album?.images[0].url} name={track.album?.name} artist={track.artists?.[0].name} duration={track.duration_ms} uri={track.uri}></SongItem>
      ))}
    </div>
  )
}

export default SongList
