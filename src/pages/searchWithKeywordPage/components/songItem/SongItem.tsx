import React, { useEffect, useRef, useState } from 'react'
import './SongItem.style.css'
import { Alert, Button } from '@mui/material';
import moment from 'moment';
import useGetCurrentUserProfile from '../../../../hooks/useGetCurrentUserProfile';
import useGetCurrentUserPlaylists from '../../../../hooks/useGetCurrentUserPlaylists';
import { useInView } from 'react-intersection-observer';
import Loading from '../../../../common/components/loading/Loading';
import useAddItemsToPlaylist from '../../../../hooks/useAddItemsToPlaylist';
import ErrorMessage from '../../../../common/components/error/ErrorMessage';

interface SongItemProps {
    img: string | undefined;
    name: string | undefined;
    artist: string | undefined;
    duration: number | undefined;
    uri: string;
}
const SongItem = ({img, name, artist, duration, uri}: SongItemProps) => {
  const {data: user} = useGetCurrentUserProfile();
  const {data: playlist, hasNextPage, isFetchingNextPage, fetchNextPage} = useGetCurrentUserPlaylists({limit: 20, offset: 0});
  const [showLoginAlert, setShowLoginAlert] = useState(false);
  const [showAddAlert, setShowAddAlert] = useState(false);
  const [open, setOpen] = useState<boolean>(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const menuRef = useRef<HTMLDivElement | null>(null);
  const { ref, inView } = useInView();
  const {mutate: addItemsToPlaylist} = useAddItemsToPlaylist();
  
  const showMiniPlaylist = (e: React.MouseEvent<HTMLButtonElement>): void => {
    if (!user) {
      setShowLoginAlert(true);

      setTimeout(() => {
        setShowLoginAlert(false);
      }, 2000);

      return;
    }

    e.stopPropagation();

    const rect = e.currentTarget.getBoundingClientRect();

    const MENU_WIDTH = 220; // miniPlaylistMenu width랑 동일하게

    setPosition({
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX - MENU_WIDTH - 8,
    });
    setOpen(true);
  };

  const addSongToPlaylist = (uri: string, playlistId: string | undefined) => {
    if(playlistId){
      addItemsToPlaylist({
        playlistId: playlistId,
        uris: [uri]
      });
      setShowAddAlert(true);

      setTimeout(() => {
        setShowAddAlert(false);
      }, 2000);

      return;
    } else{
      return <ErrorMessage errorMessage='관리자에게 문의해주세요.'></ErrorMessage>
    }
  }

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleOutsideClick);
    }

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [open]);

  useEffect(() => {
    if(inView && hasNextPage && !isFetchingNextPage){
      fetchNextPage();
    }
  }, [inView]);

  return (
    <div className='songItemContainer'>
      {showLoginAlert && (
        <div className="globalAlert">
          <Alert severity="warning">로그인을 해주세요.</Alert>
        </div>
      )}
      {showAddAlert && (
        <div className="globalAlert">
          <Alert severity="info">플레이리스트에 노래가 추가되었습니다.</Alert>
        </div>
      )}
      <img src={img ? img : '/noimg.png'} alt={name ? `${name} 곡 이미지` : 'Unknown'} className='songItemImg'></img>
      <div className='songItemInfoContainer'>
          <div className='songItemName'>{name ? name : 'Unknown'}</div>
          <div className='songItemArtist'>{artist ? artist : 'Unknown'}</div>
      </div>
      <div className='addSongBtnWrapper'>
        <Button className='addSongBtn' variant='outlined' onClick={(e) => showMiniPlaylist(e)}>+</Button>
      </div>
      <div className='songItemDuration'>{duration ? moment(duration).format('mm:ss') : 'Unknown'}</div>

      {open && (
        <div
          ref={menuRef}
          className="miniPlaylistMenu"
          style={{
            top: position.top,
            left: position.left,
          }}
        >
          {playlist?.pages.map((page) => 
            page.items.map((item, index) => (
              <div
                key={index}
                className="playlistItem"
                onClick={() => {
                  setOpen(false);
                  addSongToPlaylist(uri, item.id)
                }}
              >
                {item.name}
              </div>
            ))
          )}
          <div ref={ref}>{isFetchingNextPage && <Loading></Loading>}</div>
        </div>
      )}

    </div>
  )
}

export default SongItem
