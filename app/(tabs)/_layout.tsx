import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { Tabs } from 'expo-router'
import React from 'react'
import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native'


const TabIcon = ({ focused, title, icon }: any) => {

  if (focused) {


    return (
      <ImageBackground
        source={images.highlight}
        className='flex flex-row w-full flex-1 min-w-[136px] min-h-16 mt-4 justify-center items-center rounded-full overflow-hidden'
      >
        <Image source={icon} tintColor="#151312" className='size-5' />
        <Text className='text-secondary text-base font-semibold ml-2'>{title}</Text>
      </ImageBackground>
    )
  } else {
    return <View className='size-full justify-center items-center mt-4 rounded-full'><Image source={icon} tintColor="#A8B5DB" className='size-5' /></View>
  }
}

const _layout = () => {
  return (
    <Tabs

      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
        },
        tabBarStyle: {
          backgroundColor: '',
          borderRadius: 60,
          height: 52,
          position: 'absolute',
          overflow: 'hidden',
          borderWidth: 0,
          borderColor: '#0F0D23',

          // 👇 Key part: adjust width and center it
          width: 140,
          marginHorizontal: 105,
          bottom: 36,
        }
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: "Home", headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.home} title="Home" />
          )
        }}



      />



    </Tabs >
  )
}

export default _layout

const styles = StyleSheet.create({})