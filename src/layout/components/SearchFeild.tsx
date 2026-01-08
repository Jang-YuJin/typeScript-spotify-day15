import { InputAdornment, TextField } from '@mui/material'
import React, { useEffect, useState } from 'react'
import SearchIcon from '@mui/icons-material/Search';
import './SearchFeild.style.css'
import { useNavigate } from 'react-router';

const SearchFeild = () => {
  const [keyword, setKeyword] = useState<string>('');
  const navigate = useNavigate();

  const handleSearchFeild = (event: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(event.target.value);
  };

  useEffect(() => {
      navigate(`/search/${keyword}`);
  }, [keyword]);

  return (
    <div>
      <TextField
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon style={{color: 'white'}}/>
              </InputAdornment>
            ),
          },
        }}
        variant="outlined"
        sx={{
            '& .MuiOutlinedInput-root': {
                borderRadius: '24px',
                '& fieldset': {
                    borderRadius: '24px'
                }
            },
            width: '200px'
        }}
        placeholder='검색어를 입력하세요.'
        value={keyword}
        onChange={handleSearchFeild}
      />
    </div>
  )
}

export default SearchFeild
