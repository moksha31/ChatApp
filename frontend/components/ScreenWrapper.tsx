import { ImageBackground, Platform, StatusBar, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import React from "react";
import { ScreenWrapperProps } from "@/types";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "@/constants/theme";

const {height} = useWindowDimensions();

const ScreenWrapper = ({
  children,
  style,
  bgOpacity = 1,
  isModal = false,
  showPattern = false,
}: ScreenWrapperProps) => {
    let paddingTop = useSafeAreaInsets().top;
    let paddingBottom = useSafeAreaInsets().bottom;
   
    if(isModal){
        paddingTop = Platform.OS ==='ios'? height*0.02 : 45;
        paddingBottom = height*0.02;
    }
  return (
    <ImageBackground
    style={{
        flex: 1,
        backgroundColor: isModal ? colors.white : colors.neutral900,
    }}
    imageStyle={{
        opacity: showPattern ? bgOpacity : 0,
    }}
    source={require('../assets/images/bgPattern.png')}
    >
      <View
      style={[{
        paddingTop,
        paddingBottom,
        flex: 1,
      }, style]}
      >
        <StatusBar barStyle={'light-content'} backgroundColor={'transparent'} />
        {children}
      </View>
    </ImageBackground>
  );
};

export default ScreenWrapper;

const styles = StyleSheet.create({});
