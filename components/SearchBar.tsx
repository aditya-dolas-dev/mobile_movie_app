import { icons } from '@/constants/icons'; // make sure this path is correct
import { useState } from 'react';
import { Image, TextInput, View } from 'react-native';

interface Props {
  placeholder: string;
}

const SearchBar = ({ placeholder }: Props) => {
  const [searchValue, setSearchValue] = useState('');

  return (
    <View className="flex-row items-center bg-dark-200 rounded-full px-5 py-4">
      <Image
        source={icons.search}
        className="w-5 h-5"
        resizeMode="contain"
        tintColor="#AB8BFF"
      />
      <TextInput
        placeholder={placeholder}
        value={searchValue}
        onChangeText={setSearchValue}
        className="flex-1 ml-2 text-white"
        placeholderTextColor="#A8B5DB"
      />
    </View>
  );
};

export default SearchBar;
