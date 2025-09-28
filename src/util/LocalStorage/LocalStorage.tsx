import AsyncStorage from "@react-native-async-storage/async-storage";
// import MMKVStorage from "react-native-mmkv-storage";

export const storeData = async (key: string, value: unknown) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (e) {
    // saving error
  }
};

export const getData = async (key: string) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    // error reading value
  }
};

// const MMKV = new MMKVStorage.Loader().initialize();

// export const storeData = async (key: string, value: unknown) => {
//   try {
//     const jsonValue = JSON.stringify(value);
//     await MMKV.setStringAsync(key, jsonValue);
//   } catch (e) {
//     // saving error
//   }
// };

// export const getData = async (key: string) => {
//   try {
//     const jsonValue = await MMKV.getStringAsync(key);
//     return jsonValue != null ? JSON.parse(jsonValue) : null;
//   } catch (e) {
//     // error reading value
//   }
// };
