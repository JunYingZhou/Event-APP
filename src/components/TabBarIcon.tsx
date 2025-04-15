/*
 * @Author: zjy 3497577844@qq.com
 * @Date: 2025-04-15 16:31:01
 * @LastEditors: zjy 3497577844@qq.com
 * @LastEditTime: 2025-04-15 16:52:42
 * @FilePath: \TssTemplate\src\components\TabBarIcon.tsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import React from 'react';
import { Image, View, Text } from 'react-native';
import {homeIcon, ticketIcon, myIcon} from '../assets/index';
import { TABS } from '../constants/navigation';


interface TabBarIconProps {
  name?: string;
  color?: string;
  iconSource?: any;
}

const tabIcon = {
    [TABS.home]: homeIcon,
    [TABS.ticket]: ticketIcon,
    [TABS.my]: myIcon,
}

const TabBarIcon = ({ name = 'TabBarIcon', color, iconSource }: TabBarIconProps) => {
  return (
    <View>
      {iconSource ? (
        <Image source={iconSource} style={{ width: 24, height: 24, tintColor: color}} />
      ) : (
        <Text>{name}</Text>
      )}
    </View>
  );
};

export default TabBarIcon;