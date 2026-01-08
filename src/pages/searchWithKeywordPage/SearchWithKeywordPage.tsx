import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import useSearchItem from '../../hooks/useSearchItem';
import { SEARCH_TYPE } from '../../models/search';
import { SimplifiedEpisode, Track } from '../../models/track';
import { SimplifiedAlbumObject } from '../../models/album';
import { Artist } from '../../models/artist';
import { SimplifiedPlaylistObject } from '../../models/playlist';
import { ApiResponse } from '../../models/apiResponse';
import { Alert, Grid, Typography } from '@mui/material';
import TopResult from './components/topResult/TopResult';
import SongList from './components/songList/SongList';
import ArtistCard from './components/artistCard/ArtistCard';
import './SearchWithKeyword.style.css'
import OtherCard from './components/otherCard/OtherCard';
import moment from 'moment';

const SearchWithKeywordPage = () => {
  const {keyword} = useParams();
  const [tracks, setTracks] = useState<ApiResponse<Track> | null>(null);
  const [albums, setAlbums] = useState<ApiResponse<SimplifiedAlbumObject> | null>(null);
  const [artists, setArtists] = useState<ApiResponse<Artist> | null>(null);
  const [episodes, setEpisodes] = useState<ApiResponse<SimplifiedEpisode> | null>(null);
  const [playlists, setPlaylists] = useState<ApiResponse<SimplifiedPlaylistObject> | null>(null);
  const [topResult, setTopResult] = useState<ApiResponse<Track> | ApiResponse<SimplifiedAlbumObject> | ApiResponse<Artist> | ApiResponse<SimplifiedEpisode> | ApiResponse<SimplifiedPlaylistObject> | null>(null)
  const {data, error, isLoading} = useSearchItem({
    q: keyword || '',
    type: [SEARCH_TYPE.Track, SEARCH_TYPE.Album, SEARCH_TYPE.Playlist, SEARCH_TYPE.Show, SEARCH_TYPE.Episode, SEARCH_TYPE.Audiobook, SEARCH_TYPE.Artist],
    limit: 10
  });

  useEffect(() => {
    if(data?.pages[0]){
      if(data.pages[0].tracks){
        setTracks(data.pages[0].tracks);
      }
      if(data.pages[0].albums){
        setAlbums(data.pages[0].albums);
      }
      if(data.pages[0].artists){
        setArtists(data.pages[0].artists);
      }
      if(data.pages[0].episodes){
        setEpisodes(data.pages[0].episodes);
      }
      if(data.pages[0].playlists){
        setPlaylists(data.pages[0].playlists);
      }
    }
  }, [data]);

    useEffect(() => {
    if(tracks?.items.length !== undefined && tracks?.items.length > 0 && tracks?.items[0] !== null){
      setTopResult(tracks);
    } else if(albums?.items.length !== undefined && albums?.items.length > 0 && albums?.items[0] !== null){
      setTopResult(albums);
    } else if(artists?.items.length !== undefined && artists?.items.length > 0 && artists?.items[0] !== null){
      setTopResult(artists);
    } else if(episodes?.items.length !== undefined && episodes?.items.length > 0 && episodes?.items[0] !== null){
      setTopResult(episodes);
    } else if(playlists?.items.length !== undefined && playlists?.items.length > 0 && playlists?.items[0] !== null){
      setTopResult(playlists);
    }
  }, [tracks, albums, artists, episodes, playlists]);

  if(tracks?.items.length === 0 && albums?.items.length === 0 && artists?.items.length === 0 && episodes?.items.length === 0 && playlists?.items.length === 0){
    return <Alert severity="warning" style={{marginTop: '15px'}}>'{keyword}'에 대한 검색 결과가 없습니다.</Alert>
  }
  
  return (
    <div className='searchKeywordContainer'>
      <Grid container spacing={2} marginTop="24px">
        {topResult && (
          <Grid size={{xs: 12, md: 6}}>
            <Typography variant='h1' pb={'8px'}>상위 결과</Typography>
            <TopResult topResult={topResult?.items[0]}></TopResult>
          </Grid>
        )}
        {tracks && (
          <Grid size={{xs: 12, md: 6}}>
            <Typography variant='h1' pb={'8px'}>곡</Typography>
            <SongList tracks={tracks?.items.slice(0, 5)}></SongList>
          </Grid>
        )}
        {(artists && !artists.items.every(artist => artist === null)) && (
          <div className='artistsContainer'>
            <Typography variant='h1' pb={'8px'}>아티스트</Typography>
              <Grid container spacing={2}>
               {artists.items.filter(item => item !== null && item !== undefined).slice(0, 6).map((item) => (
                  <Grid
                    key={item.id}
                    size={{ xs: 6, md: 2 }}
                    display="flex"
                  >
                    <ArtistCard
                      image={item.images?.[0]?.url}
                      name={item.name}
                    />
                  </Grid>
                ))}
            </Grid>
            </div>
        )}
        {(albums && !albums.items.every(album => album === null)) && (
          <div className='artistsContainer'>
            <Typography variant='h1' pb={'8px'}>앨범</Typography>
              <Grid container spacing={2}>
               {albums.items.filter(item => item !== null && item !== undefined).slice(0, 6).map((item) => (
                  <Grid
                    key={item.id}
                    size={{ xs: 6, md: 2 }}
                    display="flex"
                  >
                    <OtherCard
                      image={item.images?.[0]?.url}
                      name={item.name}
                      info={item.release_date ? `${moment(item.release_date).format('yyyy')} • ${item.artists[0].name}` : item.artists[0].name}
                    />
                  </Grid>
                ))}
            </Grid>
            </div>
        )}
        {(episodes && !episodes.items.every(episode => episode === null)) && (
          <div className='artistsContainer'>
            <Typography variant='h1' pb={'8px'}>에피소드</Typography>
              <Grid container spacing={2}>
               {episodes.items.filter(item => item !== null && item !== undefined).slice(0, 6).map((item) => (
                  <Grid
                    key={item.id}
                    size={{ xs: 6, md: 2 }}
                    display="flex"
                  >
                    <OtherCard
                      image={item.images?.[0]?.url}
                      name={item.name}
                      info={item.release_date ? `${moment(item.release_date).format('yyyy-MM')} • ${moment(item.duration_ms).format('mm')}분` : `${moment(item.duration_ms).format('mm')}분`}
                    />
                  </Grid>
                ))}
            </Grid>
            </div>
        )}
        {(playlists && !playlists.items.every(playlist => playlist === null)) && (
          <div className='artistsContainer'>
            <Typography variant='h1' pb={'8px'}>플레이리스트</Typography>
              <Grid container spacing={2}>
               {playlists.items.filter(item => item !== null && item !== undefined).slice(0, 6).map((item) => (item !== null ?
                  <Grid
                    key={item.id}
                    size={{ xs: 6, md: 2 }}
                    display="flex"
                  >
                    <OtherCard
                      image={item.images?.[0]?.url}
                      name={item.name}
                      info={item.owner ? `만든 사람: ${item.owner.display_name}` : `만든 사람: Unknown`}
                    />
                  </Grid>
                  : ''
                ))}
            </Grid>
            </div>
        )}
      </Grid>
    </div>
  )
}

export default SearchWithKeywordPage
